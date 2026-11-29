# build_p01v4_shorts.py SH1 [SH2 …] — 7 short dọc 1080×1920 cắt từ LONG Ma Lai v4.7 (P01V4-SH1…SH7).
#   Câu: p01v45/shorts/plan.json (id LONG 101–223 → giọng video/public/p01v45/vo; câu mới {v,t,i} 301–307 → p01v45/shorts/tts + FX giọng).
#   pop/sfx/com/live/mute lấy theo câu từ SPEC của LONG (nhịp không lời đứng ngay trước câu thì dồn vào câu đó). Nghỉ 0.3 s giữa câu.
#   Shot: VERT (ảnh dọc V1–V6, theo đầu câu) trước; còn lại tự cắt dọc từ shot 16:9 v4.6 (p01v46_shots) + sprite đặt giữa khung.
#   → video/src/data/p01v4-shN.json, composition P01V4-SHN (video/src/index.tsx).
import copy, json, shutil, struct, subprocess, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import build_p01v45_long as B
from p01v46_shots import SHOTS as V46

ROOT, PUB = B.ROOT, B.PUB
SHD = ROOT / 'p01v45' / 'shorts'
VDIR = ROOT / 'p01v45' / 'vertical'
OUTP = PUB / 'p01v4s'                      # đồ riêng của short: ảnh dọc, giọng câu mới, nhạc
GAP = 0.3
W, H = 1080, 1920
LAYOUT_SH1 = dict(live=200, pop=300, com=520, comRight=60, sub=1180, subSize=64)  # SH1 đã render (owner OK 29/11)
# từ SH2 (owner 29/11): bình luận hạ xuống dưới phụ đề, lệch trái né cột nút Shorts bên phải, tối đa 2 cái cùng lúc
LAYOUT = dict(live=200, pop=300, com=1340, comRight=420, sub=1180, subSize=64)
MAXCOM = 2

# ---- khung cắt [cx, cy, rộng] theo pixel ảnh nguồn
def P(cx=576, cy=1024): return [cx, cy, 1152]   # ảnh dọc V* 1152×2048: toàn khung
def PC(cx, cy): return [cx, cy, 820]            # cận
def PX(cx, cy): return [cx, cy, 600]            # rất cận
def S(img, a, b, **o): return dict(img=img, a=a, b=b, **o)

# V1 nồi cơm (đầu ~403,1150; mèo ~826,1190) · V2 kéo chăn (mặt Tùng ~210,630; flash ~420,900; gối trống ~830,1270)
# V3 giật chăn (mặt bà Hạnh ~390,650; nắng trên gối ~920,1230) · V4 bà Hạnh phòng 4 (mặt ~420,960; điện thoại ~670,1130)
# V5 bữa cơm giả (bà Tư ~250,790; Tùng ~710,710; tripod ~880,1230) · V6 camera live (gối ~540,615; ga phẳng chỗ cổ ~560,800)

NEWX = {303: dict(pop=[(0.62, 'LUẬT 3: MẸ NGỦ THÌ ĐỪNG LIVESTREAM', '#ffd84a')])}

def vcrop(c):
    """khung 16:9 v4.6 [cx, cy, w] trên ảnh 2048×1152 → khung dọc cùng tâm"""
    cx, cy, w = c
    return [cx, 576, 648] if w >= 2000 else [cx, cy, 560] if w >= 1300 else [cx, cy, 460] if w >= 700 else [cx, cy, 380]

SP = PUB / 'p01v45' / 'sp'
def vlay(name, pos, hgt, drift):
    """sprite v4.6 (tâm x, đáy y, cao px trong khung 1920×1080) → khung 1080×1920: dồn vào giữa, phóng 1.55"""
    w, h = struct.unpack('>II', (SP / f'{name}.png').read_bytes()[16:24])
    hh = min(hgt * 1.55, 1000 * h / w)
    wd = hh * w / h
    x = 540 + (pos[0] - 960) * 0.42; bot = 1920 - (1080 - pos[1]) * 1.6 + (40 if pos[1] >= 1070 else 0)
    l, tp = x - wd / 2, bot - hh
    return {'img': f'p01v45/sp/{name}.png', 'size': round(wd), 'frm': [round(l), round(tp), 1], 'to': [round(l + drift * 0.42), round(tp), 1]}

