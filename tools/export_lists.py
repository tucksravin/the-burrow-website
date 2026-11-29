"""Copy each deck's full list out of the operator's workspace repo into src/lib/data/lists/<deck>.json.

usage: python3 tools/export_lists.py /path/to/workspace

For the eight decks in the set the list is the one the print path builds (tools/commander-print/fetch.py: pools()),
so the site and the printer's order cannot disagree: the sleeve of a hundred, the sideboard, and the tokens to print
(tools/commander-print/tokens.json). For the four cut decks it is the full-theme list and sideboard they had when
they were cut (tools/commander-sim/page/work/decks/final_page.json); their tokens were never counted.

Card types come from decks/scry.json in tools/commander-sim/page/work/. Each picture is the printing that
tools/pick_printings.py chose for the deck (src/lib/data/printings.json), as an address on Scryfall's image server;
a card with no pick falls back to hover/urls.json beside scry.json. Nothing is fetched from the network.

A card or token in src/lib/data/art.json (tools/export_art.py) is printed with art no official printing has. It keeps
its official picture as `img` and carries the credit of the other art as `art`; when the credit has a `file`, that is
the card as printed and the list shows it instead. Run export_art.py first.

A token's picture is the printing the print path chose for it (`print` in tokens.json), from Scryfall.
"""
import json, os, sys

WS = os.path.abspath(sys.argv[1])
PRINT = os.path.join(WS, "tools", "commander-print")
WORK = os.path.join(WS, "tools", "commander-sim", "page", "work")
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "lib", "data", "lists")
sys.path.insert(0, PRINT)
import fetch

ORDER = ["Creature", "Planeswalker", "Instant", "Sorcery", "Artifact", "Enchantment", "Battle", "Land"]
PLURAL = dict(Creature="Creatures", Planeswalker="Planeswalkers", Instant="Instants", Sorcery="Sorceries",
              Artifact="Artifacts", Enchantment="Enchantments", Battle="Battles", Land="Lands")
PICK = ["Land", "Creature", "Planeswalker", "Instant", "Sorcery", "Artifact", "Enchantment", "Battle"]   # a land creature is a land
CUT = ["birds", "bats", "circus", "rats"]

C = json.load(open(os.path.join(WORK, "decks", "scry.json"), encoding="utf-8"))
URLS = json.load(open(os.path.join(WORK, "hover", "urls.json"), encoding="utf-8"))
PAGE = json.load(open(os.path.join(WORK, "decks", "final_page.json"), encoding="utf-8"))["decks"]
TOKENS = json.load(open(os.path.join(PRINT, "tokens.json"), encoding="utf-8"))
POOLS = fetch.pools()
_picks = os.path.join(os.path.dirname(OUT), "printings.json")
PICKS = json.load(open(_picks, encoding="utf-8")) if os.path.exists(_picks) else {}
_art = os.path.join(os.path.dirname(OUT), "art.json")
ART = json.load(open(_art, encoding="utf-8")) if os.path.exists(_art) else {}
DECK = None   # the deck being written, so card() can find its pick
front = lambda n: n.split(" // ")[0]
SCRY = "https://cards.scryfall.io/normal/front/%s/%s/%s.jpg"


def ours(c, key):
    """The credit of the art a card is printed with, if it is not an official printing's."""
    a = ART.get(DECK, {}).get(key)
    if a: c["art"] = a


def card(name, q=1):
    c = {"name": name}
    if q > 1: c["q"] = q
    ours(c, name)
    pick = PICKS.get(DECK, {}).get(name)
    url = URLS.get(name) or URLS.get(front(name))
    if pick: c["img"] = SCRY % (pick["id"][0], pick["id"][1], pick["id"])
    elif url: c["img"] = url.split("?")[0]
    return c


def kind(name):
    t = (C.get(name) or C[front(name)])["type"].split(" // ")[0]
    return next(k for k in PICK if k in t)


def grouped(cards):
    groups = {k: [] for k in ORDER}
    for n, q in sorted(cards.items()):
        groups[kind(n)].append(card(n, q))
    return [{"name": PLURAL[k], "count": sum(c.get("q", 1) for c in groups[k]), "cards": groups[k]} for k in ORDER if groups[k]]


def deck(key):
    commanders = PAGE[key]["commander"]
    if key in fetch.DECKS:
        cards = {}
        for q, n, _ in POOLS[key]["sleeve"]:
            if n not in commanders: cards[n] = cards.get(n, 0) + q
        side = [n for _, n, _ in POOLS[key]["side"]]
        tokens = []
        for t in TOKENS[key]:
            if not t["copies"] or t["marker"]: continue
            tok = {"name": t["name"], "what": t["what"], "copies": t["copies"]}
            ours(tok, t["name"] + " token")
            if t.get("print"): tok["img"] = SCRY % (t["print"]["id"][0], t["print"]["id"][1], t["print"]["id"])
            tokens.append(tok)
    else:
        cards = dict(PAGE[key]["thematic"]["cards"])
        side = [n for n, _ in PAGE[key]["sideboard"] if n not in cards]   # its record lists theme cards the hundred already holds
        tokens = None
    total = len(commanders) + sum(cards.values())
    assert total == 100, (key, total)
    return {"commanders": [card(n) for n in commanders], "groups": grouped(cards), "total": total,
            "sideboard": [card(n) for n in side], "tokens": tokens}


os.makedirs(OUT, exist_ok=True)
for key in fetch.DECKS + CUT:
    DECK = key
    d = deck(key)
    json.dump(d, open(os.path.join(OUT, key + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    cards = d["commanders"] + [c for g in d["groups"] for c in g["cards"]] + d["sideboard"]
    print(f"{key}: {d['total']} cards, {len(d['sideboard'])} in the sideboard, "
          f"{'no token count' if d['tokens'] is None else str(sum(t['copies'] for t in d['tokens'])) + ' tokens'}, "
          f"{sum(1 for c in cards if 'img' not in c)} without a picture, "
          f"{sum(1 for c in cards + (d['tokens'] or []) if 'art' in c)} of {len(ART.get(key, {}))} with other art")
