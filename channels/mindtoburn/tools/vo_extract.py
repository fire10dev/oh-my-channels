#!/usr/bin/env python3
"""Extract VO text per chapter from long/script.md (§3 narration + Re-hook blockquotes).
Usage: vo_extract.py <episode_dir>  -> writes long/vo/chNN.txt (00=Prologue .. 08=Epilogue)."""
import re, sys, json, pathlib
ep = pathlib.Path(sys.argv[1]); src = (ep/'long/script.md').read_text().splitlines()
subs_p = ep/'long/vo/pronunciation.json'
SUBS = json.loads(subs_p.read_text()) if subs_p.exists() else {}
s = next(i for i,l in enumerate(src) if l.startswith('# 3.')); e = next(i for i,l in enumerate(src) if l.startswith('# 4.'))
chs, cur = [], None
for l in src[s:e]:
    if l.startswith('## '): cur = {'title': l[3:], 'narr': [], 'rehook': [], 'mode': 'narr'}; chs.append(cur); continue
    if cur is None: continue
    if l.startswith('### Visual'): cur['mode'] = 'skip'; continue
    if l.startswith('**Re-hook'): cur['mode'] = 'rehook'; continue
    if cur['mode'] == 'narr' and not l.startswith('**Target'): cur['narr'].append(l)
    elif cur['mode'] == 'rehook':
        if l.startswith('>'): cur['rehook'].append(l[1:].strip())
        elif l.strip() and not l.startswith('---'): cur['mode'] = 'skip'
def clean(lines):
    t = '\n'.join(lines); t = re.sub(r'^-{5,}$', '', t, flags=re.M)
    paras = [' '.join(p.split()) for p in re.split(r'\n\s*\n', t) if p.strip()]
    out = []
    for p in paras:
        p = p.replace('\\', '').replace('**', '').replace('*', '').replace('`', '')
        p = re.sub(r'\s*---\s*', ', ', p)  # em dash -> short pause
        for k, v in SUBS.items(): p = re.sub(k, v, p)
        out.append(p)
    return out
(ep/'long/vo').mkdir(parents=True, exist_ok=True)
for n, c in enumerate(chs):
    paras = clean(c['narr']) + clean([' '.join(c['rehook'])] if c['rehook'] else [])
    (ep/f'long/vo/ch{n:02d}.txt').write_text('\n\n'.join(paras) + '\n')
    print(f"ch{n:02d} {len(' '.join(paras).split()):4d}w  {c['title']}")
