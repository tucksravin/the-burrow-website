"""Cut the two typefaces down to what the site uses, into src/lib/fonts/.

usage: python3 tools/make_fonts.py      (needs fonttools and brotli: pip install fonttools brotli; and npm install done)

Fraunces is drawn everywhere with SOFT 100 and WONK 1, so those two axes are fixed here and no longer travel with the
file; its optical size and weight stay variable. Newsreader keeps its optical size and weight. Both are cut to the
characters an English page uses (Latin, Latin-1, dashes, curly quotes, the ellipsis, the minus and multiplication
signs, arrows the gallery uses). The sources are the @fontsource-variable packages in node_modules; their licence
(SIL OFL 1.1) lets the fonts be modified and requires the licence to travel with them, which src/lib/fonts/OFL.txt does.
Run again if the site starts using a character outside the list (it would fall back to the next font in the stack).
"""
import os, shutil
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "node_modules", "@fontsource-variable")
OUT = os.path.join(ROOT, "src", "lib", "fonts")
UNICODES = [*range(0x20, 0x7F), *range(0xA0, 0x100), 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026, 0x2212, 0x00D7,
            0x2039, 0x203A, 0x2713, 0x2022, 0x2190, 0x2192]
JOBS = [("fraunces", "fraunces-latin-full-normal.woff2", "fraunces.woff2", {"SOFT": 100, "WONK": 1}),
        ("fraunces", "fraunces-latin-full-italic.woff2", "fraunces-italic.woff2", {"SOFT": 100, "WONK": 1}),
        ("newsreader", "newsreader-latin-opsz-normal.woff2", "newsreader.woff2", {}),
        ("newsreader", "newsreader-latin-opsz-italic.woff2", "newsreader-italic.woff2", {})]

os.makedirs(OUT, exist_ok=True)
for family, source, target, pin in JOBS:
    path = os.path.join(SRC, family, "files", source)
    font = TTFont(path)
    if pin: font = instancer.instantiateVariableFont(font, pin)
    if "gvar" in font:  # pinning an axis can leave a glyph with no entry, which the subsetter then trips on
        for name in font.getGlyphOrder():
            if name not in font["gvar"].variations: font["gvar"].variations[name] = []
    opts = subset.Options(); opts.layout_features = ["*"]; opts.flavor = "woff2"; opts.notdef_outline = True; opts.name_IDs = ["*"]
    sub = subset.Subsetter(opts); sub.populate(unicodes=UNICODES); sub.subset(font)
    font.flavor = "woff2"; font.save(os.path.join(OUT, target))
    axes = [a.axisTag for a in font["fvar"].axes] if "fvar" in font else []
    print(f"{target}: {os.path.getsize(path) // 1024} KB -> {os.path.getsize(os.path.join(OUT, target)) // 1024} KB, axes {axes}")
for family in ("fraunces", "newsreader"):
    lic = os.path.join(SRC, family, "LICENSE")
    if os.path.exists(lic): shutil.copy(lic, os.path.join(OUT, f"OFL-{family}.txt"))
