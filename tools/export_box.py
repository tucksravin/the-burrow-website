"""Copy the deck box's drawings and the Burrow's stump logo out of the operator's workspace repo.

usage: python3 tools/export_box.py /path/to/workspace

Writes src/lib/data/box/{section,front,plan}.svg from the functions that draw the box's concept sheet
(the-bench/projects/commander-deck-carousel/doc-src/deckbox.py: fig_section, fig_front, fig_plan), and
src/lib/data/box/facts.json with the sizes that script works out. It only imports deckbox.py and calls those
functions; it writes nothing in the workspace. Needs what deckbox.py needs (see the bench project's README).
Also copies the logo, the S1 stump (tools/commander-print/backs/stumps/S1.svg), to src/lib/assets/stump.svg.

And the full plans, for /box/plans: the order pack the bench makes (order/test-boxes/). Its instructions go to
src/lib/data/box/ORDER.md, and a list of its parts, read from the tables in those instructions, to parts.json.
Every part file goes to static/box/parts/ (the SVG to cut from and the DXF), with the whole pack as
static/box/test-boxes.zip and the concept sheet as static/box/deck-box-standard.pdf, so each can be fetched.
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
    # the page names each drawing itself, so the drawing's own label would be read out twice; sizes take a multiplication sign
    svg = re.sub(r'(<svg[^>]*?) role="img" aria-label="[^"]*"', r'\1 aria-hidden="true"', svg, count=1)
    svg = re.sub(r"(?<=\d) x (?=\d)", " × ", svg).replace("over all<", "overall<")
    open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8").write(svg)
facts = dict(outside=[B.OUT_W, B.OUT_D, round(B.OUT_H if hasattr(B, "OUT_H") else B.BODY_H + 3 * B.T, 1)],
             inside=[B.IN_W, B.IN_D, B.IN_H], sheet=B.T, cards=B.CARDS,
             bays=dict(deck=B.DECK_BAY, middle=B.MID_BAY, dice=B.DICE_BAY),
             slot=[B.SLOT_W, B.SLOT_D, B.SLOT_H], slot_magnet=[B.MAG_D, B.MAG_T],
             middle_cards=int(B.MID_BAY / (B.C.single * B.P['loose'])))   # how many sleeved cards the middle bay takes, as deckbox.py works it out
json.dump(facts, open(os.path.join(OUT, "facts.json"), "w"), indent=1)
shutil.copy(os.path.join(WS, "tools", "commander-print", "backs", "stumps", "S1.svg"), os.path.join(HERE, "src", "lib", "assets", "stump.svg"))

# ---- the full plans
BENCH = os.path.join(WS, "the-bench", "projects", "commander-deck-carousel")
PACK = os.path.join(BENCH, "order", "test-boxes")
STATIC = os.path.join(HERE, "static", "box")
shutil.rmtree(os.path.join(STATIC, "parts"), ignore_errors=True)
shutil.copytree(os.path.join(PACK, "parts"), os.path.join(STATIC, "parts"))
# the same outlines as DXF, where the pack carries them (its folder for them has moved once already)
shutil.rmtree(os.path.join(STATIC, "dxf"), ignore_errors=True)
DXF = next((os.path.join(PACK, d) for d in sorted(os.listdir(PACK)) if d.startswith("dxf") and os.path.isdir(os.path.join(PACK, d))), None)
if DXF: shutil.copytree(DXF, os.path.join(STATIC, "dxf"))
shutil.copy(os.path.join(BENCH, "order", "test-boxes.zip"), os.path.join(STATIC, "test-boxes.zip"))
shutil.copy(os.path.join(BENCH, "deck-box-standard.pdf"), os.path.join(STATIC, "deck-box-standard.pdf"))
order = open(os.path.join(PACK, "ORDER.md"), encoding="utf-8").read()
open(os.path.join(OUT, "ORDER.md"), "w", encoding="utf-8").write(order)
parts = []; material = None
for line in order.splitlines():
    if line.startswith("### "): material = line[4:].strip()
    if line.startswith("## ") and not line.startswith("## The files"): material = None if parts else material
    m = re.match(r"\| `parts/(\w+)/([\w-]+)` \| (.*?) \| (.*?) \| (.*?) \|", line)
    if m and material:
        folder, stem, count, size, engraved = m.groups()
        svg = open(os.path.join(PACK, "parts", folder, stem + ".svg"), encoding="utf-8").read()
        parts.append(dict(folder=folder, stem=stem, material=material, count=count.strip(), size=size.strip(),
                          dxf=("/box/dxf/%s/%s.dxf" % (folder, stem)) if os.path.exists(os.path.join(STATIC, "dxf", folder, stem + ".dxf"))
                              else ("/box/parts/%s/%s.dxf" % (folder, stem)) if os.path.exists(os.path.join(STATIC, "parts", folder, stem + ".dxf")) else None,
                          engraved=engraved.strip() == "yes", name=re.sub(r"^(?:box\d+-[a-z]+-)?\d+-", "", stem).replace("-", " "),
                          viewBox=re.search(r'viewBox="([^"]+)"', svg).group(1),
                          body=re.sub(r"^.*?<svg[^>]*>|</svg>\s*$", "", svg, flags=re.S).strip()))
json.dump(parts, open(os.path.join(OUT, "parts.json"), "w", encoding="utf-8"), ensure_ascii=False)
print(facts)
print(len(parts), "parts;", sum(len(f) for _, _, f in os.walk(os.path.join(STATIC, "parts"))), "part files")
