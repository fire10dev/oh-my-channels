# Extract two frames per scene (35 % and 92 % of the scene) from a rendered Short and tile them into contact sheets (6 frames per sheet).
# Usage: frames.py <remotion-dir> <video> <out-prefix>
import sys, json, subprocess, pathlib, tempfile
from PIL import Image
root = pathlib.Path(sys.argv[1]); video = root/sys.argv[2]; out = root/sys.argv[3]
n = json.loads((root/"src/narration.json").read_text()); extra = json.loads((root/"script.json").read_text())["extra"]
T = lambda s: round(s*30); base = 0; times = []
for s in n:
    d = T(s["duration"] + extra.get(str(s["id"]), 0))
    times += [(s["id"], (base + d*0.35)/30), (s["id"], (base + d*0.92)/30)]; base += d
tmp = pathlib.Path(tempfile.mkdtemp()); ims = []
for k, (sid, t) in enumerate(times):
    f = tmp/f"{k:02d}.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", str(video), "-frames:v", "1", "-vf", "scale=360:640", str(f)], check=True)
    ims.append(Image.open(f))
per = 8
for p in range(0, len(ims), per):
    chunk = ims[p:p+per]; sheet = Image.new("RGB", (360*4, 640*2), "#000")
    for i, im in enumerate(chunk): sheet.paste(im, ((i % 4)*360, (i//4)*640))
    sheet.save(f"{out}-{p//per+1}.jpg", quality=80)
print("sheets", (len(ims)+per-1)//per, "total", round(base/30, 2))
