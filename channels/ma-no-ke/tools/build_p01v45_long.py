# build_p01v45_long.py lines|timeline — LONG Ma Lai v4.5 (~9 phút), theo debate/20-ma-lai-v45 (brief + phản biện codex/agy).
#   Cốt truyện mới: hai dòng thời gian (05:00→05:27 trong bếp, đầu trong nồi cơm + Ma Nó) xen quá khứ; hợp đồng "Điều 4" là nguyên nhân trùm cổ.
#   Engine Story (không hiệu ứng). Ảnh: chỉ ảnh gốc S01–S34/B03 (animatic) cho tới khi có lô ảnh v4.5. Giọng: p01v45/long/tts → video/public/p01v45/vo.
import json, sys, subprocess, shutil, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
LONG = ROOT / 'p01v45' / 'long'
PUB = ROOT / 'video' / 'public'
OUT = ROOT / 'video' / 'src' / 'data' / 'p01v45-long.json'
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
  # ===== 0:00 HOOK — HIỆN TẠI 05:00, bếp: đầu trong nồi cơm, Ma Nó trên nóc tủ
  dict(v=None, dur=1.2, sh=[sh('S27', C(950, 420), C(950, 420), dark=0.55)], sfx=[(0.3, 'lid', 0.8)]),
  dict(v='MN', t='Cộc cộc. Ai trong nồi đấy?', sh=[sh('S34', C(1000, 400), C(1000, 380))], sfx=[(0, 'coc', 1)]),
  dict(v='BT', t='Đừng mở. Tôi đây. Bà Tư phòng số hai.', sh=[sh('S27', M(950, 520), C(950, 420), dark=0.2)]),
  dict(v='MN', t='Đầu bà làm gì trong nồi cơm?', sh=[sh('S26', M(900, 480), C(860, 420))]),
  dict(v='BT', t='Hỏi thằng Tùng nhà tôi. Với mười hai nghìn người đang xem nó.', sh=[sh('B03', [672, 1000, 1344], [672, 900, 1150], dark=0.2)],
       pop=[(0.2, '05:00 · 05:27 NẮNG CHẠM GỐI', '#ffd84a')], gap=0.9),
  dict(v='MN', t='Mày lại mò vào kênh xem kể chuyện ma à. Hai mươi bảy phút nữa là nắng. Đầu bà ấy chưa về được cổ thì hết. Ngồi xuống, tao kể nhanh.',
       sh=[sh('S01', M(920, 420), C(920, 330))], sfx=[(0.05, 'braam', 0.35)]),
  dict(v='MN', t='Tao là Ma Nó. Năm trăm năm ngồi nóc tủ nhà người ta. Chuyện gì cũng biết. Nhưng chưa cứu được ai.', sh=[sh('S34', F(), M(1000, 420))], gap=0.6),
  # ===== 0:40 BỮA CƠM GIẢ — quá khứ, diễn
  dict(v='BT', t='Ba tháng trước, thằng Tùng mở kênh. Bữa cơm với mẹ già.', sh=[sh('S03', F(), M(900, 520))], pop=[(0.5, 'BỮA CƠM VỚI MẸ GIÀ', '#ffffff')], live=True),
  dict(v='TUNG', t='Cả nhà ơi, hôm nay mẹ em nấu cá kho, canh cua, trứng rán. Mẹ cười đi mẹ.', sh=[sh('S02', M(1000, 600), C(980, 700))], live=True,
       com=[(0.4, 'lan.nguyen', 'thương bà quá 😭'), (0.8, 'hoang99', 'donate 50k cho bà ăn ngon')]),
  dict(v='TUNG', t='Cảm ơn anh Hoàng năm mươi nghìn. Mẹ em cảm ơn anh nhé.', sh=[sh('S02', C(980, 700), C(980, 680))], live=True),  # v4.5 +nhịp
  dict(v='BT', t='Năm mươi nghìn ấy vào app vay nợ trước, rồi mới đến bát cơm của tôi.', sh=[sh('S03', C(1400, 820), C(1400, 800))], gap=0.5),
  dict(v='TUNG', t='Không phải thế. Cười hiền hơn. Người ta thích nhìn mẹ cười.', sh=[sh('S03', C(1400, 820), C(1450, 860))], live=True),
  dict(v='BT', t='Tôi cười. Cười đến lúc nó tắt máy.', sh=[sh('S03', M(900, 520), C(900, 480))], gap=0.4),
  dict(v='BT', t='Tắt máy cái, mâm cá kho vào túi nilon, mang trả quán đầu ngõ. Tôi ăn cháo trắng.', sh=[sh('S04', F(), M(1450, 600)), sh('S04', C(1340, 520), C(1340, 480))], sfx=[(0, 'snap', 0.4)]),
  dict(v='MN', t='Cá kho thuê theo giờ. Năm trăm năm làm ma tao chưa nghĩ ra nghề này.', sh=[sh('S16', M(1500, 500), C(1500, 460))]),
  dict(v='BT', t='Có hôm nó giấu nửa quả trứng dưới đáy bát cháo cho tôi. Không quay.', sh=[sh('S04', C(1340, 520), [1340, 540, 640])], mute=True, gap=0.7),
  dict(v='BT', t='Điện thoại nó rung cả ngày. Không phải người xem. Là app vay tiền.', sh=[sh('S07', F(), M(1200, 640))], sfx=[(0.1, 'buzz', 0.5)]),
  # hiện tại
  dict(v='MN', t='Thằng này ác thật.', sh=[sh('S34', C(1000, 400), C(1000, 380))], pop=[(0.1, '05:04 · 23 PHÚT NỮA NẮNG CHẠM GỐI', '#ffd84a')]),
  dict(v='BT', t='Nó không ác đâu, nó nợ.', sh=[sh('S27', M(950, 520), C(950, 440))]),
  dict(v='MN', t='Ai chả nợ. Tao nợ ông ma đầu ngõ ba điếu thuốc lào, ba trăm năm, lãi mẹ đẻ lãi con thành cả vườn thuốc rồi. Tao hiểu thằng Tùng.',
       sh=[sh('S01', M(920, 400), C(920, 330))], gap=0.6),
  # ===== 1:50 MA LAI — hiện tại, ngắn
  dict(v='BT', t='Còn tôi cũng có bí mật. Tôi là ma lai.', sh=[sh('S05', M(820, 600), [810, 560, 820])], sfx=[(0.6, 'bassdown', 0.5)], gap=0.6),
  dict(v='MN', t='Ma lai là gì á? Để tao lấy vốn ma năm trăm năm của tao ra mà giải thích cho mà nghe này. Ma lai ban ngày là người. Đi chợ, nấu cơm, mắng con như ai.', sh=[sh('S10', F(), M(680, 480))]),
  dict(v='MN', t='Đêm ngủ say, cái đầu tự nhấc khỏi cổ, bay đi kiếm ăn. Cái thân nằm lại trên giường.', sh=[sh('S11', F(), M(1100, 420))], sfx=[(0.3, 'wind', 0.5)]),
  dict(v='BT', t='Tôi chỉ đi ăn cá kho thừa ở thùng rác. Chia đôi với con mèo mướp đang chửa. Ma lai không hại ai.', sh=[sh('S12', F(), M(1000, 560)), sh('S12', M(1300, 640), C(1350, 700))]),
  dict(v='MN', t='Nhớ hai luật thôi. Một: cái cổ là cửa nhà. Chăn đắp kín cổ là khoá cửa. Đầu không có tay, không tự mở được.',
       sh=[sh('S10', M(700, 520), C(680, 480))], pop=[(0.3, 'LUẬT 1: CỔ LÀ CỬA', '#ffffff')]),
  dict(v='MN', t='Hai: nắng chạm gối mà đầu chưa về, thì hết đường về.', sh=[sh('S10', C(680, 520), [680, 520, 640])], pop=[(0.2, 'LUẬT 2: NẮNG CHẠM GỐI', '#ffd84a')], gap=0.8),
  # ===== 2:40 CONTENT HOÁ
  dict(v='BT', t='Một tháng sau, nó nghĩ ra trò mới.', sh=[sh('S14', F(), M(1024, 520))]),
  dict(v='TUNG', t='Tám tiếng ngủ cùng mẹ già. Cả nhà xem mẹ em ngủ cho dễ ngủ nhé.', sh=[sh('S15', F(), M(1000, 520))], live=True,
       pop=[(0.3, '8 TIẾNG NGỦ CÙNG MẸ GIÀ', '#ffffff')]),
  dict(v='BT', t='Tối nào tôi cũng dặn: con ơi, mẹ ngủ thì đừng đắp kín cổ mẹ.', sh=[sh('S14', M(760, 480), C(700, 460))]),
  dict(v='TUNG', t='Mẹ lại mê tín. Mà hay đấy. Để con làm hashtag.', sh=[sh('S14', C(1420, 420), C(1420, 400))], pop=[(0.6, '#HỞCỔ', '#7fd8ff')]),
  dict(v='BT', t='Đêm thứ chín, camera quay được bốn giây. Cái chăn hoa phồng từ chân lên ngực. Đến chỗ cổ, phẳng lì.', sh=[sh('S18', F(), M(700, 520)), sh('S18', M(600, 520), C(520, 520))],
       sfx=[(0.5, 'bassdown', 0.4)], live=True),
  dict(v='MN', t='Hai triệu view. Một nửa bảo kỹ xảo. Một nửa bảo ma. Không ai bảo: gọi hỏi thăm bà ấy xem. Ma như tao còn không hiểu nổi bọn mày nữa!', sh=[sh('S19', M(500, 576), C(420, 500))],
       com=[(0.15, 'minh.kha', 'AI à? 🤖'), (0.45, 'thuy_tien', 'filter đỉnh thế'), (0.7, 'ba.ba.ba', 'ma thật đấy mn ơi')]),
  # user 28/11: giữ lại đoạn ông thầy phong thủy (có từ v3/v4)
  dict(v='MN', t='Cả mạng phát cuồng. Ông thầy phong thủy đầu ngõ lên live bán vòng cổ chống ma lai, giảm giá năm mươi phần trăm.', sh=[sh('S19', M(1500, 576), C(1560, 520))],
       pop=[(0.5, 'VÒNG CHỐNG MA LAI · GIẢM 50%', '#ffd84a')]),
  dict(v='BT', t='Thằng Tùng mua cho tôi một cái. Đêm ấy đầu tôi vẫn bay. Cái vòng ở lại canh cái cổ.', sh=[sh('S10', M(700, 520), C(640, 480))]),
  dict(v='MN', t='Năm trăm năm làm ma, tao chưa thấy con ma nào sợ cái vòng. Chỉ thấy ông thầy hết hàng.', sh=[sh('S26', M(900, 480), C(860, 420))], gap=0.5),
  dict(v='BT', t='Rồi hãng chăn ga Ấm Áp gọi đến. Xin tài trợ đúng cái chăn hoa.', sh=[sh('S20', M(1100, 560), C(1100, 480))], pop=[(0.4, 'TÀI TRỢ: CHĂN ẤM ÁP', '#ff8a8a')]),
  dict(v='TUNG', t='Mẹ ơi, tiền tài trợ đủ trả ba tháng lãi! Mẹ chỉ cần ngủ thôi!', sh=[sh('S14', C(1420, 420), C(1420, 400))]),
  dict(v='BT', t='Lần đầu tiên sau một năm, điện thoại nó im được một buổi chiều. Nó ngủ trưa. Ngủ ngon như hồi năm tuổi.', sh=[sh('S23', F(), M(800, 640))], gap=0.7),
  # hiện tại
  dict(v='MN', t='Hợp đồng có ghi gì không?', sh=[sh('S34', C(1000, 400), C(1000, 380))], pop=[(0.1, '05:09 · 18 PHÚT NỮA NẮNG CHẠM GỐI', '#ffd84a')]),
  dict(v='BT', t='Điều bốn. Hai giờ sáng mỗi đêm, con trai đắp chăn cho mẹ. Kéo lên tận cằm. Logo phải rõ.', sh=[sh('B03', [672, 940, 1200], [672, 900, 1100], dark=0.25)],
       pop=[(0.15, 'ĐIỀU 4', '#ff8a8a')]),
  dict(v='MN', t='Năm trăm năm tuổi ma, tao chưa thấy người ta trùm chăn cho ma. Lần đầu thấy hợp đồng bắt trùm. Điều năm chắc là: đừng hỏi mẹ còn đầu không.',
       sh=[sh('S16', C(1500, 460), C(1500, 440))], gap=0.7),
  # ===== 4:05 BÀ HẠNH — gieo
  dict(v='BT', t='Cả dãy trọ, chỉ bà Hạnh phòng số bốn là không bình luận. Nhưng đêm nào bà cũng xem.', sh=[sh('S21', F(), M(1024, 540))]),
  dict(v='BT', t='Một tối, bà sang, ngồi, nhìn tôi rất lâu.', sh=[sh('S21', M(800, 560), C(800, 520))], gap=0.6),
  dict(v='HANH', t='Bà Tư này. Ngủ say thì đừng để ai trùm kín cổ.', sh=[sh('S21', C(1400, 460), C(1400, 440))]),
  dict(v='HANH', t='Lỡ trùm rồi, phải có người kéo ra trước khi nắng chạm gối. Có chuyện gì thì gọi tôi. Phòng số bốn không bao giờ khoá.', sh=[sh('S21', C(1400, 460), C(1400, 450))]),
  dict(v='BT', t='Sao bà biết?', sh=[sh('S21', C(400, 430), C(400, 410))], gap=0.8),
  dict(v='BT', t='Bà Hạnh không trả lời. Bà chỉ gấp cái chăn hoa trên giường tôi lại, đặt xuống cuối chân.', sh=[sh('S15', M(700, 560), C(700, 540))]),
  dict(v='MN', t='Người biết chuyện thì không nói gì. Người không biết gì thì livestream.', sh=[sh('S34', F(), M(1000, 420))], pop=[(0.1, '05:12 · 15 PHÚT NỮA NẮNG CHẠM GỐI', '#ffd84a')], gap=0.6),
  # ===== 4:50 ĐÊM NAY
  dict(v='BT', t='Đêm nay. Một rưỡi sáng, tôi ngủ say. Đầu tôi nhẹ dần, qua song cửa, xuống thùng rác đầu ngõ.', sh=[sh('S10', F(), M(700, 520), dark=0.2), sh('S11', M(1100, 420), C(1100, 380))]),
  dict(v='BT', t='Thằng Tùng gục trên bàn. Mười hai nghìn người thức thay nó.', sh=[sh('S23', F(), M(800, 640), dark=0.15)], live=True),
  dict(v='BT', t='Phòng số bốn, đèn vẫn sáng. Bà Hạnh chưa ngủ. Bà đang xem.', sh=[sh('S21', C(1400, 460), C(1400, 440), dark=0.3)], gap=0.5),  # v4.5 +nhịp
  dict(v=None, dur=1.6, sh=[sh('S23', M(800, 640), C(800, 600), dark=0.15)], sfx=[(0.1, 'alarm', 0.6)], pop=[(0.1, '02:00 · ĐIỀU 4 HỢP ĐỒNG', '#ff8a8a')], live=True),
  dict(v='BT', t='Hai giờ. Chuông báo thức reo. Nó ngái ngủ, bật đèn flash rọi vào cái logo, kéo chăn lên tận cằm.', sh=[sh('S17', F(), M(700, 520))], live=True),
  dict(v='BT', t='Mắt nó nhìn màn hình. Không nhìn cái gối.', sh=[sh('S18', F(), M(800, 560))], live=True, gap=0.6),
  dict(v='TUNG', t='Đắp chăn cho mẹ rồi nhé cả nhà. Chúc cả nhà ngủ ngon.', sh=[sh('S24', M(500, 560), C(440, 540), dark=0.3)], live=True),
  dict(v='BT', t='Nó tắt đèn, gục xuống ngủ tiếp.', sh=[sh('S23', M(800, 640), C(800, 600), dark=0.35)], live=True, gap=0.5),
  # khoảnh khắc rợn thật: người xem phát hiện trước Tùng
  dict(v=None, dur=5.5, sh=[sh('S18', F(), C(520, 520), dark=0.25)], live=True, mute=True,
       com=[(0.05, 'ng.hoa', 'ủa'), (0.25, 'tuan.anh', 'sao chỗ gối phẳng thế'), (0.5, 'linh.ngoc', 'zoom vào gối đi'), (0.78, 'hai.dang', 'GỐI TRỐNG')]),
  dict(v='MN', t='Mười hai nghìn người nhìn thấy trước con trai bà ấy. Cái chăn gấp ngay ngắn, trên một cái gối không có ai.',
       sh=[sh('S18', C(520, 520), [520, 520, 620], dark=0.15)], live=True, mute=True, gap=0.7),
  dict(v='MN', t='Không ai gọi cửa. Bấm tim thì nhanh hơn bấm số.', sh=[sh('S19', M(1550, 576), C(1540, 480))], gap=0.8),
  dict(v='BT', t='Ba giờ bốn mươi, tôi về. Cửa khoá.', sh=[sh('S25', F(), M(900, 520))]),
  dict(v='BT', t='Tôi bay vòng quanh cái giường, như con thiêu thân đập vào kính.', sh=[sh('S25', M(1500, 400), C(1600, 340))], sfx=[(0.3, 'whoosh', 0.5)]),
  dict(v='BT', t='Tôi bay tới tai nó. Tùng ơi. Tùng.', sh=[sh('S23', C(800, 600), C(820, 580), dark=0.35)]),
  dict(v='TUNG', t='Muỗi gì mà to thế…', sh=[sh('S23', C(820, 580), C(820, 580), dark=0.35)], sfx=[(0.8, 'slap', 0.7)]),
  dict(v='MN', t='Thằng bé đập mẹ nó một phát, rồi ngủ tiếp. Phòng tối, người xem chỉ thấy một cái bóng lướt qua.', sh=[sh('S26', M(900, 480), C(820, 360))],
       com=[(0.6, 'kim.chi', 'cái gì vừa bay qua???')]),
  dict(v='BT', t='Trời bắt đầu xám. Chỉ lát nữa là camera thấy rõ mặt tôi. Mười hai nghìn người sẽ thấy mẹ thằng Tùng bay giữa nhà. Rồi cả đời nó là con của ma lai.',
       sh=[sh('S25', C(1690, 300), C(1690, 280))], gap=0.6),
  dict(v='BT', t='Chỗ nào tối, ấm, tròn vừa một cái đầu, lại ngoài khung hình? Cái nồi cơm điện. Quà nó mua cho tôi hồi mới lên phố.', sh=[sh('S16', F(), M(1500, 500))]),
  dict(v='BT', t='Con mèo mướp theo tôi vào bếp. Ngồi canh cái nồi, như canh phần cá kho.', sh=[sh('S12', M(1300, 640), C(1350, 700))], pop=[(0.2, '05:15 · 12 PHÚT NỮA NẮNG CHẠM GỐI', '#ffd84a')], gap=0.7),
  # ===== 6:40 CAO TRÀO — hiện tại
  dict(v='MN', t='Năm giờ mười tám. Còn chín phút.', sh=[sh('S34', C(1000, 400), C(1000, 380))], pop=[(0.1, '05:18 · 9 PHÚT NỮA NẮNG CHẠM GỐI', '#ffd84a')]),
  # v4.5 +nhịp: lặng trong nồi trước cao trào
  dict(v='MN', t='Bà không giận nó à?', sh=[sh('S34', C(1000, 400), C(1000, 380))], gap=0.5),
  dict(v='BT', t='Hồi nó năm tuổi, nó sợ ma. Đêm nào cũng chui sang giường mẹ, bắt mẹ đắp chăn cho.', sh=[sh('S14', F(), M(1024, 600))]),
  dict(v='BT', t='Tôi đắp kín người nó, chừa cái cổ. Thói quen nhà ma lai. Nó ngủ ngon lắm.', sh=[sh('S14', M(760, 480), C(700, 460))], mute=True),
  dict(v='BT', t='Đêm nay nó đắp lại cho mẹ. Kín hết. Ông bảo tôi giận cái gì?', sh=[sh('S27', M(950, 520), C(950, 420))], mute=True, gap=0.9),
  dict(v='MN', t='Năm trăm năm chưa ai đắp chăn cho tao. Thôi, tao giận hộ bà vậy.', sh=[sh('S16', C(1500, 460), C(1500, 440))], gap=0.7),
  dict(v='BT', t='Ma Nó, ông gọi nó giúp tôi.', sh=[sh('S27', M(950, 520), C(950, 420))]),
  dict(v='MN', t='Tao là ma nhà, chỉ biết hút thuốc lào người ta cúng cho. Người sống không nghe được tao. Có nghe thì cũng tưởng tiếng quạt.', sh=[sh('S16', C(1500, 460), C(1500, 440))]),
  dict(v='BT', t='Tùng ơi!', sh=[sh('B03', [672, 1000, 1344], [672, 940, 1200], dark=0.2)], gap=0.5),
  dict(v='TUNG', t='Mẹ…? Mẹ ở đâu?', sh=[sh('S24', F(), M(800, 560))], live=True),
  dict(v='MN', t='Nó tỉnh. Tay run. Mà vẫn cầm điện thoại. Live vẫn chạy. Bản năng.', sh=[sh('S24', M(1460, 700), M(1460, 700))], live=True,
       com=[(0.3, 'hoa.mai', 'đừng mở!!'), (0.55, 'dev.bao', 'AI giả giọng đấy'), (0.8, 'trung.kien', 'mở đi 1 triệu like')]),
  dict(v='MN', t='Con mèo cào nắp nồi. Cạch. Cạch.', sh=[sh('S28', F(), M(900, 500))], sfx=[(0.5, 'lid', 0.6)], live=True),
  dict(v='TUNG', t='Mẹ… mẹ trong nồi à?', sh=[sh('S28', C(1600, 760), C(1500, 700))], live=True, gap=0.5),
  dict(v='BT', t='Mở nhẹ thôi con. Nóng.', sh=[sh('B03', [672, 896, 1344], [680, 760, 1000], flash=1)], live=True, gap=0.3),
  dict(v='MN', t='Nồi để chế độ giữ ấm. Hai tiếng.', sh=[sh('S26', M(900, 480), C(860, 420))]),
  dict(v='TUNG', t='M… mẹ?!', sh=[sh('S29', C(1480, 430), C(1480, 410))], live=True),
  dict(v='BT', t='Ừ. Mẹ đây. Ra kéo cái chăn khỏi cổ mẹ. Nhanh.', sh=[sh('S29', M(700, 480), C(560, 420))], live=True),
  dict(v='BT', t='Nó nhìn cái nồi. Nhìn cái giường. Rồi nhìn cái điện thoại. Mười hai nghìn người đang chờ nó.', sh=[sh('S24', C(440, 540), C(440, 520))], live=True),
  dict(v='BT', t='Phòng số bốn, bà Hạnh nhìn thấy cái nồi trên màn hình. Bà đứng dậy, không kịp đi dép.', sh=[sh('S21', C(1400, 460), C(1420, 440), dark=0.2)]),  # v4.5 +nhịp
  dict(v='MN', t='Năm giờ hai mươi lăm. Người sống kẹt giữa mẹ với thuật toán.', sh=[sh('S34', C(1000, 400), C(1000, 380))], pop=[(0.1, '05:25 · 2 PHÚT NỮA NẮNG CHẠM GỐI', '#ff8a8a')], gap=0.5),
  dict(v='BT', t='Đúng lúc ấy, bà Hạnh đạp cửa xông vào.', sh=[sh('S30', F(), M(700, 560))], sfx=[(0.3, 'door', 0.8)], mute=True),
  dict(v='HANH', t='Tùng! Trùm kín thế, ngạt thở mẹ mày à!', sh=[sh('S30', M(600, 520), C(520, 420))], live=True, mute=True),
  dict(v='MN', t='Bà Hạnh nói dối. Trước mười hai nghìn cái mồm.', sh=[sh('S30', M(1500, 640), C(1520, 600))], mute=True),
  dict(v='BT', t='Bà giật phăng cái chăn. Cửa mở. Vút một cái.', sh=[sh('S11', M(1100, 420), C(1100, 380))], sfx=[(0.7, 'whoosh', 0.8)], mute=True),
  dict(v='BT', t='Đầu tôi về chỗ cũ. Một giây sau, vệt nắng đầu tiên rơi xuống gối.', sh=[sh('S15', F(), M(700, 560))], pop=[(0.6, '05:27 · NẮNG LÊN', '#ffd84a')], mute=True, gap=0.9),
  dict(v='BT', t='Tôi ngồi dậy, xoay cổ. Hơi mỏi. Thơm mùi cơm.', sh=[sh('S31', F(), M(700, 520))], gap=0.6),
  # ===== 8:10 SAU ĐÓ + KẾT
  dict(v='MN', t='Sáng ấy clip lên xu hướng. Ai cũng bảo kỹ xảo. Trăm kênh nhét đầu vào nồi cơm quay theo, bỏng tai cả lũ. Hãng chăn rút tài trợ. Hãng nồi cơm gọi.',
       sh=[sh('S19', F(), M(1000, 560))]),
  dict(v='BT', t='Chiều hôm ấy, thằng Tùng xem lại đoạn hai giờ sáng. Tay nó kéo chăn. Mắt nó nhìn điện thoại. Nó xem đi xem lại ba lần.', sh=[sh('S07', F(), M(1200, 640))]),  # v4.5 +nhịp
  dict(v='BT', t='Rồi nó bấm xoá. Mười triệu view.', sh=[sh('S07', M(1200, 640), C(1200, 600))], gap=0.6),
  dict(v='MN', t='Năm trăm năm làm ma, lần đầu tao thấy người sống tự tay xoá mười triệu view. Tao tưởng nó bị ma nhập.', sh=[sh('S26', M(900, 480), C(820, 360))], gap=0.6),
  dict(v='BT', t='Tối đó, nó tắt live. Nó hỏi: mẹ có đau không. Tôi bảo: không. Nhưng mẹ đói.', sh=[sh('S32', F(), M(1024, 560))]),
  dict(v='BT', t='Cá kho, canh cua, rau muống. Lần này không trả quán. Ăn xong, tôi đưa nó tờ giấy bà Hạnh viết hộ.', sh=[sh('S32', M(1024, 560), C(900, 520))]),
  dict(v='TUNG', t='Hợp đồng… mẹ lấy năm mươi phần trăm à?', sh=[sh('S32', C(1400, 480), C(1400, 460))]),
  dict(v='BT', t='Đầu của mẹ. Bản quyền của mẹ. Chia đôi. Công bằng.', sh=[sh('S32', C(800, 440), C(800, 420))], gap=0.7),
  dict(v='BT', t='Bà Hạnh sang trả cái bát. Tôi hỏi: sao hôm ấy bà biết?', sh=[sh('S21', F(), M(1024, 540))]),
  dict(v='HANH', t='Mẹ tôi cũng ngủ say như bà. Năm tôi chín tuổi, sợ mẹ lạnh, tôi đắp kín. Sáng hôm ấy, nắng lên trước.', sh=[sh('S21', C(1400, 460), C(1400, 440))], mute=True, gap=1.0),
  dict(v='BT', t='Bà nói nhẹ như nói giá rau. Về đến cửa, bà quay lại, gấp cái chăn hoa của tôi thêm một nếp nữa.', sh=[sh('S15', M(700, 560), C(700, 540))], gap=0.7),
  # ===== 9:00 MA NÓ chốt + CTA
  dict(v='MN', t='Ma lai năm mươi năm không doạ được con ruồi. Lên mạng ba tháng, mười hai nghìn đứa mất ngủ thay, có hợp đồng chia tiền. Tao ngồi nóc tủ năm trăm năm, chưa ai trả đồng nào.',
       sh=[sh('S01', F(), M(920, 420))]),
  dict(v='MN', t='Đêm nay, đắp chăn cho ai trong nhà, mày nhìn cái cổ trước đã. Bấm đăng ký đi, không thì tao ngồi nóc tủ nhà mày hút thuốc lào đấy.', sh=[sh('S34', M(1000, 420), C(1000, 380))], sfx=[(0.9, 'coc', 0.8)], gap=1.2),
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

