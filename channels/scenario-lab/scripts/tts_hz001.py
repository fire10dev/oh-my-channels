"""Kokoro TTS for HZ001: one call per line -> public/hz001/vo/<id>.wav + public/hz001/timing.json.

Usage (from channels/scenario-lab):
  ../../../oh-my-channels/shared/tts/.venv/bin/python scripts/tts_hz001.py [--force] [--bg-only]
--bg-only: skip TTS, only re-resolve still backgrounds (bg -> fallback if the image is missing).
Existing wavs are reused unless --force.
"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1]
TTS = ROOT.parents[2] / "oh-my-channels" / "shared" / "tts"
DATA = ROOT / "src" / "data" / "hz001.json"
OUT = ROOT / "public" / "hz001"
VO = OUT / "vo"
SR = 24000
GAP = 0.22  # pause between two lines inside one scene
BLEND = [("am_onyx", 0.6), ("am_michael", 0.4)]
SPEED = 1.0

force = "--force" in sys.argv
bg_only = "--bg-only" in sys.argv
scenes = json.loads(DATA.read_text())["scenes"]
VO.mkdir(parents=True, exist_ok=True)

k = voice = None
if not bg_only:
    from kokoro_onnx import Kokoro
    k = Kokoro(str(TTS / "kokoro-v1.0.onnx"), str(TTS / "voices-v1.0.bin"))
    voice = sum(k.get_voice_style(n) * w for n, w in BLEND)


def speak(text: str) -> np.ndarray:
    audio, sr = k.create(text, voice=voice, speed=SPEED, lang="en-us")
    assert sr == SR
    nz = np.nonzero(np.abs(audio) > 0.01)[0]
    return audio[max(nz[0] - int(0.02 * SR), 0): nz[-1] + int(0.06 * SR)].astype(np.float32)


def resolve_bg(sc: dict) -> str | None:
    p = sc["visual"]["props"]
    if sc["visual"]["t"] != "still":
        return None
    for b in (p.get("bg"), p.get("fallback"), "b01"):
        if b and (OUT / "bg" / f"{b}.png").exists():
            return b
    return None


timing, total, words = [], 0.0, 0
for sc in scenes:
    wav = VO / f"{sc['id']}.wav"
    if not bg_only and (force or not wav.exists()):
        parts = []
        for i, line in enumerate(sc["lines"]):
            if i:
                parts.append(np.zeros(int(GAP * SR), dtype=np.float32))
            parts.append(speak(line))
        sf.write(wav, np.concatenate(parts), SR)
        print(f"{sc['id']} {sc['lines'][0][:60]}", flush=True)
    dur = round(sf.info(wav).duration, 3) if wav.exists() else 4.0
    words += sum(len(l.split()) for l in sc["lines"])
    total += dur
    timing.append({"id": sc["id"], "audio": dur, "bg": resolve_bg(sc)})

(OUT / "timing.json").write_text(json.dumps({"scenes": timing}, indent=1))
print(f"scenes {len(timing)}  words {words}  speech {total:.1f}s  wps {words / total:.2f}")
