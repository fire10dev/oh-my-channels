"""Kokoro VO per chapter. Usage: .venv/bin/python tools/tts_vo.py <vo_dir> <voice> [speed] [chNN ...]
Reads chNN.txt (paragraphs = blank-line separated), writes <vo_dir>/<voice>/chNN.wav + timing.json."""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro import KPipeline
SR = 24000; PARA_PAUSE = 0.7
vo = Path(sys.argv[1]); voice = sys.argv[2]; speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
only = sys.argv[4:]
out = vo / voice; out.mkdir(exist_ok=True)
pipe = KPipeline(lang_code='b' if voice.startswith('b') else 'a', repo_id='hexgrad/Kokoro-82M')
tj = out / 'timing.json'; timing = json.loads(tj.read_text()) if tj.exists() else {}
for f in sorted(vo.glob('ch*.txt')):
    if only and f.stem not in only: continue
    paras = [p for p in f.read_text().split('\n\n') if p.strip()]
    parts = []
    for p in paras:
        a = np.concatenate([r.audio.numpy() for r in pipe(p, voice=voice, speed=speed) if r.audio is not None])
        parts += [a, np.zeros(int(PARA_PAUSE * SR), dtype=a.dtype)]
    audio = np.concatenate(parts)
    sf.write(out / f'{f.stem}.wav', audio, SR)
    timing[f.stem] = round(len(audio) / SR, 2); print(f.stem, timing[f.stem], flush=True)
tj.write_text(json.dumps(timing, indent=1))