VERT = {
    'Cộc cộc. Ai trong nồi': [S('V1', PC(450, 1150), PX(420, 1140))],
    'Đừng mở. Tôi đây': [S('V1', PX(420, 1150), PX(420, 1120))],
    'Mâm cá kho này thuê theo giờ': [S('V5', P(), PC(420, 950))],                       # SH2 hook (301)
    'Đầu bà Tư đang bay ngoài ngõ': [S('B19', [1000, 576, 648], [1000, 560, 560], cuts=[vlay('A2_4', (960, 640), 420, 160)]),   # SH3 hook (302)
                                     S('V2', P(), PC(420, 850))],
    'Luật một: cổ là cửa': [S('S10', [680, 576, 648], [680, 480, 460]), S('V3', PC(860, 1180), PX(920, 1230)), S('V6', P(), PC(560, 800))],  # SH3 kết (303)
    'Hãng chăn ga thuê con trai': [S('V2', P(), PC(420, 850)), S('C02', [1024, 576, 648], [1000, 520, 460])],   # SH4 hook (304)
    'Bà Hạnh phòng số bốn. Cả dãy trọ': [S('V4', P(), PC(450, 980))],                                         # SH6 hook (305)
    'Có người im lặng vì đã đau': [S('C10', [1024, 576, 648], [1000, 560, 560]), S('V6', PC(560, 800), PX(560, 790))],   # SH6 kết (306)
    'Bà Tư là ma lai. Đêm nay': [S('C02', [1024, 576, 648], [1000, 520, 460]), S('V2', P(), PC(420, 850))],         # SH7 (307)
    'Hỏi thằng Tùng nhà tôi': [S('V1', P(), PC(560, 1150))],
    'Ba tháng trước, thằng Tùng': [S('V5', P(), PC(480, 900))],
    'Cả nhà ơi, hôm nay': [S('V5', PC(640, 900), PX(700, 800))],
    'Tôi cười. Cười đến lúc': [S('V5', PX(300, 850), PX(270, 820))],
    'Chỗ nào tối, ấm, tròn vừa': [S('V1', P(), PC(430, 1150))],
    'Con mèo cào nắp nồi': [S('V1', PX(820, 1180), PX(640, 1170), shake=3)],
    'Mở nhẹ thôi con': [S('V1', PX(420, 1150), PX(410, 1130))],
    'Ừ. Mẹ đây': [S('V1', PC(430, 1150), PX(410, 1130))],
    'Hai giờ. Chuông báo thức': [S('V2', P(), PC(420, 850))],
    'Mắt nó nhìn màn hình': [S('V2', PX(330, 780), PX(330, 760))],
    'Đắp chăn cho mẹ rồi nhé': [S('V2', PC(600, 1000), PC(760, 1200))],
    'Mười hai nghìn người nhìn thấy trước': [S('V6', P(), PC(560, 800))],   # zoom chậm vào ga phẳng chỗ cổ
    'Không ai gọi cửa': [S('V6', PC(560, 800), PX(560, 790))],
    'Cả dãy trọ, chỉ bà Hạnh': [S('V4', P(), PC(480, 1000))],
    'Phòng số bốn, đèn vẫn sáng': [S('V4', PC(480, 1000), PX(560, 1050))],
    'Phòng số bốn, bà Hạnh nhìn thấy': [S('V4', PX(430, 960), PX(600, 1100))],
    # ảnh 16:9 cần chỉnh tâm cắt dọc (tâm tự động lệch nhân vật)
    'Tôi bay vòng quanh cái giường': [S('C04', [650, 576, 648], [900, 600, 560])],
    'Trời bắt đầu xám': ['v46:0', S('V6', PC(560, 800), PX(560, 790))],
    'Mẹ… mẹ trong nồi à?': [S('C07', [500, 576, 648], [450, 450, 500])],
    'Đúng lúc ấy, bà Hạnh đạp cửa': [S('C08', [420, 576, 648], [430, 450, 500])],
    'Chiều hôm ấy, thằng Tùng xem lại': [S('C12', [1300, 576, 648], [1450, 600, 560])],
    'Rồi nó bấm xoá': [S('C12', [1600, 760, 460], [1690, 790, 380])],
    'Bà giật phăng cái chăn': [S('V3', P(), PC(420, 850), flash=1, shake=8)],
    'Đầu tôi về chỗ cũ': [S('V3', PC(800, 1150), PX(920, 1230))],
}