LIB = ROOT.parent.parent / 'shared' / 'library' / 'music' / 'yt-audio-library'
# v4.5: user chê Flow Music. Nhạc theo đoạn từ YouTube Audio Library (không cần ghi công); chủ đề = "In The Bushes Creepin" của bản gốc 3 phút.
CREEP = 'In The Bushes Creepin - The Soundlings'
LULL = 'Lullabye No.108 - The Mini Vandals'
# user 28/11: nhạc chủ đề xuyên suốt, chậm lại (0.85 ≈ 100 bpm); chỉ hồi tưởng + gia đình dùng nhạc nhẹ; cao trào giữ tempo gốc
MUSIC_SEC = [(None, CREEP, 0.85),                          # hook → đêm nay
             ('Bà không giận nó à?', LULL, 1.0),             # hồi tưởng Tùng 5 tuổi
             ('Ma Nó, ông gọi nó giúp tôi', CREEP, 1.0),     # cao trào, tempo gốc; tắt nhạc từ đạp cửa đến nắng lên (mute)
             ('Tôi ngồi dậy, xoay cổ', CREEP, 0.85),         # sau đó, trào phúng
             ('Tối đó, nó tắt live', LULL, 1.0),             # bữa cơm thật + bà Hạnh kể chuyện mẹ
             ('Ma lai năm mươi năm', CREEP, 0.85)]           # Ma Nó chốt

