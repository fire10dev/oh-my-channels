# Per-scene narration (VieNeu, voice from script.json) with scripted pauses; writes wav per scene + timeline JSON with per-phrase timings.
# Usage: narrate.py <remotion-dir> [scene ids to redo...]   script.json = {voice, say{}, extra{}, scenes[]}; "/" = 0.30 s, "//" = 0.80 s
import sys, json, re, pathlib
import numpy as np
from vieneu import Vieneu
root = pathlib.Path(sys.argv[1]); (root/"public/audio/orig").mkdir(parents=True, exist_ok=True)
cfg = json.loads((root/"script.json").read_text())
VOICE = cfg.get("voice", "Thiện Minh"); SCENES = cfg["scenes"]; SAY = cfg.get("say", {})
GAP = {"/": 0.30, "//": 0.80, "end": 0.45}
v = Vieneu(); sr = v.sample_rate
def say(t):
    for k, w in SAY.items(): t = t.replace(k, w)
    return t
def trim(a, thr=0.01):
    i = np.where(np.abs(a) > thr)[0]
    return a if len(i) == 0 else a[max(i[0]-int(.02*sr), 0): i[-1]+int(.06*sr)]
lead = np.zeros(int(0.15*sr), dtype=np.float32)
ONLY = {int(x) for x in sys.argv[2:]}
prev = json.loads((root/"src/narration.orig.json").read_text()) if ONLY else []
out = []
for n, s in enumerate(SCENES, 1):
    if ONLY and n not in ONLY:
        out.append(prev[n-1]); continue
    toks = re.split(r"\s*(//|/)\s*", s); parts = [lead]; t = len(lead)/sr; phrases = []
    for i in range(0, len(toks), 2):
        txt = toks[i].strip(); g = GAP[toks[i+1] if i+1 < len(toks) else "end"]
        a = trim(np.asarray(v.infer(say(txt), voice=VOICE, temperature=0.5), dtype=np.float32).reshape(-1))
        phrases.append({"text": txt.rstrip("."), "start": round(t, 3), "end": round(t+len(a)/sr, 3)})
        parts += [a, np.zeros(int(g*sr), dtype=np.float32)]; t += len(a)/sr + g
    audio = np.concatenate(parts); f = f"audio/s{n:02d}.wav"
    v.save(audio, str(root/"public/audio/orig"/f"s{n:02d}.wav"))
    out.append({"id": n, "audio": f, "duration": round(len(audio)/sr, 3), "phrases": phrases})
    print(n, round(len(audio)/sr, 2), flush=True)
(root/"src/narration.orig.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
print("total", round(sum(o["duration"] for o in out), 2))
