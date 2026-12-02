"""Copy the credits of the cards the Burrow prints with art no official printing has, and the cards as printed.

usage: python3 tools/export_art.py /path/to/workspace                      (credits only, no picture)
       python3 tools/export_art.py /path/to/workspace --pictures all       (and every card as printed)
       python3 tools/export_art.py /path/to/workspace --pictures wizards   (only those whose art is Wizards')
       python3 tools/export_art.py --none                                  (say nothing about them)

--pictures needs Pillow. It empties static/cards/ and writes static/cards/<deck>/<slug>.webp, 488 x 680, from the
print path's renders in site-art/<deck>/<slug>.jpg, and gives each such credit a `file`: the picture's address on
the site. "wizards" keeps back the cards whose art is not from a Magic card (the fan-made cards, the ArtStation
pictures, art from other card games, a fan-made token): this repo is public, and those artists were not asked.

Reads, in the operator's workspace repo under tools/commander-print/: site-art/index.json (which cards and tokens,
809 across sixteen decks on 1 December 2026, less any it marks `cut`), art_swaps.json (where each pasted picture came from), custom.json (the
fan-made cards) and art_round*.json (the page of each ArtStation picture).
Writes src/lib/data/art.json: deck -> card name -> {kind, artist, from, set, crop, link}. A token's name ends in
" token". kind is "pasted" (another picture set into the real card frame) or "fan card" (a whole card somebody
else made). crop is the picture on Scryfall's image server, for art that comes from another Magic card; art from
anywhere else has no crop. link is where the picture came from; one has none. file, when there, is the card as
printed, stored here; the lists show it in place of the official printing. A token's credit also has `token`, the
Scryfall id of the token printing the picture was set into: a deck can print several tokens of one name (the cats
print three Cats) and only that one has the other art.

Run tools/export_lists.py afterwards: it puts each credit on its card as `art`.
"""
import glob, json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "lib", "data", "art.json")
CARDS = os.path.join(ROOT, "static", "cards")
PICTURES = sys.argv[sys.argv.index("--pictures") + 1] if "--pictures" in sys.argv else None
assert PICTURES in (None, "all", "wizards"), "--pictures all or --pictures wizards"
# Pictures saved into the workspace by hand; their pages are in decisions/2026-11-29-0533-burrow-art-third-round.md.
BY_HAND = {("frogs", "Eternal Witness"): "https://www.artstation.com/artwork/2Q6lg",
           ("turtles", "Rapid Hybridization"): "https://www.biodiversitylibrary.org/page/2948321",
           ("turtles", "Purple-Crystal Crab"): "https://www.biodiversitylibrary.org/page/2948297",
           # the people pass, 2 December 2026 (workspace: tools/commander-print/side/people-audit/pass/outside/SOURCES.md)
           ("fox", "Kitsune Palliator"): "https://www.artstation.com/artwork/Leme6K",
           ("fox", "Split-Tail Miko"): "https://commons.wikimedia.org/wiki/File:Arctic_Fox_(Vulpes_lagopus)_from_the_viviparous_quadrupeds_of_North_America_(1845)_illustrated_by_John_Woodhouse_Audubon_(1812-1862).jpg",
           ("fox", "Mother of Runes"): "https://commons.wikimedia.org/wiki/File:American_Black_or_Silver_Fox_(Vulpes_fulvus)_from_the_viviparous_quadrupeds_of_North_America_(1845)_illustrated_by_John_Woodhouse_Audubon_(1812-1862).jpg",
           ("fox", "Pious Kitsune"): "https://commons.wikimedia.org/wiki/File:Bruno_Liljefors_-_Resting_fox_1890.jpg",
           ("fox", "Giver of Runes"): "https://commons.wikimedia.org/wiki/File:Bruno_Liljefors_-_Stalking_fox_1896.jpg",
           ("fox", "Selfless Samurai"): "https://commons.wikimedia.org/wiki/File:Bruno_Liljefors_-_Fox_in_winter_landscape_1919_(02).jpg",
           ("fox", "Silverstorm Samurai"): "https://curiosa.io/cards/arctic_fox",
           ("fox", "Kitsune Dawnblade"): "https://index.gatcg.com/card/foraging-fox"}

