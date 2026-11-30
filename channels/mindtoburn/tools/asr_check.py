"""ASR check of VO vs text. Usage: .venv/bin/python tools/asr_check.py <vo_dir> <voice> [chNN ...]
Prints WER-ish diff per chapter + flags key names; writes <vo_dir>/<voice>/asr.json."""
import json, re, sys, difflib
from pathlib import Path
from faster_whisper import WhisperModel
import numpy as np, soundfile as sf

def load16k(p):
    a, sr = sf.read(p, dtype='float32')
    n = int(len(a) * 16000 / sr)
    return np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype('float32')
vo = Path(sys.argv[1]); voice = sys.argv[2]; only = sys.argv[3:]
m = WhisperModel('base.en', device='cpu', compute_type='int8')
KEYS = ['nokia', 'symbian', 'meego', 'lumia', 'elop', 'intel', 'microsoft', 'android', 'iphone']
norm = lambda s: re.sub(r"[^a-z0-9' ]", ' ', s.lower()).split()
res = {}
for w in sorted((vo/voice).glob('ch*.wav')):
    if only and w.stem not in only: continue
    ref = norm((vo/f'{w.stem}.txt').read_text())
    hyp = norm(' '.join(s.text for s in m.transcribe(load16k(w), beam_size=5, language='en')[0]))
    sm = difflib.SequenceMatcher(a=ref, b=hyp, autojunk=False)
    errs = [(' '.join(ref[i1:i2]), ' '.join(hyp[j1:j2])) for t,i1,i2,j1,j2 in sm.get_opcodes() if t != 'equal']
    miss = {k: (ref.count(k), hyp.count(k)) for k in KEYS if ref.count(k) != hyp.count(k)}
    wer = sum(max(i2-i1, j2-j1) for t,i1,i2,j1,j2 in sm.get_opcodes() if t != 'equal') / len(ref)
    res[w.stem] = {'wer': round(wer, 3), 'errors': errs, 'key_mismatch': miss}
    print(w.stem, f'wer={wer:.3f}', 'keys:', miss, '\n   ', errs[:12], flush=True)
(vo/voice/'asr.json').write_text(json.dumps(res, indent=1))
