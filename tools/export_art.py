"""Copy the pictures of cards whose printed art differs from any official printing, with their credits.

usage: python3 tools/export_art.py /path/to/workspace      (needs Pillow: pip install pillow)
       python3 tools/export_art.py --none                  (take them all off the site again)

Reads tools/commander-print/site-art/ in the operator's workspace repo: index.json and one 488 x 680 JPEG a card.
Writes each as a WebP into static/cards/<deck>/ and the credits into src/lib/data/art.json:
deck -> card name -> {file, kind, artist, from, set}. A token's name ends in " token". kind is "pasted" (another
picture set into the real card frame) or "fan card" (a whole card somebody else made).

Run tools/export_lists.py afterwards: it gives each of these cards its picture here in place of Scryfall's.
With an empty art.json every card shows an official printing from Scryfall, as before.
"""
import json, os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARDS = os.path.join(ROOT, "static", "cards")
OUT = os.path.join(ROOT, "src", "lib", "data", "art.json")

shutil.rmtree(CARDS, ignore_errors=True)
art = {}
if sys.argv[1] != "--none":
    from PIL import Image
    SRC = os.path.join(os.path.abspath(sys.argv[1]), "tools", "commander-print", "site-art")
    before = after = 0
    for deck, cards in sorted(json.load(open(os.path.join(SRC, "index.json"), encoding="utf-8"))["art"].items()):
        art[deck] = {}
        os.makedirs(os.path.join(CARDS, deck), exist_ok=True)
        for name, a in sorted(cards.items()):
            src = os.path.join(SRC, a["file"])
            file = a["file"][:-4] + ".webp"
            im = Image.open(src).convert("RGB")
            assert im.size == (488, 680), (a["file"], im.size)
            im.save(os.path.join(CARDS, file), "WEBP", quality=84, method=6)
            before += os.path.getsize(src); after += os.path.getsize(os.path.join(CARDS, file))
            art[deck][name] = {k: v for k, v in (("file", file), ("kind", a["kind"]), ("artist", a["artist"]),
                                                 ("from", a.get("art_from")), ("set", a.get("set"))) if v}
    print(f"{sum(map(len, art.values()))} pictures, {before // 1024} KB of JPEG -> {after // 1024} KB of WebP")
json.dump(art, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
