# Contact sheet of a folder of images (or a list of files) with file names, for eyeballing. Usage: sheet.py <out.jpg> <dir-or-files...> [--cols N]
import sys, pathlib
from PIL import Image, ImageDraw
args = sys.argv[2:]; cols = 4
if "--cols" in args: i = args.index("--cols"); cols = int(args[i+1]); del args[i:i+2]
files = []
for a in args:
    p = pathlib.Path(a); files += sorted(x for x in p.iterdir() if x.suffix.lower() in (".jpg", ".png", ".jpeg")) if p.is_dir() else [p]
W = 380; H = 300; rows = (len(files) + cols - 1)//cols
sheet = Image.new("RGB", (cols*W, rows*(H+24)), "#111")
d = ImageDraw.Draw(sheet)
for k, f in enumerate(files):
    im = Image.open(f).convert("RGB"); name = f"{f.stem} {im.width}x{im.height}"; im.thumbnail((W-8, H-8))
    x = (k % cols)*W; y = (k//cols)*(H+24)
    sheet.paste(im, (x + (W-im.width)//2, y + (H-im.height)//2)); d.text((x+6, y+H+4), name, fill="#fff")
sheet.save(sys.argv[1], quality=85); print(sys.argv[1], len(files))
