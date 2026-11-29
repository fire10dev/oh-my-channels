"""Tách character sheet nền xanh #00FF00 thành từng sprite PNG trong suốt.
python key_sheet.py OUTDIR A1.png A2.png ...  → OUTDIR/A1_1.png … (thứ tự: hàng trên → dưới, trái → phải)"""
import sys, pathlib, numpy as np
from PIL import Image
from scipy import ndimage as nd

out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
for p in sys.argv[2:]:
    im = np.asarray(Image.open(p).convert('RGB')).astype(np.int32)
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    # độ "xanh" so với kênh còn lại: >60 là nền, <20 là nhân vật, giữa là viền mềm
    d = g - np.maximum(r, b)
    a = np.clip((60 - d) / 40, 0, 1)
    fg = a > 0.5
    fg = nd.binary_opening(fg, iterations=2)
    lab, n = nd.label(nd.binary_dilation(fg, iterations=int(__import__("os").environ.get("DIL","3"))))
    objs = []
    for i, sl in enumerate(nd.find_objects(lab), 1):
        h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        if h * w < 120 * 120: continue
        objs.append(sl)
    # khử ánh xanh ở viền
    g2 = np.minimum(g, np.maximum(r, b) + 10)
    rgba = np.dstack([r, g2, b, (a * 255)]).clip(0, 255).astype(np.uint8)
    H = im.shape[0]
    # sprite dính nhau (rộng gấp đôi trung vị) → cắt dọc ở cột ít điểm ảnh nhất
    ws = sorted(sl[1].stop - sl[1].start for sl in objs); med = ws[len(ws) // 2]
    hs = sorted(sl[0].stop - sl[0].start for sl in objs); medh = hs[len(hs) // 2]
    split = []
    for sl in objs:
        w = sl[1].stop - sl[1].start; k = round(w / med)
        if k < 2 or (sl[0].stop - sl[0].start) < 0.7 * medh: split.append(sl); continue
        col = fg[sl].sum(0); cuts = [sl[1].start]
        for j in range(1, k):
            c0 = int(w * (j - 0.35) / k); c1 = int(w * (j + 0.35) / k)
            cuts.append(sl[1].start + c0 + int(np.argmin(col[c0:c1])))
        cuts.append(sl[1].stop)
        split += [(sl[0], slice(x0, x1)) for x0, x1 in zip(cuts, cuts[1:])]
    objs = split
    rows = sorted(objs, key=lambda s: ((s[0].start + s[0].stop) / 2 > H / 2, s[1].start))
    stem = pathlib.Path(p).stem
    for k, sl in enumerate(rows, 1):
        crop = rgba[sl].copy()
        cl, cn = nd.label(crop[..., 3] > 8)
        if cn > 1:
            sz = nd.sum(np.ones_like(cl), cl, range(1, cn + 1)); keep = np.isin(cl, 1 + np.nonzero(sz >= 0.05 * sz.max())[0])
            crop[..., 3] = crop[..., 3] * keep
        ys, xs = np.nonzero(crop[..., 3] > 8); crop = crop[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
        Image.fromarray(crop).save(out / f'{stem}_{k}.png')
    print(stem, len(rows), 'sprite')