def src_of(img):
    if img.startswith('V'): return f'p01v4s/vert/{img}.png', 1152, 2048
    if (PUB / 'p01v45' / 'img' / f'{img}.png').exists(): return f'p01v45/img/{img}.png', 2048, 1152
    return f'p01/img/{img}.png', 2048, 1152

def long_items():
    """id câu LONG → mục SPEC (kèm pop/sfx/com của nhịp không lời đứng ngay trước) + shot 16:9 v4.6"""
    ids = json.load(open(B.IDS)); used, out, pend = set(), {}, []
    for k, it in enumerate(B.SPEC):
        if not it['v']:
            pend.append(it); continue
        hit = next(x for x in ids if x['voice'] == it['v'] and x['text'] == it['t'] and x['i'] not in used)
        used.add(hit['i']); it = copy.deepcopy(it)
        for p in pend:   # nhịp không lời: pop/sfx/com dồn vào đầu câu sau; live/mute giữ theo câu
            for key in ('pop', 'sfx', 'com'):
                it[key] = [(0.0 if key != 'com' else min(0.85, x[0] * 0.8), *x[1:]) for x in p.get(key, [])] + it.get(key, [])
        pend = []
        key = next((p for p in V46 if it['t'].startswith(p)), None)
        it['v46'] = V46.get(key, [])
        out[hit['i']] = it
    return out

def shots_for(it):
    auto = [dict(img=img, a=vcrop(a), b=vcrop(b), cuts=[vlay(*x) for x in lay]) for img, a, b, lay in it.get('v46', [])]
    vk = next((p for p in VERT if it['t'].startswith(p)), None)
    if vk: return [auto[int(s[4:])] if isinstance(s, str) else dict(s) for s in VERT[vk]]   # 'v46:k' = shot tự động thứ k
    return auto or [dict(img='S34', a=[1000, 400, 460], b=[1000, 380, 380], cuts=[])]

def dur(p): return B.dur(p)

def voice_file(it):
    i = it['i']
    if i < 300: return PUB / 'p01v45' / 'vo' / f'{i:03d}.wav', f'p01v45/vo/{i:03d}.wav'
    src, dst = SHD / 'tts' / f'{i}.wav', OUTP / 'vo' / f'{i}.wav'
    dst.parent.mkdir(parents=True, exist_ok=True)
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af', B.FX[it['v']] + ',aresample=48000', '-ac', '2', str(dst)], check=True)
    return dst, f'p01v4s/vo/{i}.wav'

def music(code, total):
    """nhạc chủ đề In The Bushes Creepin, chậm 0.85 như LONG, loop, fade cuối → p01v4s/<code>-music.wav"""
    dst = OUTP / f'{code.lower()}-music.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-stream_loop', '-1', '-i', str(B.LIB / f'{B.CREEP}.mp3'), '-af',
                    f'aresample=48000,atempo=0.85,loudnorm=I=-12:TP=-1.5,atrim=0:{total:.3f},afade=t=in:d=1,afade=t=out:st={total - 2:.3f}:d=2',
                    '-ar', '48000', '-ac', '2', str(dst)], check=True)
    return {'src': f'p01v4s/{dst.name}', 'len': total, 'vol': 0.06}

CUT = {'SH5': {125}}   # SH5 2:52 > 2:50 → bỏ 125 theo debate/23-p01v4-7-shorts/r1-codex.md

