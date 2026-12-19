# Narration (ZeroTTS Tiến Đạt) + SFX mix for the 9 Shorts.
# usage: <venv-with-zerotts>/bin/python narrate.py [S1 S2 ...]
# Writes public/<id>/voice.wav, public/<id>/mix.wav and public/data.json
# (scene timings, caption phrases, per-frame voice envelope for Bé Brain's mouth).
# Music is NOT mixed here: add the owner's Flow Music track with mix_music.sh once assets/ is synced.
import sys, json, re, pathlib, subprocess
import numpy as np, soundfile as sf
from zerotts import ZeroTTS
from shorts import SHORTS, SAY

ROOT = pathlib.Path(__file__).resolve().parent
PUB = ROOT / "public"
FPS, LEAD, SCENE_GAP = 30, 0.35, 0.30
GAP = {"/": 0.18, "//": 0.55}
tts = ZeroTTS.from_pretrained("zeroweight-ai/ZeroTTS"); SR = tts.sample_rate
rng = np.random.default_rng(7)

def say(t):
    for k in sorted(SAY, key=len, reverse=True): t = t.replace(k, SAY[k])
    return t

def trim(a, thr=0.012):
    i = np.where(np.abs(a) > thr)[0]
    return a if len(i) == 0 else a[max(i[0] - int(.02 * SR), 0): i[-1] + int(.08 * SR)]

def synth(text, tries=3):
    # Retry when the model runs long (rambling) or comes out near-silent.
    syl = len(text.split()); best = None
    for _ in range(tries):
        a = trim(tts.synthesize(say(text), voice="tiendat").reshape(-1).astype(np.float32))
        d = len(a) / SR
        if 0.16 * syl <= d <= 0.42 * syl + 0.6: return a
        if best is None or abs(d - 0.27 * syl) < abs(len(best) / SR - 0.27 * syl): best = a
    return best

def sfx(kind):
    t = np.arange(int(SR * 0.9)) / SR
    if kind in ("ding", "ping"):
        f = 1320 if kind == "ding" else 1760
        return 0.25 * np.sin(2 * np.pi * f * t) * np.exp(-t * 7)
    if kind in ("whoosh",):
        n = rng.standard_normal(len(t)); env = np.sin(np.pi * np.clip(t / 0.6, 0, 1)) ** 2
        n = np.convolve(n, np.ones(40) / 40, "same"); return 0.35 * n * env
    if kind in ("rumble", "boom", "thunder"):
        n = np.convolve(rng.standard_normal(len(t)), np.ones(300) / 300, "same") * 12
        return 0.5 * n * np.exp(-t * (3 if kind == "boom" else 1.6))
    if kind == "stamp":
        return 0.6 * np.sin(2 * np.pi * 90 * t) * np.exp(-t * 18) + 0.15 * rng.standard_normal(len(t)) * np.exp(-t * 40)
    if kind == "tick":
        out = np.zeros_like(t)
        for k in range(4): s = int(k * 0.2 * SR); out[s:s + 300] += 0.3 * np.sin(2 * np.pi * 2500 * t[:300]) * np.exp(-t[:300] * 300)
        return out
    if kind == "bubble":
        return 0.2 * np.sin(2 * np.pi * (400 + 900 * t) * t) * np.exp(-t * 6)
    if kind == "laugh":  # light "ha-ha" ad-lib made of tone bursts
        out = np.zeros_like(t)
        for k in range(3): s = int(k * 0.16 * SR); seg = t[:int(.1 * SR)]; out[s:s + len(seg)] += 0.18 * np.sin(2 * np.pi * (520 - 40 * k) * seg) * np.sin(np.pi * seg / .1)
        return out
    return np.zeros(1)

def syllables(s): return max(1, len(s.split()))

data = json.loads((PUB / "data.json").read_text()) if (PUB / "data.json").exists() else {}
only = set(sys.argv[1:])
for sh in SHORTS:
    if only and sh["id"] not in only: continue
    out = PUB / sh["id"]; out.mkdir(parents=True, exist_ok=True)
    parts = [np.zeros(int(LEAD * SR), np.float32)]; t = LEAD; scenes = []; fx = []
    for n, (line, vis, pose, sound) in enumerate(sh["scenes"]):
        start = t; phrases = []
        if sound: fx.append((start, sound))
        segs = re.split(r"\s*//\s*", line)
        for si, seg in enumerate(segs):
            pieces = [p.strip() for p in seg.split("/") if p.strip()]
            a = synth(", ".join(pieces)); d = len(a) / SR
            tot = sum(syllables(p) for p in pieces); c = t
            for p in pieces:  # caption timing: split segment time by syllable share
                w = d * syllables(p) / tot
                phrases.append({"text": p.rstrip(".,"), "start": round(c, 3), "end": round(c + w, 3)}); c += w
            parts.append(a); t += d
            g = GAP["//"] if si < len(segs) - 1 else SCENE_GAP
            parts.append(np.zeros(int(g * SR), np.float32)); t += g
        scenes.append({"start": round(start, 3), "end": round(t, 3), "vis": vis, "pose": pose, "phrases": phrases})
        print(sh["id"], n + 1, round(t - start, 2), flush=True)
    tail = 1.0; parts.append(np.zeros(int(tail * SR), np.float32)); t += tail
    voice = np.concatenate(parts)
    mix = voice.copy()
    for s, k in fx:
        e = sfx(k); i = int(s * SR); j = min(len(mix), i + len(e)); mix[i:j] += e[: j - i] * 0.6
    sf.write(out / "voice.wav", voice, SR); sf.write(out / "mix_raw.wav", mix, SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(out / "mix_raw.wav"),
                    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", str(out / "mix.wav")], check=True)
    hop = SR // FPS  # per-frame RMS of the voice only, for Bé Brain's mouth
    env = [float(np.sqrt(np.mean(voice[i:i + hop] ** 2))) for i in range(0, len(voice), hop)]
    m = max(env) or 1; env = [round(min(1, 2.2 * e / m), 3) for e in env]
    data[sh["id"]] = {"id": sh["id"], "title": sh["title"], "verdict": sh["verdict"], "slug": sh["slug"],
                      "duration": round(t, 3), "scenes": scenes, "env": env, "audio": f"{sh['id']}/mix.wav"}
    (PUB / "data.json").write_text(json.dumps(data, ensure_ascii=False))
    print(sh["id"], "total", round(t, 2), flush=True)
