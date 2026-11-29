# build_p01v4_long.py lines|timeline — NHÁP LONG Ma Lai v4 (~7–8 phút), theo debate/19-ma-lai-long-dai/synthesis.md.
#   Dựng lại khung (không nén EP01): luật 3 câu ở phút ~1, gộp leo thang, cao trào sớm, 5:20 sáng + nắng chạm gối.
#   Tái dùng ảnh S01–S34/B02–B04 (video/public/p01/img), engine Story. Giọng: p01v4/long/tts → video/public/p01v4/vo.
import json, sys, subprocess, shutil, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
LONG = ROOT / 'p01v4' / 'long'
PUB = ROOT / 'video' / 'public'
OUT = ROOT / 'video' / 'src' / 'data' / 'p01v4-long.json'
FX = {'MN': 'atempo=0.92,asetrate=48000*0.97,aresample=48000,aecho=0.8:0.6:60:0.25', 'BT': 'atempo=0.96',
      'TUNG': 'atempo=1.04', 'HANH': 'asetrate=48000*0.97,aresample=48000'}
IW, IH = 2048, 1152

def F(cx=1024, cy=576): return [cx, cy, 2048]
def M(cx, cy): return [cx, cy, 1350]
def C(cx, cy): return [cx, cy, 880]
def sh(img, a, b=None, **o): return dict(img=img, a=a, b=b or a, **o)
HEAD = dict(img='p01/img/cut_S11.png', size=2048)
MANO = dict(img='p01/img/cut_B02.png', size=1344)
NIGHT = dict(blur=12, dark=0.5)

