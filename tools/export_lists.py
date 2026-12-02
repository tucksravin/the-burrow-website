"""Copy each deck's full list out of the operator's workspace repo into src/lib/data/lists/<deck>.json.

usage: python3 tools/export_lists.py /path/to/workspace [deck ...|eight|later]   (default: every deck the site shows)

The sixteen decks wired into the print path (tools/commander-print/fetch.py: EIGHT, the eight in the set, and
LATER_SET, the later adds) each take the list the print path builds (pools(later=True)), so the site and the
printer's order cannot disagree: the sleeve of a hundred, the sideboard, and the tokens to print
(tools/commander-print/tokens.json). Their commander is the first card of the printed hundred (decklist.hundred()),
which must be the one on their how-to card. The circus, the one deck cut, keeps the full-theme list and sideboard it
had when it was cut (tools/commander-sim/page/work/decks/final_page.json); its tokens were never counted.

Each of the sixteen also carries `second`: the same deck led by its second commander (alternates.json, or
side/<deck>/alternate.json for a later add whose own session wrote one), built by the print path's own
decklist.second(). It holds that commander, its hundred by type, its sideboard (the box's cards: the sideboard less
the cards its package puts in, plus the cards it takes out), its plan and why, and `out` and `in`, the package's
names. A basic land whose count the package changes loses its pictures-by-printing (`lands`).

Card types come from decks/scry.json in tools/commander-sim/page/work/, the later adds' own records
(measure/side-<deck>1/cards.json), and Scryfall for a card on neither. Each picture is the printing that
tools/pick_printings.py chose for the deck (src/lib/data/printings.json), as an address on Scryfall's image server;
a card with no pick shows the printing it is printed from, or failing that hover/urls.json beside scry.json, or
failing that Scryfall's own default printing of the name.

Each card of the sixteen also carries `print`: the Scryfall id of the printing in the sleeve
(tools/commander-print/site-art/index.json `printings`), which the page of every card as it prints shows. A basic
land carries `lands` instead, one entry for each different picture with its count: [{print, q}], from the sleeve
list's own choice (the third item of pools()) looked up in tools/commander-print/printings.json; a land chosen
since that was rebuilt is asked of Scryfall.

A card or token in src/lib/data/art.json (tools/export_art.py) is printed with art no official printing has. It keeps
its official picture as `img` and carries the credit of the other art as `art`; when the credit has a `file`, that is
the card as printed and the list shows it instead. Run export_art.py first. A token's credit goes only to the token
printing it names (`token`).

A token's picture is the printing the print path chose for it (`print` in tokens.json), from Scryfall.
"""
import json, os, re, sys

WS = os.path.abspath(sys.argv[1])
PRINT = os.path.join(WS, "tools", "commander-print")
WORK = os.path.join(WS, "tools", "commander-sim", "page", "work")
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "lib", "data", "lists")
sys.path.insert(0, PRINT)
import fetch, decklist

ORDER = ["Creature", "Planeswalker", "Instant", "Sorcery", "Artifact", "Enchantment", "Battle", "Land"]
PLURAL = dict(Creature="Creatures", Planeswalker="Planeswalkers", Instant="Instants", Sorcery="Sorceries",
              Artifact="Artifacts", Enchantment="Enchantments", Battle="Battles", Land="Lands")
PICK = ["Land", "Creature", "Planeswalker", "Instant", "Sorcery", "Artifact", "Enchantment", "Battle"]   # a land creature is a land
EIGHT, LATER = fetch.EIGHT, fetch.LATER_SET
CUT = ["circus"]

C = json.load(open(os.path.join(WORK, "decks", "scry.json"), encoding="utf-8"))
URLS = json.load(open(os.path.join(WORK, "hover", "urls.json"), encoding="utf-8"))
PAGE = json.load(open(os.path.join(WORK, "decks", "final_page.json"), encoding="utf-8"))["decks"]
TOKENS = json.load(open(os.path.join(PRINT, "tokens.json"), encoding="utf-8"))
PRINTED = json.load(open(os.path.join(PRINT, "site-art", "index.json"), encoding="utf-8"))["printings"]   # deck -> card -> id, as printed
LANDS = json.load(open(os.path.join(PRINT, "printings.json"), encoding="utf-8"))   # the print path's picks; a basic is "Forest (BLB) 279"
POOLS = fetch.pools(later=True)
HOWTO = json.load(open(os.path.join(PRINT, "howto", "howto.json"), encoding="utf-8"))
ALTS = decklist.alternates()
for _d in fetch.LATER:   # the later adds' own card records, from their settled league
    _f = os.path.join(WS, "tools", "commander-sim", "measure", "side-%s1" % _d, "cards.json")
    if os.path.exists(_f):
        for _n, _c in json.load(open(_f, encoding="utf-8")).items(): C.setdefault(_n, {"type": _c["type"]})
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


