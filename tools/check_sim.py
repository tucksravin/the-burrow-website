"""Check the built data pages against the operator's records. Run after tools/export_sim.py and npm run build.

usage: python3 tools/check_sim.py /path/to/workspace

Fails on any difference:
- every run with a standings.json is in src/lib/data/sim.json, with its game count, and every list's games, wins, win
  rate and range as the site rounds them (whole percent);
- every run has its page in build/data/<run>.html, and that page shows each list's rate and range as the site writes them;
- pick1's predicted spreads equal what tools/commander-sim/fit.py gives for the two eights in PREDICT.
"""
import glob, html, json, os, re, subprocess, sys, tempfile

WS = os.path.abspath(sys.argv[1])
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEASURE = os.path.join(WS, "tools", "commander-sim", "measure")
sim = json.load(open(os.path.join(ROOT, "src", "lib", "data", "sim.json")))
runs = {r["name"]: r for r in sim["runs"]}
bad = []
pct = lambda x: int(x * 100 + 0.5)   # as Math.round in the pages


def text(path):
    """A built page's words, without its tags and scripts."""
    page = open(path, encoding="utf-8").read()
    page = re.sub(r"<script.*?</script>", " ", page, flags=re.S)
    return html.unescape(re.sub(r"<[^>]+>", " ", page))


for path in sorted(glob.glob(os.path.join(MEASURE, "*", "standings.json"))):
    name = os.path.basename(os.path.dirname(path))
    st = json.load(open(path))
    run = runs.get(name)
    if not run: bad.append(f"{name}: not in sim.json"); continue
    if run["games"] != st["games"]: bad.append(f"{name}: {run['games']} games, record {st['games']}")
    rows = {r["list"]: r for r in run["rows"]}
    if set(rows) != {r["deck"] for r in st["rows"]}: bad.append(f"{name}: lists differ")
    page = os.path.join(ROOT, "build", "data", name + ".html")
    words = text(page) if os.path.exists(page) else None
    if words is None: bad.append(f"{name}: no page in build/data")
    for r in st["rows"]:
        x = rows.get(r["deck"])
        if not x: continue
        for k in ("games", "wins"):
            if x[k] != r[k]: bad.append(f"{name} {r['deck']}: {k} {x[k]}, record {r[k]}")
        for k in ("rate", "lo", "hi"):
            if pct(x[k]) != pct(r[k]): bad.append(f"{name} {r['deck']}: {k} {pct(x[k])}%, record {pct(r[k])}%")
        # the table on the run's page: games, wins, rate, standard error, range
        want = f"{r['games']} {r['wins']} {pct(r['rate'])}%"
        if words is not None and want not in re.sub(r"\s+", " ", words): bad.append(f"{name} {r['deck']}: page lacks “{want}”")
        if words is not None and f"{pct(r['lo'])}%–{pct(r['hi'])}%" not in words: bad.append(f"{name} {r['deck']}: page lacks its range")

for name, run in runs.items():
    if not os.path.exists(os.path.join(MEASURE, name, "standings.json")): bad.append(f"{name}: in sim.json, no standings.json")
    if "predict" in run:
        p = run["predict"]
        with tempfile.TemporaryDirectory() as tmp:
            out = os.path.join(tmp, "fit.json")
            cmd = [sys.executable, os.path.join(WS, "tools", "commander-sim", "fit.py"), *p["runs"]]
            for e in p["eights"]: cmd += ["--eight", ",".join(e["lists"])]
            subprocess.run(cmd + ["--json", out], check=True, capture_output=True)
            fit = json.load(open(out))
        for mine, theirs in zip(p["eights"], fit["eights"]):
            for k, v in theirs["predicted"].items():
                if pct(mine["predicted"][k]) != pct(v): bad.append(f"{name} predicted {k}: {pct(mine['predicted'][k])}%, fit.py {pct(v)}%")
            spread = max(theirs["predicted"].values()) - min(theirs["predicted"].values())
            if pct(mine["spread"]) != pct(spread): bad.append(f"{name} spread: {pct(mine['spread'])}, fit.py {pct(spread)}")

print(f"{len(runs)} runs, {sum(len(r['rows']) for r in runs.values())} lists checked")
if bad:
    print("\n".join(bad)); sys.exit(1)
print("every rate, range and game count matches its standings.json; the predictions match fit.py")
