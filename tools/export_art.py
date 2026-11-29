"""Copy the credits of the cards the Burrow prints with art no official printing has. No picture is copied.

usage: python3 tools/export_art.py /path/to/workspace
       python3 tools/export_art.py --none                  (say nothing about them)

Reads, in the operator's workspace repo under tools/commander-print/: site-art/index.json (which cards and tokens,
234 after the art pass of 28 November 2026), art_swaps.json (where each pasted picture came from), custom.json (the
fan-made cards) and art_round*.json (the page of each ArtStation picture).
Writes src/lib/data/art.json: deck -> card name -> {kind, artist, from, set, crop, link}. A token's name ends in
" token". kind is "pasted" (another picture set into the real card frame) or "fan card" (a whole card somebody
else made). crop is the picture on Scryfall's image server, for art that comes from another Magic card; art from
anywhere else has no crop and is not shown, only credited. link is where the picture came from; one has none.

Run tools/export_lists.py afterwards: it puts each credit on its card as `art`.
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "lib", "data", "art.json")
# Pictures saved into the workspace by hand; their pages are in decisions/2026-11-29-0533-burrow-art-third-round.md.
BY_HAND = {("frogs", "Eternal Witness"): "https://www.artstation.com/artwork/2Q6lg"}

art = {}
if sys.argv[1] != "--none":
    SRC = os.path.join(os.path.abspath(sys.argv[1]), "tools", "commander-print")
    load = lambda f: json.load(open(os.path.join(SRC, f), encoding="utf-8"))
    swaps, custom = load("art_swaps.json"), load("custom.json")
    pages = {}
    for f in glob.glob(os.path.join(SRC, "art_round*.json")):
        for v in json.load(open(f, encoding="utf-8")).values():
            if isinstance(v, dict) and v.get("page"): pages[(v["deck"], v["card"], v["entry"]["artist"])] = v["page"]
    for deck, cards in sorted(load("site-art/index.json")["art"].items()):
        art[deck] = {}
        for name, a in sorted(cards.items()):
            e = {"kind": a["kind"], "artist": a["artist"]}
            if a["kind"] == "fan card":
                c = custom[deck][name]
                assert c["by"] == a["artist"], (deck, name)
                e["link"] = "https://drive.google.com/file/d/%s/view" % c["file"]
            else:
                s = swaps[deck][name]
                assert (s["artist"], s["from"]) == (a["artist"], a["art_from"]), (deck, name)
                e["from"] = s["from"]
                if s.get("set"): e["set"] = s["set"]
                m = re.match(r"https://cards\.scryfall\.io/art_crop/front/./.(?:/)?([0-9a-f-]{36})\.jpg", s["art"])
                if m:
                    e["crop"] = s["art"].split("?")[0]
                    e["link"] = "https://scryfall.com/card/" + m.group(1)
                else:
                    link = pages.get((deck, name, s["artist"])) or BY_HAND.get((deck, name))
                    if link: e["link"] = link
            art[deck][name] = e
    every = [e for d in art.values() for e in d.values()]
    print(f"{len(every)} credits: {sum('crop' in e for e in every)} with a picture on Scryfall, "
          f"{sum('link' not in e for e in every)} without a link")
    for deck, d in art.items():
        for name, e in d.items():
            if "link" not in e: print("  no link:", deck, name, e["artist"])
json.dump(art, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