ASKED = {}   # Scryfall's answers this run: ("name", name) -> card object


def scryfall(names):
    """Ask Scryfall's collection endpoint for cards by exact name, 75 at a time."""
    import time, urllib.request
    names = [n for n in dict.fromkeys(names) if ("name", n) not in ASKED]
    for i in range(0, len(names), 75):
        ids = [{"name": front(n)} for n in names[i:i + 75]]
        req = urllib.request.Request("https://api.scryfall.com/cards/collection", data=json.dumps({"identifiers": ids}).encode(),
                                     headers={"User-Agent": "deck-list-export/1.0", "Accept": "application/json", "Content-Type": "application/json"})
        got = json.load(urllib.request.urlopen(req, timeout=60))
        assert not got.get("not_found"), got["not_found"]
        for c in got["data"]:
            for n in names[i:i + 75]:
                if front(n) in (c["name"], front(c["name"])): ASKED[("name", n)] = c
        time.sleep(0.15)
    for n in names: assert ("name", n) in ASKED, ("Scryfall did not answer", n)


def card(name, q=1):
    c = {"name": name}
    if q > 1: c["q"] = q
    ours(c, name)
    pick = PICKS.get(DECK, {}).get(name)
    printed = PRINTED.get(DECK, {}).get(name)
    url = URLS.get(name) or URLS.get(front(name))
    if printed: c["print"] = printed
    rec = C.get(name) or C.get(front(name))
    # a flip card (Kamigawa's, like Rune-Tail): the site offers to turn its picture over (the operator, 2 December 2026)
    if rec and " // " in rec["type"] and re.search(r"\bflip (?!a coin)", rec.get("text", ""), re.I): c["flip"] = True
    if pick: c["img"] = SCRY % (pick["id"][0], pick["id"][1], pick["id"])
    elif printed: c["img"] = SCRY % (printed[0], printed[1], printed)
    elif url: c["img"] = url.split("?")[0]
    return c


def land(key, name, p):
    """The Scryfall id of a basic land's chosen printing (set, number). The print path's printings.json has it once
    the laptop has rebuilt it; a land chosen since then is asked of Scryfall."""
    known = LANDS.get(key, {}).get("%s (%s) %s" % (name, p[0].upper(), p[1]))
    if known: return known["id"]
    import urllib.request
    req = urllib.request.Request("https://api.scryfall.com/cards/%s/%s" % p, headers={"User-Agent": "deck-list-export/1.0", "Accept": "application/json"})
    got = json.load(urllib.request.urlopen(req, timeout=30))
    assert got["name"] == name, (key, name, p, got["name"])
    print(f"  {key}: {name} ({p[0].upper()}) {p[1]} asked of Scryfall")
    return got["id"]


def kind(name):
    rec = C.get(name) or C.get(front(name)) or {"type": ASKED[("name", name)]["type_line"]}
    t = rec["type"].split(" // ")[0]
    return next(k for k in PICK if k in t)


def grouped(cards, lands):
    groups = {k: [] for k in ORDER}
    for n, q in sorted(cards.items()):
        groups[kind(n)].append(card(n, q))
    out = [{"name": PLURAL[k], "count": sum(c.get("q", 1) for c in groups[k]), "cards": groups[k]} for k in ORDER if groups[k]]
    for g in out:
        for c in g["cards"]:
            if c["name"] in lands and sum(l["q"] for l in lands[c["name"]]) == c.get("q", 1):
                c["lands"] = lands[c["name"]]
    return out


