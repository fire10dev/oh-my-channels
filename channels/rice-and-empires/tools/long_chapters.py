"""Print YouTube chapter timestamps for a long video (same layout math as shorts/src/LongVideo.tsx).
Usage: python3 tools/long_chapters.py l001   (reads shorts/src/<vid>.json + <vid>.timeline.json + long.config.json)"""
import json, re, sys
vid = sys.argv[1]
cfg = json.load(open('shorts/src/long.config.json'))
lines = json.load(open(f'shorts/src/{vid}.json')); tl = json.load(open(f'shorts/src/{vid}.timeline.json'))
at, prev, marks = 0, None, []
for i, l in enumerate(lines):
    if l['chapter'] != prev:
        marks.append((at, re.sub(r'^\d+ · ', '', l['chapter'])))
        if re.match(r'^\d+ · ', l['chapter']): at += round(cfg['card'] * cfg['fps'])
        prev = l['chapter']
    at += round((tl[i]['seconds'] + cfg['pad'] + (cfg['tail'] if i == len(lines) - 1 else 0)) * cfg['fps'])
for f, name in marks:
    s = f // cfg['fps']; print(f'{s // 60}:{s % 60:02d} {name}')
s = at // cfg['fps']; print(f'# total {s // 60}:{s % 60:02d}' + (' (placeholder timeline, no TTS yet)' if all(t['file'] is None for t in tl) else ''))