SPEC = [
  # ===== 0:00 COLD OPEN
  dict(v=None, dur=1.0, sh=[sh('S28', C(1600, 760), C(1600, 760))], sfx=[(0.4, 'lid', 0.9)]),
  dict(v='BT', t='Mở nhẹ thôi con. Nóng.', sh=[sh('B03', [672, 896, 1344], [680, 760, 1000], flash=1, shake=6)], gap=0.2),
  dict(v='TUNG', t='M… mẹ?!', sh=[sh('S29', C(1480, 430), C(1480, 410), shake=4)], gap=0.5),
  dict(v='MN', t='Lại mò vào xem à? Xem cái short đắp chăn rồi mà vẫn chưa hiểu ma lai là cái giống gì chứ gì.',
       sh=[sh('S06', F(), F(), **NIGHT, cut=dict(MANO, frm=[260, 1100, 0.8], to=[260, 160, 0.8], bob=1))], sfx=[(0, 'coc', 1), (0.05, 'braam', 0.4)]),
  dict(v='MN', t='Ngồi xuống. Lần này tao kể kỹ. Từ đầu.', sh=[sh('S01', M(920, 420), C(920, 330))], sfx=[(0.9, 'whoosh', 0.7)], gap=0.5),
  # ===== 0:25 BỮA CƠM GIẢ
  dict(v='BT', t='Ba tháng trước, thằng Tùng con tôi mở kênh. Tên kênh: Bữa cơm với mẹ già.', sh=[sh('S03', F(), M(900, 520))], pop=[(0.55, 'BỮA CƠM VỚI MẸ GIÀ', '#ffffff')], live=True),
  dict(v='BT', t='Mâm nào cũng cá kho, canh cua, trứng rán. Người xem khóc. Người xem donate.', sh=[sh('S03', C(1400, 820), C(1450, 860)), sh('S02', M(1000, 600), C(980, 700))], sfx=[(0.6, 'pops', 0.5)], live=True),
  dict(v='TUNG', t='Mẹ cười đi mẹ. Cười thế này này. Người ta thích nhìn mẹ cười.', sh=[sh('S02', C(980, 700), C(980, 680))], live=True),
  dict(v='BT', t='Tôi cười. Cười cho đến lúc nó tắt máy.', sh=[sh('S03', M(900, 520), C(900, 480))], gap=0.4),
  dict(v='BT', t='Tắt máy cái, nó dọn mâm vào túi nilon, mang trả quán. Còn tôi ăn cháo trắng.', sh=[sh('S04', F(), M(1450, 600)), sh('S04', C(1340, 520), C(1340, 480))], sfx=[(0, 'snap', 0.4)]),
  dict(v='BT', t='Nó không ác đâu. Nó nợ. Điện thoại rung cả ngày.', sh=[sh('S07', F(), M(1200, 640))]),
  dict(v='BT', t='Có hôm, nó lén giấu nửa quả trứng dưới đáy bát cháo. Không quay.', sh=[sh('S04', C(1340, 520), [1340, 540, 640])], mute=True, gap=0.6),
  dict(v='BT', t='Tôi không giận. Vì tôi cũng có bí mật. Tôi là ma lai.', sh=[sh('S05', M(820, 600), [810, 560, 820])], sfx=[(0.8, 'bassdown', 0.5)], gap=0.6),
  # v4.1 +beat: nghề gia truyền
  dict(v='BT', t='Mẹ tôi cũng thế. Bà ngoại tôi cũng thế. Năm mười ba tuổi, tôi tỉnh dậy giữa đêm, thấy mình lơ lửng trên mái bếp, nhìn xuống cái thân mình nằm co trên chiếu.', need='N01',
       sh=[sh('S10', F(), M(680, 480), dark=0.2), sh('S06', F(), F(1100, 576), blur=10, dark=0.45, cut=dict(HEAD, frm=[1200, 500, 0.8], to=[1000, 250, 0.8]))], sfx=[(0.4, 'wind', 0.5)]),
  dict(v='BT', t='Mẹ tôi dặn đúng một câu: con ngủ thì đừng để ai đắp kín cổ. Rồi bà quay đi nấu cơm, như dặn mang áo mưa.', sh=[sh('S13', F(), M(800, 420))]),
  dict(v='MN', t='Nhà người ta truyền nghề làm bánh. Nhà này truyền cái cổ.', sh=[sh('S06', F(), F(), **NIGHT, cut=dict(MANO, frm=[1500, 160, 0.8], to=[1500, 160, 0.8], bob=1))], sfx=[(0.95, 'coc', 1)], gap=0.5),
  # ===== 1:15 MA LAI LÀ GÌ — luật 3 câu
  dict(v='MN', t='Khoan. Để tao giải thích cho mấy đứa mới vào.', sh=[sh('S06', F(), F(), **NIGHT, cut=dict(MANO, frm=[1500, 160, 0.8], to=[1500, 160, 0.8], bob=1))], sfx=[(0, 'coc', 1)]),
  dict(v='MN', t='Ma lai, trong chuyện người xưa kể, là người sống. Ban ngày đi chợ, nấu cơm, mắng con như ai.', sh=[sh('S05', F(), M(820, 560))]),
  dict(v='MN', t='Nhưng đêm ngủ say, cái đầu tự nhấc khỏi cổ, bay đi kiếm ăn. Cái thân nằm lại trên giường, như người ngủ say.',
       sh=[sh('S10', F(), M(680, 480)), sh('S06', F(), F(1100, 576), blur=10, dark=0.45, cut=dict(HEAD, frm=[900, 200, 1.0], to=[-1500, 120, 1.0]))], sfx=[(0.3, 'wind', 0.7)]),
  dict(v='MN', t='Đừng nhầm với ma cà rồng bên Tây. Ma lai không hút máu ai. Ma lai đói thì đi ăn. Như mày nửa đêm mở tủ lạnh ấy.', sh=[sh('S12', F(), M(1000, 560))], sfx=[(0.9, 'coc', 0.8)], gap=0.4),
  # v4.1 +beat: họ hàng Đông Nam Á (nguồn: Wikipedia Krasue/Penanggalan/Manananggal)
  dict(v='MN', t='Mà đâu chỉ nước mình. Bên Thái gọi là krasue. Bên Mã Lai gọi là penanggalan. Philippines có manananggal, con này bay được cả nửa người trên.', sh=[sh('S33', M(1300, 520), C(1300, 480))],
       pop=[(0.2, '🇹🇭 KRASUE', '#ffffff'), (0.45, '🇲🇾 PENANGGALAN', '#ffffff'), (0.7, '🇵🇭 MANANANGGAL', '#ffd84a')], sfx=[(0.2, 'pop', 0.5), (0.45, 'pop', 0.5), (0.7, 'pop', 0.5)]),
  dict(v='MN', t='Cả Đông Nam Á, xóm nào cũng có một bà hay buồn ngủ. Tao gọi là hội chị em bay đêm.', sh=[sh('S20', M(1100, 560), C(1100, 480))], sfx=[(0.95, 'coc', 0.8)], gap=0.5),
  dict(v='MN', t='Năm trăm năm, tao gặp ba con ma lai. Một bà bán xôi đầu chợ. Một ông giáo làng. Một bà mẹ chồng. Bà mẹ chồng đáng sợ nhất. Nhưng không phải vì cái đầu.', sh=[sh('S33', F(), M(1300, 520))], sfx=[(0.95, 'coc', 0.8)], gap=0.5),
  dict(v='MN', t='Mỗi vùng kể ma lai một kiểu. Còn chuyện này, có ba luật. Nhớ lấy.', sh=[sh('S20', M(1100, 560), C(1100, 480))], gap=0.4),
  dict(v='MN', t='Một. Ngủ say thì đầu đi ăn đêm.', sh=[sh('S10', M(680, 520), C(680, 480))], pop=[(0.1, '1. NGỦ SAY → ĐẦU ĐI ĂN ĐÊM', '#ffffff')], sfx=[(0.1, 'pop', 0.6)], gap=0.4),
  dict(v='MN', t='Hai. Cái cổ là cửa nhà. Chăn đắp kín cổ là khóa cửa.', sh=[sh('S18', M(600, 520), C(520, 520))], pop=[(0.1, '2. CHĂN KÍN CỔ = KHÓA CỬA', '#ff5a4a')], sfx=[(0.1, 'pop', 0.6)], gap=0.4),
  dict(v='MN', t='Ba. Tia nắng đầu tiên chạm gối mà đầu chưa về, thì hết đường về.', sh=[sh('S28', F(), M(900, 500), dark=0.2)], pop=[(0.1, '3. NẮNG CHẠM GỐI → HẾT ĐƯỜNG VỀ', '#ffd84a')], sfx=[(0.1, 'pop', 0.6), (0.95, 'bassdown', 0.5)], gap=0.5),
  dict(v='MN', t='Ba luật. Thằng con bà ấy phá đúng luật thứ hai. Kể tiếp đi bà Tư.', sh=[sh('S01', M(920, 400), C(920, 330))], sfx=[(0.98, 'coc', 1)], gap=0.5),
  # ===== 2:20 LỜI DẶN + LEO THANG (gộp)
  dict(v='BT', t='Tôi đi ăn khuya thôi, không hại ai. Cá kho thừa ở thùng rác, chia đôi với con mèo mướp đang chửa.', sh=[sh('S11', F(), M(1100, 420)), sh('S12', F(), M(1000, 560))]),
  dict(v='BT', t='Tối nào tôi cũng dặn nó: mẹ ngủ thì đừng đắp chăn lên cổ mẹ.', sh=[sh('S14', M(760, 480), C(700, 460))], pop=[(0.5, 'ĐỪNG ĐẮP CHĂN LÊN CỔ MẸ', '#ff5a4a')], sfx=[(0.5, 'pop', 0.6)]),
  dict(v='BT', t='Thành phố bây giờ khó bay lắm. Dây điện chằng chịt như mạng nhện. Camera đầu ngõ, camera cửa hàng, camera nhà người ta soi cả ra đường. Tôi bay thấp, né đèn, như đi trốn nợ.', sh=[sh('S11', M(1100, 420), C(1100, 380)), sh('S06', F(), F(1100, 576), blur=10, dark=0.45, cut=dict(HEAD, frm=[1800, 300, 1.0], to=[-600, 200, 1.0]))], sfx=[(0.5, 'wind', 0.5)]),
  dict(v='TUNG', t='Mẹ lại mê tín.', sh=[sh('S14', C(1420, 420), C(1420, 400))]),
  dict(v='BT', t='Nó cười. Rồi nó quên. Rồi nó nghĩ ra trò mới: live cả lúc tôi ngủ. Tám tiếng chữa lành cùng mẹ già.', sh=[sh('S14', F(), M(1024, 520)), sh('S15', F(), M(1000, 520))], pop=[(0.75, '8 TIẾNG CHỮA LÀNH', '#ffffff')], live=True),
  dict(v='BT', t='Hai giờ bảy phút sáng, bình luận nổ.', sh=[sh('S15', C(1600, 800), C(1600, 780))], live=True,
       com=[(0.5, '@thu.ha', 'ơ cái gì vừa bay qua cửa sổ??'), (0.8, '@duc.nguyen', 'tua 0.25x đi ad'), (1.1, '@be.na', 'ai thấy giống cái đầu không')], gap=1.2),
  dict(v='BT', t='Sáng ra nó dí điện thoại vào mặt tôi. Tôi bảo: chắc con bướm.', sh=[sh('S16', F(), M(1500, 500))]),
  dict(v='TUNG', t='Bướm gì mà lên xu hướng hả mẹ!', sh=[sh('S16', M(1500, 500), C(1500, 460))], gap=0.4),
  # v4.1 +beat: thám tử bột mì
  dict(v='BT', t='Nó không tin con bướm. Tối đó nó rắc bột mì quanh giường, như trong phim. Bảo: có cái gì bò ra là in dấu.', need='N02', sh=[sh('S14', F(), M(1024, 600)), sh('S18', F(), M(700, 600))], live=True),
  dict(v='BT', t='Sáng ra, bột in đầy dấu chân. Chân mèo. Con mướp đi tìm tôi cả đêm, vì không ai mang cá kho ra ngõ.', need='N02', sh=[sh('S12', M(1300, 640), C(1350, 700))], gap=0.4),
  dict(v='TUNG', t='Mẹ! Mẹ cho mèo vào nhà à?', sh=[sh('S16', C(1500, 460), C(1500, 440))]),
  dict(v='MN', t='Đầu bay thì làm gì có chân. Thằng bé làm thám tử bằng bột mì. Tao ngồi nóc tủ cười rụng cả răng. Răng giả.', sh=[sh('S06', F(), F(), **NIGHT, cut=dict(MANO, frm=[260, 160, 0.8], to=[260, 160, 0.8], bob=1))],
       pop=[(0.3, 'DẤU ĐẦU: 0 · DẤU MÈO: 37', '#ffd84a')], sfx=[(0.3, 'pop', 0.6), (0.97, 'coc', 1)], gap=0.5),
  dict(v='BT', t='Mấy đêm sau, camera quay được bốn giây. Cái chăn hoa phồng từ chân lên ngực. Đến chỗ cổ, phẳng lì.', sh=[sh('S18', F(), M(700, 520)), sh('S18', C(500, 520), C(480, 500), dark=0.1)], live=True, mute=True, gap=1.0),
  dict(v='BT', t='Từ hôm ấy, nhãn hàng gọi đến. Một hãng chăn ga xin tài trợ đúng cái chăn hoa. Một ông thầy phong thủy nhảy vào bán vòng chống ma lai, giảm giá năm mươi phần trăm.', sh=[sh('S19', M(1550, 576), C(1540, 480))], pop=[(0.35, 'TÀI TRỢ: CHĂN GA', '#ffffff'), (0.8, 'VÒNG CHỐNG MA LAI −50%', '#ffd84a')], sfx=[(0.35, 'pop', 0.6), (0.8, 'pop', 0.6)]),
  dict(v='BT', t='Thằng Tùng trả được ba tháng lãi. Lần đầu tiên sau một năm, điện thoại nó im được một buổi chiều.', sh=[sh('S07', M(1200, 640), C(1200, 600))], gap=0.5),
  dict(v='MN', t='Hai triệu view. Người bảo kỹ xảo, người bảo ma lai. Người sợ ma. Ma sợ, thuật toán.', sh=[sh('S19', M(500, 576), C(420, 500)), sh('S20', M(1100, 560), C(1400, 420))], pop=[(0.1, '2.000.000 VIEW', '#ffd84a')], sfx=[(0.98, 'coc', 1)], gap=0.6),
  # ===== 3:40 BÀ HẠNH
  dict(v='BT', t='Cả dãy trọ chỉ bà Hạnh phòng số bốn là không bình luận. Bà sang, ngồi, nhìn tôi rất lâu.', sh=[sh('S21', F(), M(1024, 540))]),
  dict(v='HANH', t='Hồi tôi còn con gái, ở quê, có bà dì cũng ngủ say như bà. Sáng nào cũng xoay cổ kêu mỏi.', sh=[sh('S21', C(1400, 460), C(1400, 450))]),
  dict(v='HANH', t='Bà Tư này. Lỡ đứa nào đắp kín cổ rồi, thì phải kéo ra trước khi nắng chạm gối. Chậm một nhịp là hết cứu. Bà cẩn thận.', sh=[sh('S21', C(1400, 460), C(1400, 440))]),
  dict(v='BT', t='Tôi hỏi bà ấy: thế bà dì của bà, về sau ra sao? Bà Hạnh không trả lời. Bà chỉ vuốt lại cái chăn cho tôi, kéo xuống, để hở cổ.', sh=[sh('S21', F(), M(800, 560))], mute=True, gap=0.6),
  dict(v='BT', t='Bà ấy không nói, con bà cẩn thận. Bà ấy nói, bà cẩn thận. Hóa ra có người biết mình là ma, mà vẫn lo cho mình.', sh=[sh('S21', C(400, 430), C(400, 410)), sh('S21', F(), F())], gap=0.6),
  # ===== 4:20 ĐÊM QUYẾT ĐỊNH — cao trào
  dict(v='BT', need='N03', t='Đêm đó nó kê điện thoại sát đầu giường. Góc hẹp, chỉ thấy cái gối với cái chăn. Tiêu đề:', sh=[sh('S15', F(), M(700, 560))], live=True),
  dict(v=None, dur=1.6, sh=[sh('S15', M(700, 560), C(700, 540))], pop=[(0.05, 'ĐÊM NAY TÔI SẼ BIẾT SỰ THẬT VỀ MẸ', '#ff5a4a')], sfx=[(0.05, 'pop', 0.7)], live=True),
  dict(v='BT', t='Hai giờ mười lăm, nó ngủ gục trên bàn. Chín nghìn người thức thay nó. Còn tôi thì đói.', sh=[sh('S23', F(), M(800, 640))], live=True),
  dict(v='BT', t='Đầu tôi nhẹ dần. Qua song cửa.', sh=[sh('S10', C(680, 520), [680, 520, 640]), sh('S06', F(), F(1100, 576), blur=10, dark=0.45, cut=dict(HEAD, frm=[900, 200, 1.0], to=[-1500, 120, 1.0]))], sfx=[(0.2, 'wind', 0.6)], mute=True, gap=0.6),
  dict(v='BT', t='Điện thoại rung. Nó tỉnh. Nó nhìn sang giường.', sh=[sh('S24', M(500, 560), C(440, 540), shake=3), sh('S24', M(1460, 700), M(1460, 700))]),
  dict(v='BT', t='Cái chăn hoa. Phẳng ở chỗ cổ.', sh=[sh('S18', C(520, 520), [520, 520, 620], dark=0.15)], mute=True, gap=1.6),
  dict(v='TUNG', t='Mẹ…?', sh=[sh('S24', C(440, 540), C(440, 520), shake=3)], mute=True, gap=1.0),
  dict(v='BT', t='Không ai trả lời. Nó không dám lật chăn. Nó nghĩ mẹ nó có chuyện rồi. Tay run, nó kéo chăn trùm kín. Kín cổ. Kín hết.', sh=[sh('S24', C(440, 540), C(440, 520), shake=5), sh('S18', F(), M(800, 560), dark=0.2)], mute=True, sfx=[(0.75, 'bassdown', 0.6)]),
  dict(v='BT', t='Ngoài cửa sổ, tôi gọi khản cổ. Cửa kính đóng, xe rác chạy qua. Mà nó thì đang khóc.', sh=[sh('S25', C(1690, 300), C(1690, 280))], mute=True),
  dict(v='BT', t='Tôi thấy màn hình điện thoại nó sáng. Bình luận chạy. Có đứa gõ: đắp chăn cho mẹ đi, tội bà. Nó làm theo.', sh=[sh('S25', M(1500, 400), C(1600, 340))], mute=True,
       com=[(0.5, '@thao.ly', 'đắp chăn cho mẹ đi, tội bà 🥺'), (0.75, '@minh.k', 'kéo lên tận đầu đi cho ấm')]),
  dict(v='BT', t='Con tôi vừa đắp chăn cho mẹ, lần đầu tiên trong ba tháng. Và cửa nhà tôi, khóa rồi.', sh=[sh('S25', F(), M(900, 520)), sh('S25', M(1600, 360), C(1690, 260))], mute=True, gap=1.2),
  dict(v='MN', t='Tao suýt đánh rơi điếu cày. Còn chưa đầy ba tiếng là trời sáng. Nắng chạm gối mà cửa chưa mở, thì hết. Bà ấy trốn đâu?', sh=[sh('S26', M(900, 480), C(820, 360), shake=8)], sfx=[(0, 'bassdown', 0.5)], gap=0.5),
  # ===== 5:40 NỒI CƠM
  dict(v='BT', t='Tủ quần áo có khe sáng. Gầm giường thì nó nằm cạnh. Tôi bay sát sàn, vào góc bếp. Ngoài góc máy.', sh=[sh('S06', F(), F(1100, 576), blur=10, dark=0.45, cut=dict(HEAD, frm=[-1700, 600, 1.0], to=[200, 450, 1.0]))], sfx=[(0, 'whoosh', 0.6)]),
  dict(v='BT', t='Chỗ nào tối, ấm, tròn vừa một cái đầu? Cái nồi cơm điện. Quà nó mua cho tôi hồi mới lên phố.', sh=[sh('S27', M(950, 520), C(950, 420))], sfx=[(0.95, 'lid', 0.7)], gap=0.5),
  dict(v='BT', t='Trong nồi tối. Ấm. Nhưng nắng không chờ ai.', sh=[sh('B03', [672, 1000, 1344], [672, 900, 1150])], gap=0.8),
  dict(v='BT', t='Bà ngoại tôi bảo: ma lai sợ nắng, sợ chó mực, sợ cái chăn. Nhưng sợ nhất là người nhà thương mình nhầm cách. Hồi đó tôi không hiểu. Trong nồi cơm, tôi hiểu.', sh=[sh('S13', F(), M(800, 420)), sh('B03', [672, 1000, 1344], [672, 940, 1200], dark=0.2)], gap=0.8),
  dict(v='MN', t='Ba giờ. Bà ấy đếm tiếng xe rác.', sh=[sh('S27', F(), M(950, 500), dark=0.3)], pop=[(0.05, '3:00', '#ffd84a')], gap=0.6),
  # v4.1 +beat: ký ức cái chăn hở cổ
  dict(v='BT', t='Trong nồi tối, tôi nhớ hồi nó năm tuổi. Sợ ma. Đêm nào cũng chui sang giường mẹ, bắt mẹ đắp chăn cho.', need='N04', sh=[sh('S10', F(), M(700, 520), dark=0.25)]),
  dict(v='BT', t='Tôi đắp kín người nó, chừa cái cổ. Thói quen nhà ma lai. Nó ngủ ngon lắm. Giờ nó đắp lại cho mẹ. Kín hết.', need='N04', sh=[sh('S10', M(700, 520), C(680, 480), dark=0.25), sh('B03', [672, 940, 1200], [672, 900, 1100], dark=0.25)], gap=0.8),
  dict(v='BT', t='Thằng Tùng vẫn ngồi bên giường. Nó nói với điện thoại: mọi người đừng ngủ nhé. Mẹ em có chuyện rồi.', sh=[sh('S24', F(), M(800, 560))], live=True,
       com=[(0.6, '@an.tran', 'gọi cấp cứu đi bạn ơi'), (0.85, '@kenh14fan', 'drama thật hay diễn vậy')]),
  dict(v='MN', t='Bốn giờ. Chín nghìn lên mười một nghìn. Không ai gọi cấp cứu. Ai cũng chờ xem.', sh=[sh('S19', M(500, 576), C(500, 520))], pop=[(0.05, '4:00', '#ffd84a')], gap=0.6),
  dict(v='BT', t='Năm giờ. Trong nồi, tôi nghe con mèo mướp kêu ngoài ngõ. Nó đợi phần cá kho. Hôm nay không có ai mang ra.', sh=[sh('B03', [672, 900, 1150], [672, 860, 1000], dark=0.2)], pop=[(0.05, '5:00', '#ffd84a')], gap=0.8),
  # ===== 6:15 5:20 SÁNG — cú lật
  dict(v=None, dur=1.2, sh=[sh('S28', F(), M(1100, 520), dark=0.25)], pop=[(0.05, '5:20 SÁNG', '#ffd84a')]),
  dict(v='BT', t='Năm giờ hai mươi. Gà gáy. Trời xám. Live vẫn chạy, mười hai nghìn người xem cái chăn.', sh=[sh('S28', M(1100, 520), M(1500, 640), dark=0.2)], live=True),
  dict(v='BT', t='Nắp nồi rung. Cạch, cạch. Nó lết vào bếp. Mở.', sh=[sh('S28', M(1500, 640), C(1600, 760))], sfx=[(0.2, 'lid', 0.6), (0.4, 'lid', 0.6), (0.95, 'lid', 1)], live=True),
  dict(v='BT', t='Mở nhẹ thôi con. Nóng.', sh=[sh('B03', [680, 760, 1000], [690, 720, 900], flash=1, shake=10)], mute=True, gap=0.3),
  dict(v='TUNG', t='M… mẹ?', sh=[sh('S29', C(1480, 430), C(1480, 410), shake=4)], mute=True),
  dict(v='BT', t='Ừ. Mẹ đây. Ra kéo cái chăn ra. Nhanh.', sh=[sh('B03', [690, 720, 900], [690, 700, 850])], mute=True),
  dict(v=None, dur=3.0, sh=[sh('S29', F(), M(1200, 480))], live=True,
       com=[(0.1, '@hoa.nguyen92', 'tiếng ai vậy, lồng tiếng AI à??'), (0.3, '@tuan_bds', 'xin tên app giả giọng!!!'), (0.5, '@meow.meow', 'quay cái chăn hoài vậy ad'), (0.7, '@linh.tv', 'kịch bản đỉnh thật sự')]),
  dict(v='BT', t='Nó nhìn cái nồi. Nhìn cái giường. Rồi nhìn cái điện thoại. Mười hai nghìn người đang chờ nó.', sh=[sh('S28', C(1600, 760), C(1500, 700)), sh('S29', M(1200, 480), C(1200, 440))]),
  dict(v='MN', t='Đấy. Người sống kẹt giữa mẹ với thuật toán. Còn ba phút là nắng.', sh=[sh('S26', M(900, 480), C(820, 360), shake=4)], pop=[(0.6, 'CÒN 3 PHÚT', '#ff5a4a')], sfx=[(0.6, 'pop', 0.7)]),
  dict(v='BT', t='Nó đứng chôn chân. Đúng lúc ấy, bà Hạnh đạp cửa xông vào.', sh=[sh('S30', F(), M(1300, 640))], sfx=[(0.6, 'snap', 0.8)]),
  dict(v='HANH', t='Tùng! Trùm kín thế, ngạt thở mẹ mày à!', sh=[sh('S30', M(560, 576), C(520, 420), shake=12)]),
  dict(v='MN', t='Bà Hạnh nói dối. Trước mười hai nghìn cái mồm.', sh=[sh('S06', F(), F(), **NIGHT, cut=dict(MANO, frm=[260, 160, 0.8], to=[260, 160, 0.8], bob=1))], sfx=[(0.95, 'coc', 1)]),
  dict(v='BT', t='Bà giật phăng cái chăn. Cửa mở. Vút một cái.',
       sh=[sh('S30', C(1250, 760), C(1250, 760)), sh('S30', F(), F(), blur=10, dark=0.35, cut=dict(HEAD, frm=[-1700, 100, 1.0], to=[-300, 450, 1.0]))],
       sfx=[(0.6, 'whoosh', 0.9), (0.99, 'snap', 0.8)]),
  dict(v='BT', t='Đầu tôi về chỗ cũ. Một giây sau, vệt nắng đầu tiên rơi xuống gối.', sh=[sh('S31', M(500, 576), C(440, 420)), sh('S31', F(), M(800, 500))], sfx=[(0.5, 'bassdown', 0.6)]),
  dict(v='BT', t='Tôi ngồi dậy. Xoay cổ. Hơi mỏi. Thằng Tùng ngồi phịch xuống sàn. Mười hai nghìn người, thả tim.', sh=[sh('S31', M(1480, 700), C(1480, 760), shake=4)], sfx=[(0.8, 'cheer', 0.4, 2.6)], gap=0.8),
  dict(v='MN', t='Sáng hôm sau, cả trăm kênh làm theo. Nhét đầu vào nồi cơm, quay cho triệu view. Đứa thì kẹt đầu. Đứa thì bỏng tai. Không đứa nào nói được câu: mở nhẹ thôi con.', sh=[sh('S19', F(), M(1000, 560))], pop=[(0.15, '#THỬTHÁCHNỒICƠM', '#ffd84a')], sfx=[(0.15, 'pop', 0.6), (0.98, 'coc', 1)], gap=0.6),
  # ===== 7:15 KẾT
  dict(v='BT', t='Tối hôm đó, nó tắt live. Nó hỏi: mẹ có đau không. Tôi bảo: không. Nhưng mẹ đói.', sh=[sh('S32', F(), M(1000, 540))]),
  dict(v='BT', t='Cá kho, canh cua, rau muống. Không điện thoại. Hai mẹ con ăn thật.', sh=[sh('S32', C(1500, 460), C(1500, 440)), sh('S32', F(), M(1024, 600))]),
  dict(v='BT', t='Ăn xong, tôi đưa nó một tờ giấy. Bà Hạnh viết hộ.', sh=[sh('S32', C(800, 700), [800, 700, 700])], gap=0.3),
  dict(v=None, dur=2.4, sh=[sh('S32', [800, 700, 700], [800, 700, 640])], pop=[(0.0, '50% DOANH THU. CÁI ĐẦU NÀY CỦA MẸ.', '#ffffff')], sfx=[(0, 'pop', 0.7)]),
  dict(v='TUNG', t='Mẹ lấy năm mươi phần trăm thật à?', sh=[sh('S32', C(1500, 460), C(1500, 440))]),
  dict(v='BT', t='Con quay mẹ. Mẹ bay. Mẹ chui nồi cơm. Mẹ suýt hết đường về vì cái chăn của con. Chia đôi. Công bằng.', sh=[sh('S32', F(), M(1000, 540))]),
  dict(v='BT', t='Hãng chăn ga rút tài trợ. Họ bảo cái chăn hoa giờ gắn với tai nạn. Thằng Tùng gập cái chăn lại, cất vào tủ. Từ đó tôi đắp chăn mỏng, hở cổ. Nó tự tay đắp.', sh=[sh('S31', F(), M(800, 500))]),
  # v4.1 +beat: bà Hạnh nói thật
  dict(v='BT', t='Đêm ấy, bà Hạnh sang trả cái bát. Tôi rót nước, hỏi lại câu cũ: bà dì của bà, về sau ra sao?', sh=[sh('S21', F(), M(1024, 540), dark=0.2)]),
  dict(v='HANH', t='Không có bà dì nào cả, bà Tư ạ. Là mẹ tôi.', sh=[sh('S21', C(1400, 460), C(1400, 440), dark=0.2)], mute=True, gap=1.0),
  dict(v='HANH', t='Năm tôi chín tuổi. Mẹ ngủ say, tôi sợ mẹ lạnh. Tôi đắp kín. Sáng hôm ấy, nắng lên trước.', need='N05', sh=[sh('S13', F(), M(800, 420), dark=0.3)], mute=True, gap=1.2),
  dict(v='BT', t='Bà nói nhẹ như nói giá rau. Rồi bà đứng dậy, kéo chăn tôi xuống thêm một chút.', sh=[sh('S21', M(800, 560), C(800, 520), dark=0.2)], gap=0.6),
  dict(v='MN', t='Năm mươi năm bà ấy giữ một câu nói dối, để sáng nay nói thêm một câu nữa. Người sống nói dối nhiều. Có lần là để cứu ma.', sh=[sh('S26', M(900, 480), C(860, 420))], sfx=[(0.97, 'coc', 1)], gap=0.6),
  dict(v='MN', t='Đấy. Ma lai năm mươi năm chưa dọa được ai. Lên mạng ba tháng, có hợp đồng chia tiền. Tao ngồi nóc tủ năm trăm năm, chưa ai trả đồng nào.', sh=[sh('S33', F(), M(1300, 520)), sh('S34', M(880, 420), C(880, 330))]),
  dict(v='MN', t='Tắt đèn đi. Và nhớ nhé: đêm nay đắp chăn cho ai trong nhà, nhìn kỹ cái cổ trước đã.', sh=[sh('S06', F(), F(), blur=14, dark=0.55, cut=dict(MANO, frm=[260, 160, 0.8], to=[260, 160, 0.8], bob=1))],
       pop=[(0.6, 'ĐĂNG KÝ @MaNoKeChuyen', '#ffffff')], sfx=[(0.98, 'coc', 1)], gap=1.2),
]

