"""Compares two screenshot folders: python3 tests/pixeldiff.py DIR_A DIR_B"""
import os, sys
from PIL import Image, ImageChops

a, b = sys.argv[1:3]
bad = 0
for name in sorted(n for n in os.listdir(a) if n.endswith(".png")):
    box = ImageChops.difference(Image.open(f"{a}/{name}").convert("RGB"), Image.open(f"{b}/{name}").convert("RGB")).getbbox()
    print(f"{name}: {'identical' if box is None else 'DIFF ' + str(box)}")
    bad += box is not None
print("differences:", bad)
sys.exit(bool(bad))