art, stored = {}, []
if sys.argv[1] != "--none":
    SRC = os.path.join(os.path.abspath(sys.argv[1]), "tools", "commander-print")
    load = lambda f: json.load(open(os.path.join(SRC, f), encoding="utf-8"))
    swaps, custom = load("art_swaps.json"), load("custom.json")
    pages = {}
    for f in glob.glob(os.path.join(SRC, "art_round*.json")):
        for v in json.load(open(f, encoding="utf-8")).values():
            if isinstance(v, dict) and v.get("page"): pages[(v["deck"], v["card"], v["entry"]["artist"])] = v["page"]
    index = load("site-art/index.json")
    for deck, cards in sorted(index["art"].items()):
        art[deck] = {}
        for name, a in sorted(cards.items()):
            if name in index["cut"].get(deck, []): continue   # printed nowhere: rendered, but in no list
            e = {"kind": a["kind"], "artist": a["artist"]}
            if a["kind"] == "fan card":
                c = custom[deck][name]
                assert c["by"] == a["artist"], (deck, name)
                e["link"] = "https://drive.google.com/file/d/%s/view" % c["file"]
            else:
                s = swaps[deck][name]
                assert (s["artist"], s["from"]) == (a["artist"], a["art_from"]), (deck, name)
                e["from"] = s["from"]
                if name.endswith(" token"): e["token"] = re.search(r"/([0-9a-f-]{36})\.png", s["scan"]).group(1)
                if s.get("set"): e["set"] = s["set"]
                m = re.match(r"https://cards\.scryfall\.io/art_crop/front/./.(?:/)?([0-9a-f-]{36})\.jpg", s["art"])
                if m:
                    e["crop"] = s["art"].split("?")[0]
                    e["link"] = "https://scryfall.com/card/" + m.group(1)
                else:
                    link = pages.get((deck, name, s["artist"])) or BY_HAND.get((deck, name))
                    if link: e["link"] = link
            if PICTURES == "all" or (PICTURES == "wizards" and "crop" in e):
                e["file"] = "/cards/" + a["file"][:-4] + ".webp"
                stored.append((os.path.join(SRC, "site-art", a["file"]), os.path.join(CARDS, a["file"][:-4] + ".webp")))
            art[deck][name] = e
    every = [e for d in art.values() for e in d.values()]
    print(f"{len(every)} credits: {sum('crop' in e for e in every)} with a picture on Scryfall, "
          f"{sum('link' not in e for e in every)} without a link")
    for deck, d in art.items():
        for name, e in d.items():
            if "link" not in e: print("  no link:", deck, name, e["artist"])
if os.path.isdir(CARDS): shutil.rmtree(CARDS)
if stored:
    from PIL import Image
    size = 0
    for src, out in stored:
        os.makedirs(os.path.dirname(out), exist_ok=True)
        im = Image.open(src).convert("RGB")
        assert im.size == (488, 680), (src, im.size)
        im.save(out, "WEBP", quality=84, method=6)
        size += os.path.getsize(out)
    # The pictures are cached for a week under their names (static/_headers), and a repainted card keeps its name, so a
    # browser went on showing the old picture (found 2 December 2026, the foxes' kitsune). Each address now ends with a
    # short hash of the picture, so a changed picture is a new address.
    import hashlib
    for deck in art.values():
        for e in deck.values():
            if "file" in e:
                h = hashlib.sha1(open(os.path.join(ROOT, "static", e["file"].lstrip("/")), "rb").read()).hexdigest()[:10]
                e["file"] += "?v=" + h
    print(f"{len(stored)} cards as printed in static/cards/, {size / 1e6:.1f} MB; {len(every) - len(stored)} kept back")
json.dump(art, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
