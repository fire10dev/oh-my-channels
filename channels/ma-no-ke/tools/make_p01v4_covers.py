"""7 ảnh bìa dọc 1080×1920 cho P01V4-SH1…SH7 + sheet duyệt.

Chạy (từ channels/ma-no-ke):
  uv run -q --with pillow --with numpy --with scipy python tools/make_p01v4_covers.py
Kiểu chữ theo thumbnail LONG v3 (p01v45/thumb/p01v47-ma-lai-v3.jpg).
Vùng an toàn Shorts: y 250–1470, x ≤ 930 (cột nút phải 150 px).
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
VERT = ROOT / "p01v45/vertical"
IMG = ROOT / "video/public/p01v45/img"
A2 = ROOT / "p01v45/dl-v2/A2.png"  # 8 góc đầu bay bà Tư, nền xanh
OUT = ROOT / "p01v45/thumb"
FONTS = Path.home() / "Library/Fonts"
HEAD = str(FONTS / "Anton-Regular.ttf")
KICK = str(FONTS / "Baloo2-ExtraBold.ttf")
W, H = 1080, 1920
SAFE_R = 930

WHITE, YELLOW, RED = (255, 255, 255), (255, 214, 10), (230, 30, 30)

# src: Vn = ảnh dọc; ("C09", cx) = ảnh 16:9 cắt dọc quanh tâm cx (0..1)
# blocks: [(y, size, [(chữ, màu)])]; y > 0 = đỉnh khối, y < 0 = đáy khối ở |y|
# Chữ đặt vào chỗ trống của từng cảnh, không đè mặt nhân vật.
TOP, BOT = 370, -1450
COVERS = {
    "SH1": dict(src="V1", blocks=[(TOP, 190, [("AI TRONG", WHITE), ("NỒI ĐẤY?!", YELLOW)]),
                                  (BOT, 96, [("MA LAI 4.0 LIVESTREAM", RED)])]),
    "SH2": dict(src="V5", blocks=[(TOP, 150, [("MẸ GIÀ", WHITE), ("THUÊ THEO GIỜ?!", YELLOW)]),
                                  (BOT, 110, [("CÁ KHO CŨNG THUÊ", RED)])]),
    "SH3": dict(src="V6", blocks=[(BOT, 180, [("HAI LUẬT", WHITE), ("CỦA MA LAI", YELLOW)])]),
    "SH4": dict(src="V2", blocks=[(TOP, 120, [("CÓ TÀI TRỢ", RED)]),
                                  (BOT, 170, [("ĐIỀU 4:", WHITE), ("ĐẮP KÍN CỔ MẸ", YELLOW)])]),
    # SH5–SH7 làm lại 29/11 (owner 15:39–15:40): chữ owner chốt, cảnh phải có ma lai nhìn thấy.
    # heads: [(cột, hàng trong A2, tâm x, tâm y, cao px, lật, xoay°, vệt bay (dx, dy) | None)]
    "SH5": dict(src="V3", blocks=[(TOP, 175, [("GIẢI CỨU", WHITE), ("MA LAI", YELLOW)])],
                heads=[(3, 0, 790, 960, 320, False, -32, (-34, -80))]),
    "SH6": dict(src="V4", blocks=[(TOP, 150, [("MA LAI CŨNG CÓ", WHITE), ("BÀ BẠN TỐT", YELLOW)])],
                heads=[(1, 0, 790, 800, 320, False, 0, None)]),
    "SH7": dict(src=("C04", 0.70), blocks=[(TOP, 135, [("MA LAI CŨNG LÀ", WHITE), ("NGƯỜI MẸ HIỀN", YELLOW)])],
                heads=[(2, 0, 400, 860, 400, False, -16, None)], warm=True),
}


def load(src):
    if isinstance(src, str):
        return Image.open(VERT / f"{src}.png").convert("RGB").resize((W, H), Image.LANCZOS)
    name, cx = src
    im = Image.open(IMG / f"{name}.png").convert("RGB")
    cw = round(im.height * W / H)
    x0 = min(max(round(im.width * cx - cw / 2), 0), im.width - cw)
    return im.crop((x0, 0, x0 + cw, im.height)).resize((W, H), Image.LANCZOS)


def shade(im, y0, y1, a0, a1):
    """Gradient đen từ alpha a0 (y0) tới a1 (y1) để chữ nổi."""
    ov = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(ov)
    for y in range(y0, y1):
        t = (y - y0) / max(1, y1 - y0)
        d.line([(0, y), (W, y)], fill=int(a0 + (a1 - a0) * t))
    return Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), im, ov)


def fit(text, font_path, size, maxw):
    while size > 40:
        f = ImageFont.truetype(font_path, size)
        if f.getbbox(text)[2] <= maxw:
            return f
        size -= 4
    return ImageFont.truetype(font_path, size)


def text(im, xy, s, font, fill, stroke):
    # bóng đổ mềm rồi chữ viền đen dày
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).text((xy[0] + 8, xy[1] + 10), s, font=font, fill=(0, 0, 0, 200),
                            stroke_width=stroke, stroke_fill=(0, 0, 0, 200))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)))
    ImageDraw.Draw(im).text(xy, s, font=font, fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0))


def block(im, lines, y, size, left=56, maxw=SAFE_R - 56, gap=6, draw=True):
    fs = [fit(t, HEAD, size, maxw) for t, _ in lines]
    hs = [f.getbbox(t)[3] - f.getbbox(t)[1] for f, (t, _) in zip(fs, lines)]
    total = sum(h + gap + f.size // 6 for h, f in zip(hs, fs)) - gap - fs[-1].size // 6
    if y < 0:
        y = -y - total
    top, end = y, y + total
    for f, h, (t, col) in zip(fs, hs, lines):
        if draw:
            text(im, (left, y - f.getbbox(t)[1]), t, f, col, max(8, f.size // 11))
        y += h + gap + f.size // 6
    return top, end


def live_badge(im, x, y):
    d = ImageDraw.Draw(im)
    f = ImageFont.truetype(KICK, 56)
    d.rounded_rectangle((x, y, x + 330, y + 92), 22, fill=(150, 10, 10), outline=(255, 120, 120), width=4)
    d.ellipse((x + 24, y + 32, x + 52, y + 60), fill=(255, 60, 60), outline=WHITE, width=3)
    d.text((x + 66, y + 14), "LIVE", font=f, fill=WHITE)
    d.text((x + 196, y + 14), "12K", font=f, fill=YELLOW)


def head_sprite(col, row):
    """Cắt 1 đầu bay từ sheet A2 (nền xanh #00FF00) -> RGBA đã khử viền xanh."""
    import numpy as np
    from scipy import ndimage
    sh = Image.open(A2).convert("RGB")
    cw, ch = sh.width // 4, sh.height // 2
    a = np.asarray(sh.crop((col * cw, row * ch, (col + 1) * cw, (row + 1) * ch))).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    fg = ~((g > 150) & (g - r > 60) & (g - b > 60))
    lab, n = ndimage.label(ndimage.binary_dilation(fg, iterations=6))
    keep = lab == (np.bincount(lab.ravel())[1:].argmax() + 1)
    fg &= keep
    a[..., 1] = np.minimum(g, np.maximum(r, b) + 10)  # khử ánh xanh ở mép
    alpha = Image.fromarray((fg * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1.2))
    im = Image.fromarray(a.clip(0, 255).astype("uint8")).convert("RGBA")
    im.putalpha(alpha)
    return im.crop(im.getbbox())


def paste_head(im, spec, warm=False):
    col, row, cx, cy, hgt, flip, rot, trail = spec
    sp = head_sprite(col, row)
    if flip:
        sp = sp.transpose(Image.FLIP_LEFT_RIGHT)
    sp = sp.resize((round(sp.width * hgt / sp.height), hgt), Image.LANCZOS)
    if rot:
        sp = sp.rotate(rot, Image.BICUBIC, expand=True)
    if warm:  # ánh đèn dầu ấm lên mặt xám cho dịu
        a = sp.getchannel("A")
        sp = Image.blend(sp.convert("RGB"), Image.new("RGB", sp.size, (255, 190, 120)), 0.16).convert("RGBA")
        sp.putalpha(a)
    # quầng sáng lạnh quanh đầu cho nổi trên nền
    glow = Image.new("RGBA", sp.size, (255, 220, 160, 0) if warm else (190, 230, 255, 0))
    glow.putalpha(sp.getchannel("A").filter(ImageFilter.GaussianBlur(18)).point(lambda v: v * 0.7))
    x, y = cx - sp.width // 2, cy - sp.height // 2
    if trail:  # vệt bay: bản mờ dần phía sau (bên trái-trên)
        for k, al in ((3, 0.15), (2, 0.25), (1, 0.4)):
            t = sp.copy()
            t.putalpha(t.getchannel("A").point(lambda v, al=al: v * al))
            im.alpha_composite(t, (x + trail[0] * k, y + trail[1] * k))
    pad = Image.new("RGBA", im.size, (0, 0, 0, 0))
    pad.alpha_composite(glow, (x, y))
    im.alpha_composite(pad.filter(ImageFilter.GaussianBlur(10)))
    im.alpha_composite(sp, (x, y))


def make(code, c):
    im = load(c["src"])
    im = shade(im, 0, 760, 170, 0)
    if any(y < 0 for y, _, _ in c["blocks"]):
        im = shade(im, 1000, H, 0, 170)
    im = im.convert("RGBA")
    for spec in c.get("heads", []):
        paste_head(im, spec, c.get("warm", False))
    # kicker kiểu LONG v3
    kf = ImageFont.truetype(KICK, 58)
    ky = 270
    text(im, (60, ky), "Truyện Ma ", kf, WHITE, 6)
    text(im, (60 + kf.getlength("Truyện Ma "), ky), "dở khóc dở cười", kf, YELLOW, 6)
    for y, size, lines in c["blocks"]:
        top, bot = block(im, lines, y, size)
        assert 250 <= top and bot <= 1470, (code, top, bot)
    if c.get("live"):
        live_badge(im, 60, 370)
    out = OUT / f"P01V4-{code}-cover.jpg"
    im.convert("RGB").save(out, quality=92)
    return out


def sheet(paths):
    tw, th = 360, 640
    pad, lab = 16, 56
    s = Image.new("RGB", (pad + len(paths) * (tw + pad), th + lab + 2 * pad), (24, 24, 28))
    d = ImageDraw.Draw(s)
    f = ImageFont.truetype(KICK, 40)
    for i, p in enumerate(paths):
        x = pad + i * (tw + pad)
        im = Image.open(p).resize((tw, th), Image.LANCZOS)
        s.paste(im, (x, pad))
        # vạch vùng an toàn (mờ) để owner thấy chữ có nằm trong không
        k = tw / W
        d.rectangle((x, pad + 250 * k, x + SAFE_R * k, pad + 1470 * k), outline=(80, 200, 255), width=1)
        d.text((x + 8, pad + th + 6), p.name.split("-")[1], font=f, fill=WHITE)
    out = OUT / "P01V4-SH-covers-sheet.jpg"
    s.save(out, quality=90)
    return out


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    paths = [make(k, v) for k, v in COVERS.items()]
    print("\n".join(map(str, paths)))
    print(sheet(paths))