IDS = LONG / 'ids.json'  # số wav cố định theo (giọng, câu): thêm/bớt beat không dời số TTS cũ; câu mới lấy số từ 101

def lines():
    ids = json.load(open(IDS)) if IDS.exists() else []
    used, out, nxt = set(), [], max([x['i'] for x in ids] + [100]) + 1
    for it in SPEC:
        if not it['v']: continue
        hit = next((x for x in ids if x['voice'] == it['v'] and x['text'] == it['t'] and x['i'] not in used), None)
        if hit: i = hit['i']
        else: i = nxt; nxt += 1; ids.append({'i': i, 'voice': it['v'], 'text': it['t']})
        used.add(i); it['i'] = i; out.append({'i': i, 'voice': it['v'], 'text': it['t']})
    json.dump(ids, open(IDS, 'w'), ensure_ascii=False, indent=0)
    return out

def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]))

LIB = ROOT.parent.parent / 'shared' / 'library' / 'music' / 'flow-music-manoke'
# Nhạc theo đoạn: (câu mở đoạn, bài). Bài Flow Music dùng chung cả kênh (ythub asset 2031–2034).
MUSIC_SEC = [(None, 'ke-chuyen'), ('Tôi đi ăn khuya thôi', 'trao-phung'), ('Cả dãy trọ chỉ bà Hạnh', 'ke-chuyen'),
             ('Đêm đó nó kê điện thoại', 'cang'), ('Tôi ngồi dậy. Xoay cổ', 'trao-phung'), ('Tối hôm đó, nó tắt live', 'ket')]

