"""Copy the computer's games out of the operator's workspace repo into src/lib/data/sim.json.

usage: python3 tools/export_sim.py /path/to/workspace

Reads every finished run in tools/commander-sim/measure/<run>/ (one with a standings.json, which the sim's own
standings.py writes) and says what each list in it was:
- lifts.json (the earlier runs): which list a stronger list was measured against, and why.
- relist.json (the overnight rounds of 30 November): which list a rebuilt list came from, why, and the cards it traded
  out and in. Each card traded in is marked "new" when it prints nowhere for its deck today, so it would need a picture.
  A list a round kept from an earlier round (pick1 keeps pool1's fox-down) carries that round's record.
- A second-commander list (<deck>-alt) beside its deck's own list in the same run: the commander it is led by and the
  cards its package traded, read from the two lists themselves.
- Whether the list is, card for card and commander too, the hundred that prints for its deck today (fetch.pools() in
  tools/commander-print, as tools/export_lists.py reads it).
For pick1 it also runs tools/commander-sim/fit.py with the two eights of the eight-to-print ask, for their predicted
spreads (PREDICT below).

Run it again whenever a run finishes; a new run needs no change here, it shows up on /data, gets its own page at
/data/<run> and shows on the deck pages by itself. A sentence or two about a new run goes in src/lib/data/runs.js.
The newest run is first: by when its standings were first committed.
"""
import collections, datetime, glob, json, os, re, subprocess, sys, tempfile
from zoneinfo import ZoneInfo

WS = os.path.abspath(sys.argv[1])
SIM = os.path.join(WS, "tools", "commander-sim")
MEASURE = os.path.join(SIM, "measure")
PRINT = os.path.join(WS, "tools", "commander-print")
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "lib", "data", "sim.json")
PT = ZoneInfo("America/Los_Angeles")
# the eight, the cut and the later adds: every deck key a list's name can start with
DECKS = ["frogs", "cats", "bello", "mice", "otters", "squirrels", "fox", "bears", "birds", "bats", "circus", "rats",
         "wolves", "lizards", "rabbits", "diggers", "turtles"]
BASICS = {"Plains", "Island", "Swamp", "Mountain", "Forest", "Wastes"}

# The predicted spreads the eight-to-print ask gives (decisions/2026-12-01-1545-burrow-eight-to-print.md in workspace):
# run -> (the runs fitted together, the eights to predict).
PREDICT = {
    "pick1": (["pool1", "pick1"], [
        ["bears-art", "mice-art", "fox-down", "squirrels-art", "wolves-art", "bello-art", "otters-up", "frogs-up"],
        ["bears-art", "mice-art", "fox-down", "squirrels-art", "wolves-art", "bello-art", "otters-up", "rabbits-art"],
    ]),
}

sys.path.insert(0, PRINT)
import fetch   # noqa: E402  the print path's own reader

POOLS = fetch.pools(later=True)
SECOND = {d: e["commander"] for d, e in json.load(open(os.path.join(PRINT, "alternates.json"))).items() if isinstance(e, dict)}


def hundred(entries):
    """A list as its commander and the count of every card, so two lists compare card for card."""
    count = collections.Counter()
    for q, n, _ in entries: count[n.split(" // ")[0]] += q
    return (entries[0][1].split(" // ")[0] if entries else None), count


PRINTS = {d: hundred(p["sleeve"]) for d, p in POOLS.items() if p["sleeve"]}
PRINTED_FOR = {d: {n.split(" // ")[0] for _, n, _ in p["sleeve"] + p["side"]} for d, p in POOLS.items()}


def first_committed(path):
    """When the run's standings were first committed, in PT: when its record landed."""
    out = subprocess.run(["git", "-C", WS, "log", "--diff-filter=A", "--format=%cI", "--", path], capture_output=True, text=True).stdout.split()
    if out: return datetime.datetime.fromisoformat(out[-1]).astimezone(PT)
    # not committed yet: when the file was last written, so a fresh run still sorts as the newest
    return datetime.datetime.fromtimestamp(os.path.getmtime(os.path.join(WS, path)), PT)


def deck_of(name):
    """The longest deck key the list's name starts with (a key may hold a hyphen)."""
    return max((k for k in DECKS if name == k or name.startswith(k + "-")), key=len, default=None)


def read(run, name):
    if not name: return None   # a league of second commanders only (alts-eight1) has no list of the deck's own to read
    p = os.path.join(MEASURE, run, "lists", name + ".txt")
    return fetch.read_list(p) if os.path.exists(p) else None


def card_in(deck, line):
    """A card traded in: its name, how many, and whether it prints for the deck today (else it needs a picture)."""
    m = re.match(r"(\d+)\s+(.+)", line)
    q, n = (int(m[1]), m[2]) if m else (1, line)
    where = "basic" if n in BASICS else "printed" if n.split(" // ")[0] in PRINTED_FOR.get(deck, set()) else "new"
    return dict(name=n, q=q, where=where)


