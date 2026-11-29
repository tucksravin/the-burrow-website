"""Make a WebP beside each small picture in static/img/ (the pages show these; the JPEGs stay as the copies).

usage: python3 tools/make_webp.py      (needs Pillow: pip install pillow)

Run again after copying new pictures in. The big pictures in static/img/full/ are left alone: the gallery opens
those one at a time, and a JPEG there keeps "save picture" useful.
"""
import glob, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
before = after = 0
for path in sorted(glob.glob(os.path.join(ROOT, "static", "img", "*.jpg"))):
    out = path[:-4] + ".webp"
    Image.open(path).convert("RGB").save(out, "WEBP", quality=82, method=6)
    before += os.path.getsize(path); after += os.path.getsize(out)
print(f"{before // 1024} KB of JPEG -> {after // 1024} KB of WebP")