def deck(key):
    if key in CUT:
        commanders = PAGE[key]["commander"]
        cards = dict(PAGE[key]["thematic"]["cards"])
        side = [n for n, _ in PAGE[key]["sideboard"] if n not in cards]   # its record lists theme cards the hundred already holds
        total = len(commanders) + sum(cards.values())
        assert total == 100, (key, total)
        return {"commanders": [card(n) for n in commanders], "groups": grouped(cards, {}), "total": total,
                "sideboard": [card(n) for n in side], "tokens": None}
    hundred = decklist.hundred(key, POOLS)
    first = next(iter(hundred))
    assert first == HOWTO[key]["commander"], (key, first, "is not the commander on the how-to card")
    alt = ALTS[key]
    second = decklist.second(key, hundred, alt)
    lead = next(iter(second))
    side = [n for _, n, _ in POOLS[key]["side"]]
    scryfall([n for n in sorted(set(hundred) | set(second) | set(side)) if not (C.get(n) or C.get(front(n)))])
    lands = {}
    for q, n, p in POOLS[key]["sleeve"]:
        if p: lands.setdefault(n, []).append({"print": land(key, n, p), "q": q})
    tokens = []
    for t in TOKENS[key]:
        if not t["copies"] or t["marker"]: continue
        tok = {"name": t["name"], "what": t["what"], "copies": t["copies"]}
        ours(tok, t["name"] + " token", (t.get("print") or {}).get("id"))
        if t.get("print"): tok["img"] = SCRY % (t["print"]["id"][0], t["print"]["id"][1], t["print"]["id"])
        tokens.append(tok)
    out_cards = {n: q for n, q in hundred.items() if n != first}
    two_cards = {n: q for n, q in second.items() if n != lead}
    assert 1 + sum(out_cards.values()) == 100 and 1 + sum(two_cards.values()) == 100, key
    # the box beside the second hundred: the sideboard less what the package puts in, plus what it takes out
    went = [n for n in alt["out"] if n not in decklist.BASICS and n not in two_cards and n != lead]
    if first not in two_cards and first != lead: went = [first] + went
    side2 = [n for n in side if n not in two_cards and n != lead] + [n for n in dict.fromkeys(went) if n not in side]
    return {"commanders": [card(first)], "groups": grouped(out_cards, lands), "total": 100,
            "sideboard": [card(n) for n in side], "tokens": tokens,
            "second": {"commanders": [card(lead)], "groups": grouped(two_cards, lands), "total": 100,
                       "sideboard": [card(n) for n in side2], "plan": alt["plan"], "why": alt.get("why"),
                       "out": alt["out"], "in": alt["in"]}}


os.makedirs(OUT, exist_ok=True)
ALL = EIGHT + LATER + CUT
WANT = [k for a in sys.argv[2:] for k in (LATER if a == "later" else EIGHT if a == "eight" else [a])] or ALL
assert set(WANT) <= set(ALL), ("not a deck the site shows", sorted(set(WANT) - set(ALL)))
for key in WANT:
    DECK = key
    d = deck(key)
    lists = [d] + ([d["second"]] if "second" in d else [])
    bare = [c for l in lists for c in l["commanders"] + [c for g in l["groups"] for c in g["cards"]] + l["sideboard"] if "img" not in c]
    if bare:   # new to the deck since the site's picks and the hover pictures: Scryfall's own default printing
        scryfall([c["name"] for c in bare])
        for c in bare:
            got = ASKED[("name", c["name"])]
            c["img"] = (got.get("image_uris") or got["card_faces"][0]["image_uris"])["normal"].split("?")[0]
    json.dump(d, open(os.path.join(OUT, key + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    cards = d["commanders"] + [c for g in d["groups"] for c in g["cards"]] + d["sideboard"]
    if "second" in d:   # every card must be showable as printed: its stored picture, or the printing in the sleeve
        s = d["second"]
        both = cards + s["commanders"] + [c for g in s["groups"] for c in g["cards"]] + s["sideboard"]
        bare = sorted({c["name"] for c in both if not (c.get("art", {}).get("file") or c.get("print") or c.get("lands"))})
        if bare: print(f"  {key}: no picture as printed for", bare)
    print(f"{key}: {d['total']} cards, {len(d['sideboard'])} in the sideboard, "
          f"{'no token count' if d['tokens'] is None else str(sum(t['copies'] for t in d['tokens'])) + ' tokens'}, "
          f"{sum(1 for c in cards if 'img' not in c)} without a picture, "
          f"{sum(1 for c in cards + (d['tokens'] or []) if 'art' in c)} of {len(ART.get(key, {}))} with other art"
          + (f"; second: {d['second']['commanders'][0]['name']}, {len(d['second']['out'])} out, {len(d['second']['in'])} in" if "second" in d else ""))