def music_bed(subs, total):
    """Ghép 1 file nhạc nền theo đoạn (loop nếu đoạn dài hơn bài, fade 1.5 s hai đầu, chồng 1.5 s) → p01v45/music-bed.wav."""
    if not LIB.exists(): return {'src': 'p01/music.wav', 'len': 121.0, 'vol': 0.13}
    starts = [0.0] + [next(x['t'] for x in subs if x['text'].startswith(k)) for k, _, _ in MUSIC_SEC[1:]]
    ends = starts[1:] + [total]
    args, flt = [], []
    for k, ((_, name, tempo), a, b) in enumerate(zip(MUSIC_SEC, starts, ends)):
        a0 = max(0, a - 0.75); d = b + 0.75 - a0
        args += ['-stream_loop', '-1', '-i', str(LIB / f'{name}.mp3')]
        flt.append(f"[{k}:a]aresample=48000,{f'atempo={tempo},' if tempo != 1 else ''}loudnorm=I=-12:TP=-1.5,atrim=0:{d:.3f},asetpts=N/SR/TB,afade=t=in:d=1.5,afade=t=out:st={d - 1.5:.3f}:d=1.5,adelay={int(a0 * 1000)}|{int(a0 * 1000)}[m{k}]")
    flt.append(''.join(f'[m{k}]' for k in range(len(MUSIC_SEC))) + f'amix=inputs={len(MUSIC_SEC)}:normalize=0,atrim=0:{total:.3f}[out]')
    dst = PUB / 'p01v45' / 'music-bed.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *args, '-filter_complex', ';'.join(flt), '-map', '[out]', '-ar', '48000', '-ac', '2', str(dst)], check=True)
    print('music bed', [(n[:12], t, round(a)) for (_, n, t), a in zip(MUSIC_SEC, starts)])
    return {'src': 'p01v45/music-bed.wav', 'len': total, 'vol': 0.06}

