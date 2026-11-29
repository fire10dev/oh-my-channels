"""Make a stickman PNG transparent outside the figure: flood-fill white from the borders.
Inside (head interior) stays opaque, tinted to paper. Usage: cutout.py in.png out.png"""
import sys
from PIL import Image, ImageDraw
im = Image.open(sys.argv[1]).convert("RGB")
w, h = im.size
key = (255, 0, 255)
for x, y in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 0), (w // 2, h - 1)]:
    if sum(im.getpixel((x, y))) > 700:
        ImageDraw.floodfill(im, (x, y), key, thresh=60)
out = Image.new("RGBA", (w, h))
px, op = im.load(), out.load()
PAPER = (245, 240, 229); INK = (24, 54, 45)
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        if (r, g, b) == key:
            op[x, y] = (0, 0, 0, 0)
        elif r > 200 and g > 200 and b > 200:
            op[x, y] = PAPER + (255,)  # white inside the figure -> paper
        elif max(r, g, b) - min(r, g, b) < 40 and r < 140:
            op[x, y] = INK + (255,)  # black line -> brand ink
        else:
            op[x, y] = (r, g, b, 255)  # keep colour (orange scarf)
bbox = out.getbbox()
out.crop(bbox).save(sys.argv[2])
print("ok", out.crop(bbox).size)
