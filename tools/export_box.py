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
for name in ("section", "front", "plan"):
    open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8").write(getattr(B, "fig_" + name)())
facts = dict(outside=[B.OUT_W, B.OUT_D, round(B.OUT_H if hasattr(B, "OUT_H") else B.BODY_H + 3 * B.T, 1)],
             inside=[B.IN_W, B.IN_D, B.IN_H], sheet=B.T, cards=B.CARDS,
             bays=dict(deck=B.DECK_BAY, middle=B.MID_BAY, dice=B.DICE_BAY),
             slot=[B.SLOT_W, B.SLOT_D, B.SLOT_H], slot_magnet=[B.MAG_D, B.MAG_T])
json.dump(facts, open(os.path.join(OUT, "facts.json"), "w"), indent=1)
shutil.copy(os.path.join(WS, "tools", "commander-print", "backs", "stumps", "S1.svg"), os.path.join(HERE, "src", "lib", "assets", "stump.svg"))
print(facts)