def timeline():
    L = lines(); (PUB / 'p01v45' / 'vo').mkdir(parents=True, exist_ok=True); (PUB / 'p01' / 'img').mkdir(parents=True, exist_ok=True)
    for l in L:
        src = LONG / 'tts' / f"{l['i']:03d}.wav"; dst = PUB / 'p01v45' / 'vo' / src.name
        if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af', FX[l['voice']] + ',aresample=48000', '-ac', '2', str(dst)], check=True)
    NEW = ROOT / 'p01v45' / 'img'  # ảnh Muse v4 (N0x mới + S0x vẽ lại): có file thì thay; N0x thay shot đầu của câu có need=
    for it in SPEC:
        n = it.get('need')
        if n and (NEW / f'{n}.png').exists(): it['sh'][0] = dict(it['sh'][0], img=n, a=F(), b=M(1024, 560), dark=it['sh'][0].get('dark', 0))
    import struct, sys as _s; _s.path.insert(0, str(pathlib.Path(__file__).parent)); from p01v46_shots import SHOTS as V46  # v4.6: ảnh Muse mới
    SP = PUB / 'p01v45' / 'sp'
    def lay(name, pos, hgt, drift):
        w, h = struct.unpack('>II', (SP / f'{name}.png').read_bytes()[16:24]); wd = hgt * w / h
        l, tp = pos[0] - wd / 2, pos[1] - hgt
        return {'img': f'p01v45/sp/{name}.png', 'size': round(wd), 'frm': [round(l), round(tp), 1], 'to': [round(l + drift), round(tp), 1]}
    used = set()
    for k, it in enumerate(SPEC):
        key = f'#{k}' if not it['v'] else next((p for p in V46 if it['t'].startswith(p)), None)
        if key in V46:
            used.add(key); it['sh'] = [dict(img=i, a=a, b=b, cuts=[lay(*x) for x in ls]) for i, a, b, ls in V46[key]]
        elif it['v']: print('v4.6 chưa map:', k, it['t'][:40])
    for p in set(V46) - used: print('v4.6 key thừa:', p)
    imgs = {s['img'] for it in SPEC for s in it['sh']}
    (PUB / 'p01v45' / 'img').mkdir(parents=True, exist_ok=True)
    for im in [x for x in imgs if (NEW / f'{x}.png').exists()]:
        shutil.copy(NEW / f'{im}.png', PUB / 'p01v45' / 'img' / f'{im}.png')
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
            d = dur(PUB / 'p01v45' / 'vo' / f"{it['i']:03d}.wav")
            voice.append({'t': round(t, 3), 'src': f"p01v45/vo/{it['i']:03d}.wav"})
            subs.append({'t': round(t, 3), 'dur': round(d, 3), 'text': it['t']})
        else:
            d = it['dur']
        span = d + it.get('gap', 0.7)
        n = len(it['sh'])
        for k, s in enumerate(it['sh']):
            t0, t1 = t + span * k / n, t + span * (k + 1) / n
            w, h = (IW, IH) if not s['img'].startswith('B') or (NEW / f"{s['img']}.png").exists() else (1344, 1792)
            src = f"p01v45/img/{s['img']}.png" if (NEW / f"{s['img']}.png").exists() else f"p01/img/{s['img']}.png"
            shots.append({'img': src, 'sw': w, 'sh': h, 't0': round(t0, 3), 't1': round(t1, 3), 'a': s['a'], 'b': s['b'],
                          **{k2: s[k2] for k2 in ('shake', 'flash', 'blur', 'dark') if k2 in s}})
            if 'cut' in s:
                c = s['cut']; cuts.append({'img': c['img'], 'size': c['size'], 't0': round(t0, 3), 't1': round(t1, 3), 'from': c['frm'], 'to': c['to'], 'bob': bool(c.get('bob'))})
            for c in s.get('cuts', []): cuts.append({'img': c['img'], 'size': c['size'], 't0': round(t0, 3), 't1': round(t1, 3), 'from': c['frm'], 'to': c['to'], 'bob': False, 'wob': 0})
        for fr, text, color in it.get('pop', []):
            pops.append({'t0': round(t + d * fr, 3), 't1': round(t + span, 3), 'text': text, 'color': color})
        for x in it.get('sfx', []):
            fr, name, vol = x[:3]
            sfx.append({'t': round(t + d * fr, 3), 'src': (f'p01v45/sfx/{name}.wav' if (PUB / 'p01v45' / 'sfx' / f'{name}.wav').exists() else f'sh6/sfx/{name}.wav'), 'vol': vol, **({'dur': x[3]} if len(x) > 3 else {})})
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
