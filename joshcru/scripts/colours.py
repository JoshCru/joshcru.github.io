"""Print the main colours in an image, most common first.

Usage: python3 scripts/colours.py src/JoshCru.jpg
"""
import sys

from PIL import Image

image = Image.open(sys.argv[1]).convert("RGB")
image.thumbnail((200, 200))
total = image.width * image.height

quantised = image.quantize(8)
palette = quantised.getpalette()

for count, index in sorted(quantised.getcolors(), reverse=True):
    r, g, b = palette[index * 3 : index * 3 + 3]
    print(f"#{r:02x}{g:02x}{b:02x}  {round(count * 100 / total)}%")
