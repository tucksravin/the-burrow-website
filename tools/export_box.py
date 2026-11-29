"""Copy the deck box's drawings and the Burrow's stump logo out of the operator's workspace repo.

usage: python3 tools/export_box.py /path/to/workspace

Writes src/lib/data/box/{section,front,plan}.svg from the functions that draw the box's concept sheet
(the-bench/projects/commander-deck-carousel/doc-src/deckbox.py: fig_section, fig_front, fig_plan), and
src/lib/data/box/facts.json with the sizes that script works out. It only imports deckbox.py and calls those
functions; it writes nothing in the workspace. Needs what deckbox.py needs (see the bench project's README).
Also copies the logo, the S1 stump (tools/commander-print/backs/stumps/S1.svg), to src/lib/assets/stump.svg.
"""
import contextlib, io, json, os, shutil, sys

WS = os.path.abspath(sys.argv[1])
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(HERE, "src", "lib", "data", "box")
sys.path.insert(0, os.path.join(WS, "the-bench", "projects", "commander-deck-carousel", "doc-src"))
with contextlib.redirect_stdout(io.StringIO()):   # deckbox.py prints its own checks as it loads
    import deckbox as B

os.makedirs(OUT, exist_ok=True)
import re


def dress_lid(svg):
    """The site's own touch on the bench's drawing of the lid: the squirrel engraved beside the colour windows, and the
    five windows in the five colours. It changes no size; the bench's drawing leaves the face blank and says so in words."""
    lid = open(os.path.join(HERE, "src", "lib", "data", "lids", "squirrels.svg"), encoding="utf-8").read()
    vb = re.search(r'viewBox="([^"]+)"', lid).group(1)
    paths = "".join(re.findall(r"<path[^>]*>", lid)).replace('fill="#000"', "")
    # the lid from above is the widest pale rectangle in the drawing
    m = max(re.finditer(r'<rect class="cut2" x="([\d.-]+)" y="([\d.-]+)" width="([\d.-]+)" height="([\d.-]+)"/>', svg), key=lambda r: float(r.group(3)))
    x, y, w, h = map(float, m.groups())
    art = '<svg class="engraved" x="%.2f" y="%.2f" width="%.2f" height="%.2f" viewBox="%s" preserveAspectRatio="xMidYMid meet">%s</svg>' % (
        x + w * 0.30, y + h * 0.14, w * 0.5, h * 0.72, vb, paths)
    svg = svg.replace(m.group(0), m.group(0) + art)
    # the note that stood in for the picture moves under the lid
    svg = re.sub(r'<text class="tx" x="[\d.-]+" y="[\d.-]+"( text-anchor="middle" font-size="[\d.]+">)one animal on this face, another on the back',
                 '<text class="tx" x="%.2f" y="%.2f"\\1the squirrels\u2019 lid; another animal can go on the back' % (x + w / 2, y + h + 30), svg)
    colours = iter("WUBRG")
    return re.sub(r'<circle class="plate"', lambda _: '<circle class="plate pip o%s"' % next(colours), svg, count=5)


for name in ("section", "front", "plan"):
    svg = getattr(B, "fig_" + name)()
    if name == "front": svg = dress_lid(svg)
    open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8").write(svg)
facts = dict(outside=[B.OUT_W, B.OUT_D, round(B.OUT_H if hasattr(B, "OUT_H") else B.BODY_H + 3 * B.T, 1)],
             inside=[B.IN_W, B.IN_D, B.IN_H], sheet=B.T, cards=B.CARDS,
             bays=dict(deck=B.DECK_BAY, middle=B.MID_BAY, dice=B.DICE_BAY),
             slot=[B.SLOT_W, B.SLOT_D, B.SLOT_H], slot_magnet=[B.MAG_D, B.MAG_T])
json.dump(facts, open(os.path.join(OUT, "facts.json"), "w"), indent=1)
shutil.copy(os.path.join(WS, "tools", "commander-print", "backs", "stumps", "S1.svg"), os.path.join(HERE, "src", "lib", "assets", "stump.svg"))
print(facts)
