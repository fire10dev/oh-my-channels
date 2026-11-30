#!/usr/bin/env python3
"""edit.json + VO timing -> remotion/src/<vid>.json (beats timed in seconds) and public/<vid> symlink.
Usage: build_edit.py <episode_dir> <voice> <vid>. Beat start = chapter start + word-share of preceding paragraphs."""
import json, sys, pathlib, os
ep = pathlib.Path(sys.argv[1]).resolve(); voice, vid = sys.argv[2], sys.argv[3]
root = pathlib.Path(__file__).resolve().parent.parent / 'remotion'
ed = json.loads((ep/'long/edit.json').read_text()); vo = ep/'long/vo'
timing = json.loads((vo/voice/'timing.json').read_text())
GAP, INTRO, OUTRO = 1.2, 0.6, 4.0
t = INTRO; chs = []
for c in ed['chapters']:
    dur = timing[c['vo']]; paras = [p for p in (vo/f"{c['vo']}.txt").read_text().split('\n\n') if p.strip()]
    w = [len(p.split()) for p in paras]; tot = sum(w)
    pstart = [t + dur * sum(w[:i]) / tot for i in range(len(w))]
    beats = []
    for i, b in enumerate(c['beats']):
        s = pstart[b['p']]; e = pstart[c['beats'][i+1]['p']] if i + 1 < len(c['beats']) else t + dur + GAP
        beats.append({**b, 'start': round(s, 2), 'end': round(e, 2)})
    chs.append({'title': c['title'], 'sub': c['sub'], 'start': round(t, 2), 'dur': dur, 'audio': f"{vid}/vo/{voice}/{c['vo']}.wav", 'beats': beats})
    t += dur + GAP
out = {'vid': vid, 'total': round(t + OUTRO, 2), 'chapters': chs, 'music': None}
(root/'src'/f'{vid}.json').write_text(json.dumps(out, indent=1))
(root/'public').mkdir(exist_ok=True); link = root/'public'/vid
if not link.exists(): os.symlink(ep/'long', link)
print('total', out['total'])
