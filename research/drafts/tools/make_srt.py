# Build SRT subtitles for a Remotion short from src/narration.json (scene offsets = duration + EXTRA, 30 fps rounding).
# Usage: make_srt.py <remotion-dir> <out.srt> <extra-json> [translation.json]   translation = list of per-scene phrase lists
import json, sys, pathlib
root = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2]); EXTRA = {int(k): v for k, v in json.loads(sys.argv[3]).items()}
tr = json.loads(pathlib.Path(sys.argv[4]).read_text()) if len(sys.argv) > 4 else None
n = json.loads((root/"src/narration.json").read_text()); T = lambda s: round(s*30)
cues, base = [], 0
for i, s in enumerate(n):
    if tr: assert len(tr[i]) == len(s["phrases"]), (s["id"], len(tr[i]), len(s["phrases"]))
    for j, p in enumerate(s["phrases"]):
        cues.append([(base + T(p["start"]))/30, (base + T(p["end"]))/30, tr[i][j] if tr else p["text"]])
    base += T(s["duration"] + EXTRA.get(s["id"], 0))
for k, c in enumerate(cues):  # hold each cue a bit, never past the next one
    nxt = cues[k+1][0] if k+1 < len(cues) else base/30
    c[1] = min(c[1] + 0.25, nxt - 0.02)
ts = lambda t: f"{int(t//3600):02d}:{int(t%3600//60):02d}:{int(t%60):02d},{int(round(t%1*1000)):03d}".replace(",1000", ",999")
out.write_text("".join(f"{k+1}\n{ts(a)} --> {ts(b)}\n{txt.strip().rstrip(',:')}\n\n" for k, (a, b, txt) in enumerate(cues)), encoding="utf-8")
print(out.name, len(cues), "cues, end", round(base/30, 2))