def music_bed(subs, total):
    """Ghép 1 file nhạc nền theo đoạn (loop nếu đoạn dài hơn bài, fade 1.5 s hai đầu, chồng 1.5 s) → p01v4/music-bed.wav."""
    if not LIB.exists(): return {'src': 'p01/music.wav', 'len': 121.0, 'vol': 0.13}
    starts = [0.0] + [next(x['t'] for x in subs if x['text'].startswith(k)) for k, _ in MUSIC_SEC[1:]]
    ends = starts[1:] + [total]
    args, flt = [], []
    for k, ((_, name), a, b) in enumerate(zip(MUSIC_SEC, starts, ends)):
        a0 = max(0, a - 0.75); d = b + 0.75 - a0
        args += ['-stream_loop', '-1', '-i', str(LIB / f'mnk-{name}.wav')]
        flt.append(f"[{k}:a]atrim=0:{d:.3f},asetpts=N/SR/TB,afade=t=in:d=1.5,afade=t=out:st={d - 1.5:.3f}:d=1.5,adelay={int(a0 * 1000)}|{int(a0 * 1000)}[m{k}]")
    flt.append(''.join(f'[m{k}]' for k in range(len(MUSIC_SEC))) + f'amix=inputs={len(MUSIC_SEC)}:normalize=0,atrim=0:{total:.3f}[out]')
    dst = PUB / 'p01v4' / 'music-bed.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *args, '-filter_complex', ';'.join(flt), '-map', '[out]', '-ar', '48000', '-ac', '2', str(dst)], check=True)
    print('music bed', [(n, round(a)) for (_, n), a in zip(MUSIC_SEC, starts)])
    return {'src': 'p01v4/music-bed.wav', 'len': total, 'vol': 0.16}

