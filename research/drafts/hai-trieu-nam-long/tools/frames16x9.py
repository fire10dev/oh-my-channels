# Contact sheets for the 16:9 Long: N frames per scene (default at 30 % / 62 % / 94 % of each scene), 4x4 per sheet, scene id + time burned in.
# Usage: frames16x9.py <remotion-dir> <video> <out-prefix> [first-scene last-scene]
import sys, json, subprocess, pathlib, tempfile
from PIL import Image, ImageDraw
root = pathlib.Path(sys.argv[1]); video = sys.argv[2]; out = sys.argv[3]
lo, hi = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (1, 999)
n = json.loads((root/"src/narration.json").read_text()); extra = json.loads((root/"script.json").read_text())["extra"]
T = lambda s: round(s*30); base = 0; times = []
for s in n:
    d = T(s["duration"] + extra.get(str(s["id"]), 0))
    if lo <= s["id"] <= hi: times += [(s["id"], (base + d*k)/30) for k in (0.30, 0.62, 0.94)]
    base += d
tmp = pathlib.Path(tempfile.mkdtemp()); ims = []
for k, (sid, t) in enumerate(times):
    f = tmp/f"{k:03d}.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", video, "-frames:v", "1", "-vf", "scale=640:360", str(f)], check=True)
    im = Image.open(f).convert("RGB"); ImageDraw.Draw(im).text((6, 340), f"S{sid} {int(t//60)}:{t%60:04.1f}", fill="#ff0")
    ims.append(im)
per = 12
for p in range(0, len(ims), per):
    sheet = Image.new("RGB", (640*3, 360*4), "#000")
    for i, im in enumerate(ims[p:p+per]): sheet.paste(im, ((i % 3)*640, (i//3)*360))
    sheet.save(f"{out}-{p//per+1:02d}.jpg", quality=82)
print("sheets", (len(ims)+per-1)//per, "total", round(base/30, 2))
