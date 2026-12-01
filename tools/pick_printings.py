"""Pick the printing whose art best suits each deck, for every card in the site's lists.

usage: python3 tools/pick_printings.py /path/to/cache [deck ...]     (the cache fetch_printings.py made)

Name decks to pick only theirs: every other deck keeps the picks printings.json already has.

Writes src/lib/data/printings.json: deck -> card name -> {id, set, set_name}. export_lists.py reads it for the
picture addresses. The rule, in order:
  1. a printing from the deck's own world (HOME, copied from tools/commander-print/fetch.py in the workspace repo);
  2. then Bloomburrow, for its critter art;
  3. then the other storybook worlds: Eldraine and Lorwyn;
  4. then any printing set in Magic's own worlds, the newest in the plain modern frame;
  5. a crossover printing (Universes Beyond: Avatar, Star Trek, Marvel and the rest, and Secret Lair drops) only
     when the card has no other.
Borderless, showcase and extended-art versions lose to a plain frame, so a deck keeps one frame; promos, gold and
white borders, The List, textless cards and poor scans come last. This is the print path's rule (printings.py)
with steps 3 and 5 added.
"""
import glob, json, os, sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = sys.argv[1]
HOME = dict(birds=["blb", "blc"], otters=["blb", "blc"], cats=["blb", "blc"], mice=["blb", "blc"], frogs=["blb", "blc"],
            squirrels=["blb", "blc"], bello=["blb", "blc"], bats=["blb", "blc", "thb"], fox=["neo", "nec", "chk", "bok", "sok"],
            rats=["woe", "woc", "eld"], bears=["woe", "woc", "eld"], circus=["snc", "ncc"],
            wolves=["soi", "vow", "mid", "isd", "emn"], lizards=["blb", "blc"], rabbits=["blb", "blc"], diggers=["blb", "blc"])
STORYBOOK = ("eld", "woe", "woc", "wot", "ecl", "ecc", "lrw", "mor", "shm", "eve")


def crossover(p):
    return (p.get("security_stamp") == "triangle" or "universesbeyond" in (p.get("promo_types") or [])
            or p["set"] in ("sld", "slc", "slu", "slp"))


def score(p, deck):
    s = 0
    home = HOME.get(deck, [])   # the turtles have no home world in the print path
    if p["set"] in home: s += 100 - 5 * home.index(p["set"])
    elif p["set"] in ("blb", "blc"): s += 60
    elif p["set"] in STORYBOOK: s += 40
    if crossover(p): s -= 250
    if p.get("frame") == "2015": s += 20
    fe = set(p.get("frame_effects") or [])
    if p.get("border_color") == "borderless" or p.get("full_art") or fe & {"showcase", "extendedart", "inverted", "etched", "shatteredglass"}: s -= 30
    if p.get("promo") or p.get("set_type") in ("promo", "box", "masterpiece", "from_the_vault", "spellbook", "premium_deck"): s -= 40
    if p["set"] in ("plst", "ulst", "slx"): s -= 15
    if p.get("border_color") in ("gold", "silver"): s -= 300
    if p.get("border_color") == "white": s -= 25
    if p.get("set_type") in ("memorabilia", "token", "minigame", "funny"): s -= 300
    if p.get("textless") or p.get("oversized") or p.get("digital"): s -= 500
    if p.get("image_status") != "highres_scan": s -= 60
    if p.get("lang", "en") != "en": s -= 500
    return s


prints = {}
for f in glob.glob(os.path.join(CACHE, "*.json")):
    d = json.load(open(f, encoding="utf-8")); prints[d["name"]] = d["prints"]

ONLY = sys.argv[2:]
OUTFILE = os.path.join(HERE, "src", "lib", "data", "printings.json")
out = json.load(open(OUTFILE, encoding="utf-8")) if ONLY else {}; stuck = []
for f in sorted(glob.glob(os.path.join(HERE, "src", "lib", "data", "lists", "*.json"))):
    deck = os.path.basename(f)[:-5]
    if ONLY and deck not in ONLY: continue
    d = json.load(open(f, encoding="utf-8")); out[deck] = {}
    for c in d["commanders"] + [c for g in d["groups"] for c in g["cards"]] + d["sideboard"]:
        ps = prints.get(c["name"]) or []
        if not ps: continue
        # the highest score; among equals the newest (the cache is newest first, and max keeps the first)
        best = max(ps, key=lambda p: score(p, deck))
        out[deck][c["name"]] = {"id": best["id"], "set": best["set"], "set_name": best["set_name"]}
        if crossover(best): stuck.append((deck, c["name"], best["set_name"]))
json.dump(out, open(OUTFILE, "w", encoding="utf-8"), ensure_ascii=False, indent=0, sort_keys=True)
print(sum(len(v) for v in out.values()), "picks;", len(stuck), "cards have only a crossover printing:")
for s in stuck: print("  %s: %s (%s)" % s)
