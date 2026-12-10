# plan.py: script.md + prompts.py -> beats.json (lời + prompt + chữ trên hình) và queue.json (cho shared/imagegen/agy_gen.py)
import re, json
from prompts import B, STYLE
beats = []; ch = None; cur = None
for l in open('script.md'):
    l = l.rstrip('\n')
    if l.startswith('## Dữ kiện'): break
    if l.startswith('## '): ch = re.sub(r'^[\d:]+ — ', '', l[3:]).strip(); continue
    m = re.match(r'\[HÌNH: (.*)\]', l)
    if m and ch: cur = {'ch': ch, 'hint': m[1], 'say': []}; beats.append(cur); continue
    if l.startswith('> '): cur['say'].append(l[2:].strip())
assert len(beats) == len(B), (len(beats), len(B))
queue = []
for i, (b, (imgs, ov)) in enumerate(zip(beats, B), 1):
    assert b['say'], f'beat {i} không có lời'
    b['id'] = f'b{i:02d}'; b['ov'] = ov; b['imgs'] = []
    for k, p in enumerate(imgs, 1):
        name = f"{b['id']}_{k}.jpg"; b['imgs'].append(name); queue.append([name, f"{p}. {STYLE}"])
json.dump(beats, open('beats.json', 'w'), ensure_ascii=False, indent=1)
json.dump(queue, open('queue.json', 'w'), ensure_ascii=False, indent=0)
print(len(beats), 'beats,', len(queue), 'ảnh,', sum(len(s.split()) for b in beats for s in b['say']), 'âm tiết')