def relisted(run, name, seen=()):
    """The relist.json record of a list: this run's, or the earlier round's it was kept from."""
    p = os.path.join(MEASURE, run, "relist.json")
    if not os.path.exists(p) or run in seen: return None
    rl = json.load(open(p))
    e = rl.get("lists", {}).get(name)
    if e and not e["from"].startswith("alts1/"):
        return dict(run=run, since=rl.get("base"), **{k: e[k] for k in ("from", "why", "out", "in")})
    if name in rl.get("keep", []) and rl.get("base"): return relisted(rl["base"], name, seen + (run,))
    return None


def trades(names, run, name, deck):
    """What a list traded, against the list it came from."""
    if name.endswith("-alt"):
        # led by its second commander: read the package from the two lists, against the deck's own list in this run
        # (the list as it prints where the run has one: alania1 also plays three trial packages for the otters' second)
        own = [n for n in names if deck_of(n) == deck and not n.endswith("-alt")]
        main = deck + "-art" if deck + "-art" in own else next(iter(own), None)
        a, b = read(run, name), read(run, main)
        if not (a and b): return dict(second=SECOND.get(deck))
        (ca, xa), (cb, xb) = hundred(a), hundred(b)
        return dict(second=ca, against=main, was=cb, out=sorted((xb - xa).elements()), into=sorted((xa - xb).elements()))
    # a trial package for the second commander (mabel1's mice-wide): led by the second, so the deck's page shows it under
    # that commander. It has no `was`: it is traded from the package before it, not from the deck's own list.
    own = read(run, name)
    led = {"second": hundred(own)[0]} if own and deck in SECOND and hundred(own)[0] == SECOND[deck].split(" // ")[0] else {}
    e = relisted(run, name)
    if not e or not e["out"]: return led
    # a list that only changed since the round before (the squirrels' one card) says so in that round, not after it
    if e["from"] == name and e["run"] != run: return led
    return dict(led, made_in=e["run"], since=e["since"], against=e["from"].split("/")[-1], why=e["why"], out=e["out"],
                into=[card_in(deck, c) for c in e["in"]])


def predict(run):
    if run not in PREDICT: return None
    runs, eights = PREDICT[run]
    with tempfile.TemporaryDirectory() as tmp:
        out = os.path.join(tmp, "fit.json")
        cmd = [sys.executable, os.path.join(SIM, "fit.py"), *runs]
        for e in eights: cmd += ["--eight", ",".join(e)]
        subprocess.run(cmd + ["--json", out], check=True, capture_output=True)
        f = json.load(open(out))
    return dict(runs=f["runs"], games=f["games"], eights=[
        dict(lists=e["lists"], predicted={k: round(v, 6) for k, v in e["predicted"].items()},
             spread=round(max(e["predicted"].values()) - min(e["predicted"].values()), 6)) for e in f["eights"]])


runs = []
for path in glob.glob(os.path.join(MEASURE, "*", "standings.json")):
    name = os.path.basename(os.path.dirname(path))
    st = json.load(open(path)); lifts = {}
    lp = os.path.join(MEASURE, name, "lifts.json")
    if os.path.exists(lp):
        lifts = json.load(open(lp)).get("lifts", {})
        if not isinstance(lifts, dict): lifts = {}   # clement1's is an empty list
    names = [r["deck"] for r in st["rows"]]
    rows = []
    for r in st["rows"]:
        deck = deck_of(r["deck"])
        lift = lifts.get(r["deck"], {})
        lst = read(name, r["deck"])
        row = dict(list=r["deck"], deck=deck, games=r["games"], wins=r["wins"],
                   rate=round(r["rate"], 6), lo=round(r["lo"], 6), hi=round(r["hi"], 6),
                   first_out=round(r["first_out"], 6), place=round(r["place"], 2), sat_out=round(r["sat_out"], 2),
                   turns=round(r["turns"], 1), commander=round(r["commander"], 3),
                   base=lift.get("against") or lift.get("from"), why=lift.get("why"),
                   prints=bool(lst and deck in PRINTS and hundred(lst) == PRINTS[deck]))
        t = trades(names, name, r["deck"], deck)
        if t: row["trades"] = t
        rows.append(row)
    at = first_committed(os.path.relpath(path, WS))
    run = dict(name=name, games=st["games"], date=at.date().isoformat(), at=at.isoformat(timespec="minutes"), rows=rows)
    p = predict(name)
    if p: run["predict"] = p
    runs.append(run)
runs.sort(key=lambda r: (r["at"], r["name"]), reverse=True)
json.dump(dict(runs=runs, seconds=SECOND), open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for r in runs:
    n = sum(x["prints"] for x in r["rows"])
    print(f"{r['name']:<20} {r['at']}  {r['games']:>5} games, {len(r['rows']):>2} lists" + (f", {n} as they print today" if n else ""))
