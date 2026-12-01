"""Copy each deck's full list out of the operator's workspace repo into src/lib/data/lists/<deck>.json.

usage: python3 tools/export_lists.py /path/to/workspace

For the eight decks in the set the list is the one the print path builds (tools/commander-print/fetch.py: pools()),
so the site and the printer's order cannot disagree: the sleeve of a hundred, the sideboard, and the tokens to print
(tools/commander-print/tokens.json). For the four cut decks it is the full-theme list and sideboard they had when
they were cut (tools/commander-sim/page/work/decks/final_page.json); their tokens were never counted.

Card types come from decks/scry.json in tools/commander-sim/page/work/. Each picture is the printing that
tools/pick_printings.py chose for the deck (src/lib/data/printings.json), as an address on Scryfall's image server;
a card with no pick shows the printing it is printed from, or failing that hover/urls.json beside scry.json. Nothing
is fetched from the network, but for a basic land whose chosen printing the print path's printings.json does not have yet.

Each card of the eight decks also carries `print`: the Scryfall id of the printing in the sleeve
(tools/commander-print/site-art/index.json `printings`), which the page of every card as it prints shows. A basic
land carries `lands` instead, one entry for each different picture with its count: [{print, q}], from the sleeve
list's own choice (the third item of pools()) looked up in tools/commander-print/printings.json.

A card or token in src/lib/data/art.json (tools/export_art.py) is printed with art no official printing has. It keeps
its official picture as `img` and carries the credit of the other art as `art`; when the credit has a `file`, that is
the card as printed and the list shows it instead. Run export_art.py first. A token's credit goes only to the token
printing it names (`token`).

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
PRINTED = json.load(open(os.path.join(PRINT, "site-art", "index.json"), encoding="utf-8"))["printings"]   # deck -> card -> id, as printed
LANDS = json.load(open(os.path.join(PRINT, "printings.json"), encoding="utf-8"))   # the print path's picks; a basic is "Forest (BLB) 279"
POOLS = fetch.pools()
_picks = os.path.join(os.path.dirname(OUT), "printings.json")
PICKS = json.load(open(_picks, encoding="utf-8")) if os.path.exists(_picks) else {}
_art = os.path.join(os.path.dirname(OUT), "art.json")
ART = json.load(open(_art, encoding="utf-8")) if os.path.exists(_art) else {}
DECK = None   # the deck being written, so card() can find its pick
front = lambda n: n.split(" // ")[0]
SCRY = "https://cards.scryfall.io/normal/front/%s/%s/%s.jpg"


def ours(c, key, printing=None):
    """The credit of the art a card is printed with, if it is not an official printing's."""
    a = ART.get(DECK, {}).get(key)
    if a and a.get("token", printing) == printing: c["art"] = {k: v for k, v in a.items() if k != "token"}


def card(name, q=1):
    c = {"name": name}
    if q > 1: c["q"] = q
    ours(c, name)
    pick = PICKS.get(DECK, {}).get(name)
    printed = PRINTED.get(DECK, {}).get(name)
    url = URLS.get(name) or URLS.get(front(name))
    if printed: c["print"] = printed
    if pick: c["img"] = SCRY % (pick["id"][0], pick["id"][1], pick["id"])
    elif printed: c["img"] = SCRY % (printed[0], printed[1], printed)
    elif url: c["img"] = url.split("?")[0]
    return c


def land(key, name, p):
    """The Scryfall id of a basic land's chosen printing (set, number). The print path's printings.json has it once
    the laptop has rebuilt it; a land chosen since then is asked of Scryfall, the one thing this tool may fetch."""
    known = LANDS.get(key, {}).get("%s (%s) %s" % (name, p[0].upper(), p[1]))
    if known: return known["id"]
    import urllib.request
    req = urllib.request.Request("https://api.scryfall.com/cards/%s/%s" % p, headers={"User-Agent": "deck-list-export/1.0", "Accept": "application/json"})
    got = json.load(urllib.request.urlopen(req, timeout=30))
    assert got["name"] == name, (key, name, p, got["name"])
    print(f"  {key}: {name} ({p[0].upper()}) {p[1]} asked of Scryfall")
    return got["id"]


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
        cards, lands = {}, {}
        for q, n, p in POOLS[key]["sleeve"]:
            if n not in commanders: cards[n] = cards.get(n, 0) + q
            if p: lands.setdefault(n, []).append({"print": land(key, n, p), "q": q})
        side = [n for _, n, _ in POOLS[key]["side"]]
        tokens = []
        for t in TOKENS[key]:
            if not t["copies"] or t["marker"]: continue
            tok = {"name": t["name"], "what": t["what"], "copies": t["copies"]}
            ours(tok, t["name"] + " token", (t.get("print") or {}).get("id"))
            if t.get("print"): tok["img"] = SCRY % (t["print"]["id"][0], t["print"]["id"][1], t["print"]["id"])
            tokens.append(tok)
    else:
        cards = dict(PAGE[key]["thematic"]["cards"])
        side = [n for n, _ in PAGE[key]["sideboard"] if n not in cards]   # its record lists theme cards the hundred already holds
        tokens, lands = None, {}
    total = len(commanders) + sum(cards.values())
    assert total == 100, (key, total)
    groups = grouped(cards)
    for g in groups:
        for c in g["cards"]:
            if c["name"] in lands:
                assert sum(l["q"] for l in lands[c["name"]]) == c["q"], (key, c["name"])
                c["lands"] = lands[c["name"]]
    return {"commanders": [card(n) for n in commanders], "groups": groups, "total": total,
            "sideboard": [card(n) for n in side], "tokens": tokens}


os.makedirs(OUT, exist_ok=True)
for key in fetch.DECKS + CUT:
    DECK = key
    d = deck(key)
    json.dump(d, open(os.path.join(OUT, key + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    cards = d["commanders"] + [c for g in d["groups"] for c in g["cards"]] + d["sideboard"]
    if key in fetch.DECKS:   # every card must be showable as printed: its stored picture, or the printing in the sleeve
        bare = [c["name"] for c in cards if not (c.get("art", {}).get("file") or c.get("print") or c.get("lands"))]
        assert not bare, (key, "no picture as printed", bare)
    print(f"{key}: {d['total']} cards, {len(d['sideboard'])} in the sideboard, "
          f"{'no token count' if d['tokens'] is None else str(sum(t['copies'] for t in d['tokens'])) + ' tokens'}, "
          f"{sum(1 for c in cards if 'img' not in c)} without a picture, "
          f"{sum(1 for c in cards + (d['tokens'] or []) if 'art' in c)} of {len(ART.get(key, {}))} with other art")
