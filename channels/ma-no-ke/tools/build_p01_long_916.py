# build_p01_long_916.py — bản dọc 1080×1920 của P01-LONG (TikTok). Giữ nguyên lời, giọng, wav, thời gian của build_p01_long;
# chỉ thay shot (crop dọc, cx đặt lại theo nhân vật), cut đầu bay/Ma Nó theo tọa độ 1080×1920, và layout vùng an toàn TikTok.
#   → video/src/data/p01-long-916.json (composition P01-LONG-916)
import copy, json, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import build_p01_long as B
from build_p01_long import HEAD, MANO, sh

def V(cx, cy=576): return [cx, cy, 648]        # dọc toàn chiều cao (ảnh 2048×1152)
def VC(cx, cy): return [cx, cy, 460]           # cận
def VX(cx, cy): return [cx, cy, 340]           # rất cận
BG = dict(blur=14, dark=0.55)
def fly(frm, to): return dict(HEAD, frm=frm, to=to)
def mano(frm, to): return dict(MANO, frm=frm, to=to, bob=1)
MN_UP, MN_STAY = [-32, 1920, 0.86], [-32, 560, 0.86]

# Shot dọc cho từng mục SPEC (cùng thứ tự, cùng số shot). cx lấy theo vị trí nhân vật trên ảnh nguồn; ảnh B* rộng tối đa 1008.
VSH = [
  [sh('S28', VC(1490, 700), VX(1490, 720))],
  [sh('B03', [680, 820, 1008], [680, 760, 700], flash=1, shake=6)],
  [sh('S29', VX(1410, 430), VX(1410, 410), shake=4)],
  [sh('S01', V(920), VC(920, 420))],
  [sh('S16', V(1100), VC(1400, 500)), sh('S29', VC(560, 560), VX(560, 520))],
  [sh('S01', VC(920, 400), VX(920, 330))],
  [sh('S03', V(900), VC(900, 520))],
  [sh('S03', VC(1400, 820), VX(1420, 840))],
  [sh('S02', VC(1000, 600), VC(980, 700))],
  [sh('S04', V(1450), VC(1450, 600))],
  [sh('S04', VC(1340, 520), VX(1340, 480))],
  [sh('S07', V(1100), VC(1150, 640), shake=0)],
  [sh('S05', V(900), VC(960, 600))],
  [sh('S05', VC(960, 600), VX(960, 540))],
  [sh('S10', V(680), VC(680, 480)), sh('S06', V(1024), V(1100), blur=10, dark=0.45, cut=fly([-250, 600, 1.0], [-1750, 380, 1.0]))],
  [sh('S11', V(1100), VC(1100, 420))],
  [sh('S12', V(820), V(1150)), sh('S12', VC(1360, 720), VX(1360, 700))],
  [sh('S13', V(800), VC(800, 420))],
  [sh('S14', V(760), VC(720, 460))],
  [sh('S14', VC(1420, 420), VX(1420, 400))],
  [sh('S14', V(1024), VC(1024, 500))],
  [sh('S15', V(1000), VC(1000, 520))],
  [sh('S15', VC(1600, 780), VX(1600, 760))],
  [sh('S17', V(800), VC(800, 450))],
  [sh('S18', V(900), VC(700, 520)), sh('S18', VC(500, 520), VX(500, 520), dark=0.1)],
  [sh('S19', V(500), VC(420, 500)), sh('S19', V(1550), VC(1540, 480))],
  [sh('S20', V(1100), VC(1400, 420))],
  [sh('S21', V(600), V(1450))],
  [sh('S21', VC(1500, 440), VX(1500, 420))],
  [sh('S21', VC(600, 450), VX(600, 430)), sh('S21', V(1500), VC(1500, 440))],
  [sh('S22', V(470), VC(470, 260))],
  [sh('S22', VC(470, 260), VX(480, 240))],
  [sh('S23', V(800), VC(800, 640))],
  [sh('S10', VC(680, 520), VX(680, 520))],
  [sh('S24', VC(600, 560), VX(580, 520), shake=3), sh('S24', V(1340), VC(1320, 740))],
  [sh('S18', VC(520, 520), VX(520, 520), dark=0.15)],
  [sh('S24', VC(600, 560), VX(600, 520), shake=5), sh('S18', V(800), VC(700, 560), dark=0.2)],
  [sh('S25', VC(1690, 300), VX(1690, 280)), sh('S25', V(1500), V(700))],
  [sh('S25', V(1600), VC(1690, 260))],
  [sh('S26', V(900), VC(920, 380), shake=8)],
  [sh('S06', V(1024), V(1100), blur=10, dark=0.45, cut=fly([-1900, 150, 1.0], [-750, 650, 1.0]))],
  [sh('S27', V(1000), VC(1000, 420))],
  [sh('B03', [672, 1000, 1008], [672, 900, 860]), sh('S27', V(1000), VC(1000, 480))],
  [sh('S28', V(1020), VC(1020, 520)), sh('S28', VC(1490, 640), VX(1490, 720))],
  [sh('S28', VX(1490, 720), [1490, 720, 300])],
  [sh('B03', [680, 780, 800], [690, 740, 640], flash=1, shake=10)],
  [sh('S29', V(560), V(760))],
  [sh('S30', VC(420, 576), VX(420, 420), shake=12), sh('S30', V(900), V(1300))],
  [sh('S30', VC(1250, 760), VC(1250, 740)), sh('S30', V(1300), V(1300), blur=10, dark=0.35, cut=fly([-1900, 100, 1.0], [-590, 560, 1.0]))],
  [sh('S31', V(470), VC(470, 420)), sh('S31', V(1450), VC(1450, 760), shake=4)],
  [sh('S32', V(560), V(1000))],
  [sh('S32', VC(1500, 460), VX(1500, 440)), sh('S32', V(1480), VC(1024, 600))],
  [sh('S32', VC(800, 700), VX(800, 700))],
  [sh('S32', VX(800, 700), [800, 700, 300])],
  [sh('S33', V(1300), VC(1300, 520)), sh('S34', V(1060), VC(1060, 330))],
  [sh('S06', V(1024), V(1100), **BG, cut=mano(MN_UP, MN_STAY)), sh('B04', [672, 760, 1008], [672, 700, 760])],
  [sh('S06', V(1024), V(1100), **BG, cut=mano(MN_STAY, MN_STAY))],
]
HOOK_POP = (0.0, 'TRONG NỒI CƠM CÓ GÌ?', '#ffd84a')   # câu hỏi mở 0.0s, không đổi truyện
LAYOUT = dict(live=200, pop=300, com=500, comRight=120, subBottom=1500, subSize=74)  # phụ đề neo đáy ở 1500 (78%), nhiều dòng thì dâng lên  # vùng an toàn TikTok: trên 150, dưới 400, phải 120

