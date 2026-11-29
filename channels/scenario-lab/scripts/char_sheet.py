"""Cut out every public/chars/NN-*.png (via cutout.py logic) and tile them on warm paper with labels,
plus a row at 120 px tall to check thumbnail legibility. Usage: char_sheet.py <chars_dir> <out.jpg>"""
import sys, pathlib, importlib.util
from PIL import Image, ImageDraw, ImageFont
spec = importlib.util.spec_from_file_location("cutout", pathlib.Path(__file__).with_name("cutout.py"))
d = pathlib.Path(sys.argv[1]); outp = sys.argv[2]
PAPER, INK = (245, 240, 229), (24, 54, 45)
files = sorted(p for p in d.glob("[0-9][0-9]-*.png"))
cells = []
for p in files:
    cut = d / "cut" / p.name
    cut.parent.mkdir(exist_ok=True)
    if not cut.exists():
        import subprocess
        subprocess.run([sys.executable, "-I", str(pathlib.Path(__file__).with_name("cutout.py")), str(p), str(cut)], check=True)
    cells.append((p.stem, Image.open(cut)))
W, H, cols = 380, 560, 4
rows = (len(cells) + cols - 1) // cols
sheet = Image.new("RGB", (W * cols, H * rows + 200), PAPER)
dr = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", 26)
except OSError:
    font = ImageFont.load_default()
for i, (name, im) in enumerate(cells):
    cx, cy = (i % cols) * W, (i // cols) * H
    s = min((W - 40) / im.width, (H - 90) / im.height)
    t = im.resize((int(im.width * s), int(im.height * s)))
    sheet.paste(t, (cx + (W - t.width) // 2, cy + 20), t)
    dr.text((cx + 20, cy + H - 50), name.replace("-", " ", 1).upper(), fill=INK, font=font)
    dr.rectangle([cx, cy, cx + W - 1, cy + H - 1], outline=(207, 196, 174))
# thumbnail-size row: each figure at 120 px tall
y0 = H * rows + 30
dr.text((20, y0), "AT THUMBNAIL SIZE (120 px):", fill=INK, font=font)
for i, (name, im) in enumerate(cells):
    s = 120 / im.height
    t = im.resize((max(1, int(im.width * s)), 120))
    sheet.paste(t, (40 + i * (W * cols - 80) // len(cells), y0 + 50), t)
sheet.save(outp, quality=90)
print("ok", sheet.size, len(cells))
