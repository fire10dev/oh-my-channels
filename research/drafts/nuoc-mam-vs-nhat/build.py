# build.py: beats.json + build/lines.json + build/tts/*.wav -> video/public/vo.wav + video/src/video.json
# Chạy bằng venv của VieNeu (có numpy, soundfile): ../../../shared/tts-vi/.venv/bin/python build.py
# Nhịp cắt theo teardown.md: mở đầu ~2,2 s/cảnh, thân bài ~3,2 s, phần kết ~4,5 s.
import json, pathlib
import numpy as np, soundfile as sf

FPS = 30
GAP_LINE, GAP_BEAT, CHAPTER_PAD = 0.18, 0.40, 1.6
SHOT = lambda ch: 2.2 if ch.startswith('Mở đầu') else 4.5 if ch.startswith('Kết') else 3.2
MOVES = ['in', 'left', 'right', 'out', 'up']

root = pathlib.Path(__file__).parent
beats = json.load(open(root / 'beats.json'))
lines = json.load(open(root / 'build/lines.json'))
pub = root / 'video/public'; pub.mkdir(parents=True, exist_ok=True)

sr = None; chunks = []; t = 0.0
def pad(sec):
    global t
    if sec > 0: chunks.append(np.zeros(int(round(sec * sr)), dtype=np.float32)); t += sec

out_beats = []
for b in beats:
    bl = [l for l in lines if l['beat'] == b['id']]
    is_ch = 'chapter' in b['ov']
    start = t
    if is_ch and sr: pad(CHAPTER_PAD)
    caps = []
    for l in bl:
        w, r = sf.read(root / f"build/tts/{l['i']:03d}.wav", dtype='float32')
        if w.ndim > 1: w = w.mean(axis=1)
        if sr is None: sr = r
        assert r == sr
        # cắt lặng đầu/cuối (ngưỡng -45 dB) để nhịp đọc liền
        nz = np.where(np.abs(w) > 10 ** (-45 / 20))[0]
        if len(nz): w = w[max(0, nz[0] - int(0.03 * sr)): nz[-1] + int(0.08 * sr)]
        caps.append({'start': round(t, 3), 'dur': round(len(w) / sr, 3), 'text': l['show']})
        chunks.append(w); t += len(w) / sr
        pad(GAP_LINE)
    pad(GAP_BEAT + (0.6 if is_ch else 0))
    dur = t - start
    imgs = b['imgs']; n_shots = max(len(imgs), round(dur / SHOT(b['ch'])))
    shots = []; s0 = start
    for k in range(n_shots):
        sd = dur / n_shots
        img = imgs[k % len(imgs)]
        exists = (root / 'build/img' / img).exists()
        shots.append({'start': round(s0, 3), 'dur': round(sd, 3), 'img': img if exists else None,
                      'hint': b['hint'], 'move': MOVES[(k + int(b['id'][1:])) % len(MOVES)]})
        s0 += sd
    out_beats.append({'id': b['id'], 'ch': b['ch'], 'start': round(start, 3), 'dur': round(dur, 3), 'ov': b['ov'], 'shots': shots, 'caps': caps})

pad(1.5)
vo = np.concatenate(chunks)
sf.write(pub / 'vo.wav', vo, sr)
total = len(vo) / sr
spec = {'fps': FPS, 'duration': round(total, 3), 'beats': out_beats}
json.dump(spec, open(root / 'video/src/video.json', 'w'), ensure_ascii=False, indent=0)
miss = sum(1 for b in out_beats for s in b['shots'] if not s['img'])
nshots = sum(len(b['shots']) for b in out_beats)
print(f"thời lượng {int(total // 60)}:{total % 60:04.1f} · {nshots} cảnh ({nshots / total * 60:.1f} cắt/phút) · thiếu ảnh {miss}")
for b in out_beats:
    if 'chapter' in b['ov']: print(f"  {int(b['start'] // 60)}:{int(b['start'] % 60):02d} {b['ov']['chapter']}")
