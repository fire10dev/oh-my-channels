"""Storyboard từ timeline: mỗi shot một khung (nền + sprite + phụ đề), ghép 4x3 mỗi trang.
python storyboard.py TIMELINE.json PUBLIC_DIR OUTDIR"""
import sys, json, pathlib, textwrap
from PIL import Image, ImageDraw, ImageFont

tl = json.load(open(sys.argv[1])); pub = pathlib.Path(sys.argv[2]); out = pathlib.Path(sys.argv[3])
out.mkdir(parents=True, exist_ok=True)
FW, FH = tl.get('w', 1920), tl.get('h', 1080)
TW, TH, CAP = (480, 270, 64) if FW > FH else (270, 480, 84)
font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 15)
bold = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 18)
cache = {}
def img(p):
    if p not in cache: cache[p] = Image.open(pub / p).convert('RGBA')
    return cache[p]

tiles = []
for n, s in enumerate(tl['shots'], 1):
    cx, cy, w = s['a']; src = img(s['img']); w = min(w, src.width, src.height * FW / FH); h = w * FH / FW
    x = min(max(cx - w / 2, 0), src.width - w); y = min(max(cy - h / 2, 0), src.height - h)  # kẹp như Story.tsx
    bg = src.crop((int(x), int(y), int(x + w), int(y + h))).resize((FW, FH))
    mid = (s['t0'] + s['t1']) / 2
    for c in tl['cuts']:
        if c['t0'] <= mid < c['t1']:
            sp = img(c['img']); l, t, k = c['from']; sw = int(c['size'] * k)
            sp = sp.resize((sw, int(sp.height * sw / sp.width)))
            bg.alpha_composite(sp, (int(l), int(t)))
    fr = Image.new('RGB', (TW, TH + CAP), 'white'); fr.paste(bg.convert('RGB').resize((TW, TH)), (0, 0))
    d = ImageDraw.Draw(fr)
    sub = ' '.join(x['text'] for x in tl['subs'] if s['t0'] - 0.05 <= x['t'] < s['t1'] - 0.05)
    pop = ' '.join(p['text'] for p in tl['pops'] if p['t0'] < s['t1'] and p['t1'] > s['t0'])
    d.text((6, 4), f"{n}  {int(s['t0'])//60}:{int(s['t0'])%60:02d}  {pathlib.Path(s['img']).stem}", font=bold, fill='yellow', stroke_width=2, stroke_fill='black')
    if pop: d.text((6, TH - 24), pop, font=bold, fill='white', stroke_width=2, stroke_fill='red')
    d.multiline_text((6, TH + 4), '\n'.join(textwrap.wrap(sub, 58 if FW > FH else 30)[:4]), font=font, fill='black')
    tiles.append(fr)

per = 12 if FW > FH else 14
cols = 4 if FW > FH else 7
for p in range(0, len(tiles), per):
    rows = (per + cols - 1) // cols
    sheet = Image.new('RGB', (cols * (TW + 6) + 6, (TH + CAP + 10) * rows + 6), '#333')
    for i, t in enumerate(tiles[p:p + per]):
        sheet.paste(t, (6 + (i % cols) * (TW + 6), 6 + (i // cols) * (TH + CAP + 10)))
    sheet.save(out / f'sb{p // per + 1:02d}.jpg', quality=85)
print(len(tiles), 'shots →', (len(tiles) + per - 1) // per, 'trang')
