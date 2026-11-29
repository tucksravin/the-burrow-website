"""Copy the computer's games out of the operator's workspace repo into src/lib/data/sim.json.

usage: python3 tools/export_sim.py /path/to/workspace

Reads every finished run in tools/commander-sim/measure/<run>/ (one with a standings.json, which the sim's own
standings.py writes) with its lifts.json, and tools/commander-print/adopted.json for which list is in each sleeve.
Run it again whenever a run finishes; a new run needs no change here, it shows up on /data and on the deck pages
by itself. The newest run is first.
"""
import glob, json, os, re, subprocess, sys

WS = os.path.abspath(sys.argv[1])
SIM = os.path.join(WS, "tools", "commander-sim", "measure")
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "lib", "data", "sim.json")
DECKS = ["frogs", "cats", "bello", "mice", "otters", "squirrels", "fox", "bears", "birds", "bats", "circus", "rats"]
adopted = json.load(open(os.path.join(WS, "tools", "commander-print", "adopted.json")))
SLEEVE = {d: adopted.get(d, d).split("/")[-1] for d in DECKS}   # the list in the sleeve: the deck's own name unless one was adopted


def when(path):
    """The day the run's standings were last written, from git."""
    out = subprocess.run(["git", "-C", WS, "log", "-1", "--format=%cs", "--", path], capture_output=True, text=True).stdout.strip()
    if out: return out
    # not committed yet: the day the file was last written, so a fresh run still sorts as the newest
    import datetime
    return datetime.date.fromtimestamp(os.path.getmtime(os.path.join(WS, path))).isoformat()


runs = []
for path in glob.glob(os.path.join(SIM, "*", "standings.json")):
    name = os.path.basename(os.path.dirname(path))
    st = json.load(open(path)); lifts = {}
    lp = os.path.join(SIM, name, "lifts.json")
    if os.path.exists(lp): lifts = json.load(open(lp)).get("lifts", {})
    rows = []
    for r in st["rows"]:
        # the longest deck key the list's name starts with (a key may hold a hyphen)
        deck = max((k for k in DECKS if r["deck"] == k or r["deck"].startswith(k + "-")), key=len, default=None)
        lift = lifts.get(r["deck"], {})
        rows.append(dict(list=r["deck"], deck=deck if deck in DECKS else None, games=r["games"], wins=r["wins"],
                         rate=round(r["rate"], 4), lo=round(r["lo"], 4), hi=round(r["hi"], 4),
                         first_out=round(r["first_out"], 4), place=round(r["place"], 2), sat_out=round(r["sat_out"], 2),
                         turns=round(r["turns"], 1), commander=round(r["commander"], 3),
                         base=lift.get("against") or lift.get("from"), why=lift.get("why")))
    runs.append(dict(name=name, games=st["games"], date=when(os.path.relpath(path, WS)), rows=rows))
# newest first: by day, then by the number in the run's name (so lift10 comes after lift9)
runs.sort(key=lambda r: (r["date"] or "", int((re.search(r"\d+", r["name"]) or [0])[0]), r["name"]), reverse=True)
json.dump(dict(runs=runs, sleeve=SLEEVE), open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for r in runs: print(r["name"], r["date"], r["games"], "games,", len(r["rows"]), "lists")
