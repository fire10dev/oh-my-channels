# Loop "Did You Know?" (Flow Music, same track as the Đồng Văn Long) into a long bed: intro 0–A (gain ramp ×2.6→1 like Đồng Văn), loop A–B N times with
# a 2-beat crossfade at each join, then the tail B–end. Usage: make_bed.py N out.mp3
import sys, subprocess, numpy as np, pathlib
root = pathlib.Path(__file__).resolve().parent.parent; src = root/"music/did-you-know-flow.mp3"; N = int(sys.argv[1]); out = sys.argv[2]
SR = 48000; A, B, XF = 20.6, 57.9, 1.165
raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(src), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"])
x = np.frombuffer(raw, np.float32).reshape(-1, 2).copy(); a, b, xf = int(A*SR), int(B*SR), int(XF*SR)
intro = x[:a].copy(); g = np.interp(np.arange(a), [0, a-SR*2, a], [2.6, 2.6, 1.0])[:, None]; intro *= g
seg = x[a:b]; ramp = np.linspace(0, 1, xf)[:, None]
parts = [intro]
for k in range(N):
    s = seg.copy()
    s[:xf] = s[:xf]*ramp + x[b:b+xf]*(1-ramp) if k > 0 else s[:xf]   # previous loop's overrun fades out under this loop's head
    parts.append(s)
t = x[b:].copy(); parts.append(t)
y = np.clip(np.concatenate(parts), -1, 1)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-b:a", "192k", out], input=y.astype(np.float32).tobytes(), check=True)
print("bed", round(len(y)/SR, 3), "s")
