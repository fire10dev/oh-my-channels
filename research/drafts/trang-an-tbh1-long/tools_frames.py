# Contact sheets for the Long: frames at 45 % and 95 % of every scene, 4x3 per sheet. Usage: tools_frames.py <video> <out-prefix>
import sys, json, subprocess, pathlib, tempfile
from PIL import Image, ImageDraw
root = pathlib.Path(__file__).parent/"remotion"; video = sys.argv[1]; out = sys.argv[2]
n = json.loads((root/"src/narration.json").read_text()); extra = json.loads((root/"script.json").read_text())["extra"]
T = lambda s: round(s*30); base = 0; times = []
for s in n:
    d = T(s["duration"] + extra.get(str(s["id"]), 0))
    times += [(s["id"], (base + d*0.45)/30), (s["id"], (base + d*0.95)/30)]; base += d
tmp = pathlib.Path(tempfile.mkdtemp()); ims = []
W, H = 640, 360
for k, (sid, t) in enumerate(times):
    f = tmp/f"{k:03d}.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", video, "-frames:v", "1", "-vf", f"scale={W}:{H}", str(f)], check=True)
    im = Image.open(f); ImageDraw.Draw(im).text((6, H-16), f"S{sid} @{t:.1f}s", fill="#ff0")
    ims.append(im)
per = 12
for p in range(0, len(ims), per):
    sheet = Image.new("RGB", (W*3, H*4), "#000")
    for i, im in enumerate(ims[p:p+per]): sheet.paste(im, ((i % 3)*W, (i//3)*H))
    sheet.save(f"{out}-{p//per+1}.jpg", quality=82)
print("sheets", (len(ims)+per-1)//per, "total", round(base/30, 2))
