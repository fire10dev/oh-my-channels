#!/usr/bin/env python3
"""scripts/p02-than-trung-v4.md -> p02v4/long/lines.json + ids.json (id cố định, không remap)."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'scripts/p02-than-trung-v4.md'
OUT = ROOT / 'p02v4/long'
VOICES = {'MN', 'TT', 'PHAT', 'HONG', 'LOC'}
rx = re.compile(r'^- `(\d+)` \*\*([A-Z]+):\*\* (.+)$')
lines = []
for ln in SRC.read_text().splitlines():
    m = rx.match(ln)
    if m:
        i, v, t = int(m[1]), m[2], m[3].strip()
        assert v in VOICES, (i, v)
        lines.append({'i': i, 'voice': v, 'text': t})
ids = [x['i'] for x in lines]
assert len(ids) == len(set(ids)), 'id trùng'
OUT.mkdir(parents=True, exist_ok=True)
ids_f = OUT / 'ids.json'
if ids_f.exists():  # id đã cấp không được đổi giọng (thêm/bớt thì được)
    old = {x['i']: x for x in json.loads(ids_f.read_text())}
    for x in lines:
        if x['i'] in old and old[x['i']]['voice'] != x['voice']:
            sys.exit(f"id {x['i']} đổi giọng {old[x['i']]['voice']}→{x['voice']}: cấp id mới")
dump = lambda p, d: p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n')
dump(OUT / 'lines.json', lines)
dump(ids_f, lines)
w = sum(len(x['text'].split()) for x in lines)
by = {}
for x in lines: by[x['voice']] = by.get(x['voice'], 0) + 1
print(f'{len(lines)} câu, {w} chữ, giọng {by}')
