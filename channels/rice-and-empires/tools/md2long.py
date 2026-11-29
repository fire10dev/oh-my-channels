"""Build shorts/src/<vid>.json for a 16:9 long video from the narration table of scripts/<ID>-*.md.
Usage: python3 tools/md2long.py scripts/L001-*.md l001 [tools/say_l001.json]
Table: | # | EN narration | claims | VI | Image |  ·  chapter rows: | | **Title** | | | |
Image cell: first `new-NN[a-z]` or `s002/img-NN` key (+ optional tag [R]/[A]/[D]) or `title card` / `end card` / `split image`.
Image files: shorts/public/<vid>/<key>.jpg (s002/img-08 → s002-img-08.jpg, shown pillarboxed). Missing file → img null (placeholder).
"""
import json, re, sys, pathlib
md, vid = pathlib.Path(sys.argv[1]), sys.argv[2]
subs = json.loads(pathlib.Path(sys.argv[3]).read_text()) if len(sys.argv) > 3 else []
pub = pathlib.Path('shorts/public') / vid
out, chapter, tags, missing = [], None, {}, set()
for line in md.read_text().split('\n'):
    if not line.startswith('| '):
        continue
    c = [x.strip() for x in line.strip().strip('|').split('|')]
    if len(c) < 5:
        continue
    m = re.fullmatch(r'\*\*(.+)\*\*', c[1])
    if c[0] == '' and m:
        chapter = m.group(1)
        continue
    if not c[0].isdigit():
        continue
    cell = c[4]
    k = re.search(r'(new-\d+[a-z]?|s002/img-\d+)', cell)
    t = re.search(r'\[([RAD])\]', cell)
    if k:
        key = k.group(1).replace('/', '-')
        if t:
            tags.setdefault(key, t.group(1))
        f = pub / f'{key}.jpg'
        img = f'{vid}/{key}.jpg' if f.exists() else None
        if img is None:
            missing.add(key)
        kind = {'key': key, 'img': img, 'fit': 'pillar' if key.startswith('s002') else 'cover', 'tag': tags.get(key, '')}
    else:
        special = 'title' if 'title card' in cell else 'end' if 'end card' in cell else 'split' if 'split' in cell else 'card'
        kind = {'key': special, 'img': None, 'fit': 'card', 'tag': ''}
    say = c[1]
    for a, b in subs:
        say = say.replace(a, b)
    out.append({'id': f'l{int(c[0]):02d}', 'chapter': chapter, 'text': c[1], 'say': say, **kind})
pathlib.Path(f'shorts/src/{vid}.json').write_text('[\n' + ',\n'.join(' ' + json.dumps(x, ensure_ascii=False) for x in out) + '\n]\n')
print(len(out), 'lines;', sum(len(x['text'].split()) for x in out), 'words;', len({x['chapter'] for x in out}), 'chapters;',
      f'images missing {len(missing)}/{len({x["key"] for x in out if x["fit"] in ("cover", "pillar")})}')

# No TTS yet → placeholder timeline (≈ 140 wpm, file null = silent) so the composition can be previewed.
tl = pathlib.Path(f'shorts/src/{vid}.timeline.json')
if not tl.exists() or all(t.get('file') is None for t in json.loads(tl.read_text())):
    tl.write_text(json.dumps([{'id': x['id'], 'file': None, 'seconds': round(len(x['text'].split()) / 140 * 60, 2)} for x in out], indent=1))
    print('placeholder timeline written (no audio)')