def spec916():
    assert len(VSH) == len(B.SPEC), (len(VSH), len(B.SPEC))
    out = []
    for i, (it, shots) in enumerate(zip(B.SPEC, VSH)):
        assert [s['img'] for s in it['sh']] == [s['img'] for s in shots], (i, it['sh'], shots)
        it = copy.deepcopy(it); it['sh'] = shots; it.pop('i', None)
        out.append(it)
    out[0]['pop'] = [HOOK_POP] + out[0].get('pop', [])
    return out

# Bản ≤3:00 cho YouTube Shorts (`short`): bỏ các mục SPEC sau, truyện giữ nguyên mạch.
# 3 'Khoan', 7 mâm cá kho, 15–16 bay/ăn thùng rác, 23 lắp đèn, 29 'bà cẩn thận', 35 chăn hoa, 39 điếu cày, 55 'Tuần sau'
SHORT_DROP = {3, 7, 15, 16, 23, 29, 35, 39, 55}

if __name__ == '__main__':
    short = sys.argv[1:2] == ['short']
    out = B.ROOT / 'video' / 'src' / 'data' / ('p01-long-916s.json' if short else 'p01-long-916.json')
    sp = spec916()
    if short:
        n = 0
        for it in sp:   # giữ số wav theo bản long đầy đủ (lines() của B đánh số lại từ 1 → lệch giọng)
            if it['v']: n += 1; it['i'] = n
        sp = [it for k, it in enumerate(sp) if k not in SHORT_DROP]
        B.lines = lambda: [{'i': it['i'], 'voice': it['v'], 'text': it['t']} for it in B.SPEC if it['v']]
    B.SPEC, B.OUT = sp, out
    B.timeline()
    tl = json.load(open(out)); tl['w'], tl['h'], tl['layout'] = 1080, 1920, LAYOUT
    json.dump(tl, open(out, 'w'), ensure_ascii=False, indent=0)
    print('→', out.relative_to(B.ROOT), tl['duration'], 's')