def build(code):
    plan = json.load(open(SHD / 'plan.json'))[code]
    plan['lines'] = [x for x in plan['lines'] if x not in CUT.get(code, set())]
    LI = long_items()
    (OUTP / 'vert').mkdir(parents=True, exist_ok=True)
    for k in range(1, 7):
        d = OUTP / 'vert' / f'V{k}.png'
        if not d.exists(): shutil.copy(VDIR / f'V{k}.png', d)
    t, shots, cuts, pops, sfx, subs, coms, voice, mutes, live = 0.3, [], [], [], [], [], [], [], [], []
    for x in plan['lines']:
        it = copy.deepcopy(LI[x]) if isinstance(x, int) else dict(v=x['v'], t=x['t'], **NEWX.get(x['i'], {}))
        it['i'] = x if isinstance(x, int) else x['i']
        if code != 'SH1' and it['t'].startswith('Đêm nay, đắp chăn cho ai'): raise SystemExit('CTA 218 chỉ ở SH1')
        p, rel = voice_file(it); d = dur(p)
        voice.append({'t': round(t, 3), 'src': rel})
        subs.append({'t': round(t, 3), 'dur': round(d, 3), 'text': it['t']})
        span = d + GAP
        sl = shots_for(it); n = len(sl)
        for k, s in enumerate(sl):
            t0, t1 = t + span * k / n, t + span * (k + 1) / n
            src, sw, shh = src_of(s['img'])
            shots.append({'img': src, 'sw': sw, 'sh': shh, 't0': round(t0, 3), 't1': round(t1, 3), 'a': s['a'], 'b': s['b'],
                          **{k2: s[k2] for k2 in ('shake', 'flash', 'blur', 'dark') if k2 in s}})
            for c in s.get('cuts', []):
                cuts.append({'img': c['img'], 'size': c['size'], 't0': round(t0, 3), 't1': round(t1, 3), 'from': c['frm'], 'to': c['to'], 'bob': False, 'wob': 0})
        for fr, text, color in it.get('pop', []):
            pops.append({'t0': round(t + d * fr, 3), 't1': round(t + span, 3), 'text': text, 'color': color})
        for y in it.get('sfx', []):
            fr, name, vol = y[:3]
            sfx.append({'t': round(t + d * fr, 3), 'src': (f'p01v45/sfx/{name}.wav' if (PUB / 'p01v45' / 'sfx' / f'{name}.wav').exists() else f'sh6/sfx/{name}.wav'),
                        'vol': vol, **({'dur': y[3]} if len(y) > 3 else {})})
        cl = it.get('com', []); cap = 99 if code == 'SH1' else MAXCOM
        for k, (fr, u, c) in enumerate(cl):   # nhóm cap cái: nhóm sau hiện thì nhóm trước tắt
            nxt = (k // cap + 1) * cap
            end = t + d * cl[nxt][0] if nxt < len(cl) else t + span
            coms.append({'t': round(t + d * fr, 3), 'u': u, 'c': c, 'end': round(end, 3)})
            sfx.append({'t': round(t + d * fr, 3), 'src': 'sh6/sfx/pop.wav', 'vol': 0.45})
        if it.get('mute'): mutes.append([round(t - 0.2, 3), round(t + span, 3)])
        if it.get('live'): live.append([round(t, 3), round(t + span, 3)])
        t += span
    total = round(t + 0.8, 3)
    if total > 170: print(f'⚠ {code} {total:.1f}s > 2:50 — cắt câu theo debate/23-p01v4-7-shorts/r1-codex.md')
    out = ROOT / 'video' / 'src' / 'data' / f'p01v4-{code.lower()}.json'
    json.dump({'w': W, 'h': H, 'duration': total, 'shots': shots, 'cuts': cuts, 'pops': pops, 'sfx': sfx, 'subs': subs, 'comments': coms,
               'voice': voice, 'mutes': mutes, 'live': live, 'music': music(code, total), 'layout': LAYOUT_SH1 if code == 'SH1' else LAYOUT},
              open(out, 'w'), ensure_ascii=False, indent=0)
    print(f'{code} → {out.relative_to(ROOT)}  {int(total // 60)}:{total % 60:04.1f}  {len(subs)} câu  {len(shots)} shot')

if __name__ == '__main__':
    for c in sys.argv[1:] or ['SH1']: build(c.upper())
