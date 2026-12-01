"""Fetch every printing of every card in the site's lists from Scryfall, into a cache folder, for pick_printings.py.

usage: python3 tools/fetch_printings.py /path/to/cache [deck ...]   (default: every list; name decks to fetch only theirs)

One request a card, at most ten a second, as Scryfall asks. A card already in the cache is not fetched again.
Keeps only the fields the picking rule reads. The cache is not committed.
"""
import glob, hashlib, json, os, sys, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = sys.argv[1]
KEEP = ("id", "name", "set", "set_name", "set_type", "collector_number", "released_at", "lang", "frame", "frame_effects",
        "border_color", "full_art", "promo", "promo_types", "textless", "oversized", "digital", "image_status", "security_stamp",
        "layout", "games", "illustration_id", "artist", "type_line")
HEADERS = {"User-Agent": "deck-site-prep/1.0", "Accept": "application/json"}


def names():
    out = set()
    for f in glob.glob(os.path.join(HERE, "src", "lib", "data", "lists", "*.json")):
        if sys.argv[2:] and os.path.basename(f)[:-5] not in sys.argv[2:]: continue
        d = json.load(open(f, encoding="utf-8"))
        for c in d["commanders"] + [c for g in d["groups"] for c in g["cards"]] + d["sideboard"]:
            out.add(c["name"])
    return sorted(out)


def path(name):
    return os.path.join(CACHE, hashlib.sha1(name.encode()).hexdigest()[:16] + ".json")


def fetch(name):
    url = "https://api.scryfall.com/cards/search?" + urllib.parse.urlencode(
        {"q": '!"%s" game:paper' % name.split(" // ")[0], "unique": "prints", "order": "released", "include_extras": "true"})
    prints = []
    while url:
        for attempt in range(5):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=60) as r:
                    page = json.load(r)
                break
            except Exception as e:
                if attempt == 4: raise
                time.sleep(2 + 2 * attempt)
        time.sleep(0.11)
        prints += [{k: p.get(k) for k in KEEP} for p in page["data"]]
        url = page.get("next_page") if page.get("has_more") else None
    return prints


os.makedirs(CACHE, exist_ok=True)
todo = [n for n in names() if not os.path.exists(path(n))]
print(len(names()), "cards,", len(todo), "to fetch")
for i, n in enumerate(todo):
    try:
        json.dump({"name": n, "prints": fetch(n)}, open(path(n), "w", encoding="utf-8"), ensure_ascii=False)
    except Exception as e:
        print("failed:", n, e)
    if i % 100 == 99: print(i + 1, flush=True)
print("done")