def timeline():
    L = lines(); (PUB / 'p01v4' / 'vo').mkdir(parents=True, exist_ok=True); (PUB / 'p01' / 'img').mkdir(parents=True, exist_ok=True)
    for l in L:
        src = LONG / 'tts' / f"{l['i']:03d}.wav"; dst = PUB / 'p01v4' / 'vo' / src.name
        if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af', FX[l['voice']] + ',aresample=48000', '-ac', '2', str(dst)], check=True)
    NEW = ROOT / 'p01v4' / 'img'  # ảnh Muse v4 (N0x mới + S0x vẽ lại): có file thì thay; N0x thay shot đầu của câu có need=
    for it in SPEC:
        n = it.get('need')
        if n and (NEW / f'{n}.png').exists(): it['sh'][0] = dict(it['sh'][0], img=n, a=F(), b=M(1024, 560), dark=it['sh'][0].get('dark', 0))
    imgs = {s['img'] for it in SPEC for s in it['sh']}
    (PUB / 'p01v4' / 'img').mkdir(parents=True, exist_ok=True)
    for im in [x for x in imgs if (NEW / f'{x}.png').exists()]:
        shutil.copy(NEW / f'{im}.png', PUB / 'p01v4' / 'img' / f'{im}.png')
    for im in imgs:
        if (NEW / f'{im}.png').exists(): continue
        src = ROOT / ('assets/muse-v2' if im.startswith('B') else 'ep01/scenes') / f'{im}.png'
        dst = PUB / 'p01' / 'img' / f'{im}.png'
        if not dst.exists(): shutil.copy(src, dst)
    for c in ['cut_S11.png', 'cut_B02.png']:
        dst = PUB / 'p01' / 'img' / c
        if not dst.exists(): shutil.copy(PUB / 'sh6' / 'img' / c, dst)
    t, shots, cuts, pops, sfx, subs, coms, voice, mutes, live = 0.3, [], [], [], [], [], [], [], [], []
    for it in SPEC:
        if it['v']:
            d = dur(PUB / 'p01v4' / 'vo' / f"{it['i']:03d}.wav")
            voice.append({'t': round(t, 3), 'src': f"p01v4/vo/{it['i']:03d}.wav"})
            subs.append({'t': round(t, 3), 'dur': round(d, 3), 'text': it['t']})
        else:
            d = it['dur']
        span = d + it.get('gap', 0.7)
        n = len(it['sh'])
        for k, s in enumerate(it['sh']):
            t0, t1 = t + span * k / n, t + span * (k + 1) / n
            w, h = (IW, IH) if not s['img'].startswith('B') else (1344, 1792)
            src = f"p01v4/img/{s['img']}.png" if (NEW / f"{s['img']}.png").exists() else f"p01/img/{s['img']}.png"
            shots.append({'img': src, 'sw': w, 'sh': h, 't0': round(t0, 3), 't1': round(t1, 3), 'a': s['a'], 'b': s['b'],
                          **{k2: s[k2] for k2 in ('shake', 'flash', 'blur', 'dark') if k2 in s}})
            if 'cut' in s:
                c = s['cut']; cuts.append({'img': c['img'], 'size': c['size'], 't0': round(t0, 3), 't1': round(t1, 3), 'from': c['frm'], 'to': c['to'], 'bob': bool(c.get('bob'))})
        for fr, text, color in it.get('pop', []):
            pops.append({'t0': round(t + d * fr, 3), 't1': round(t + span, 3), 'text': text, 'color': color})
        for x in it.get('sfx', []):
            fr, name, vol = x[:3]
            sfx.append({'t': round(t + d * fr, 3), 'src': f'sh6/sfx/{name}.wav', 'vol': vol, **({'dur': x[3]} if len(x) > 3 else {})})
        for fr, u, c in it.get('com', []):
            coms.append({'t': round(t + d * fr, 3), 'u': u, 'c': c, 'end': round(t + span, 3)})
            sfx.append({'t': round(t + d * fr, 3), 'src': 'sh6/sfx/pop.wav', 'vol': 0.45})
        if it.get('mute'): mutes.append([round(t - 0.2, 3), round(t + span, 3)])
        if it.get('live'): live.append([round(t, 3), round(t + span, 3)])
        t += span
    total = round(t + 0.8, 3)
    music = music_bed(subs, total)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    json.dump({'w': 1920, 'h': 1080, 'duration': total, 'shots': shots, 'cuts': cuts, 'pops': pops, 'sfx': sfx, 'subs': subs,
               'comments': coms, 'voice': voice, 'mutes': mutes, 'live': live, 'music': music},
              open(OUT, 'w'), ensure_ascii=False, indent=0)
    print('timeline', total, 's,', len(shots), 'shots', len(L), 'câu')

if __name__ == '__main__':
    if sys.argv[1] == 'lines':
        LONG.mkdir(parents=True, exist_ok=True); json.dump(lines(), open(LONG / 'lines.json', 'w'), ensure_ascii=False, indent=0); print(len(lines()), 'câu')
    else:
        timeline()
