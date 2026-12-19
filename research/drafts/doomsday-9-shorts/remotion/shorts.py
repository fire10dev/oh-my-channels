# Scene data for the 9 Avengers: Doomsday science Shorts (mirrors ../script.md).
# Each scene: (lines with / and // pauses, visual spec dict, Bé Brain pose, sfx or None).
# Visual kinds are implemented in src/Visuals.tsx.

SHORTS = [
 {"id": "S1", "slug": "hai-trai-dat-dam-nhau", "verdict": "SAI", "title": "Hai Trái Đất đâm nhau?", "scenes": [
  ("Trong Avengers: Doomsday, / Trái Đất của các vũ trụ khác / lao thẳng vào nhau. // Nhưng ngoài đời, / hai Trái Đất có kịp đâm nhau không?", {"k": "collide", "label": "VA CHẠM?"}, "ask", "whoosh"),
  ("Câu trả lời là: / không kịp. // Chúng sẽ vỡ vụn trước.", {"k": "title", "text": "KHÔNG KỊP"}, "aha", "ding"),
  ("Mặt Trăng ở cách ta ba trăm tám mươi tư nghìn cây số, / mà đã kéo nước biển lên xuống mỗi ngày.", {"k": "earthmoon", "label": "384.000 km"}, "story", None),
  ("Thay Mặt Trăng bằng một Trái Đất thứ hai, / nặng gấp tám mươi mốt lần, / thủy triều sẽ mạnh gấp khoảng tám mươi lần.", {"k": "bars", "a": "Mặt Trăng", "b": "Trái Đất thứ hai", "ratio": 81, "label": "× 81"}, "wow", None),
  ("Đến khi còn cách nhau chừng một vạn rưỡi cây số, / gọi là giới hạn Roche, / lực hút chênh lệch xé hai hành tinh thành từng mảnh.", {"k": "roche", "label": "GIỚI HẠN ROCHE ≈ 15.000 km"}, "story", "rumble"),
  ("Thứ đâm vào nhau / là hai đám đá nóng chảy. // Không còn ai đứng nhìn bầu trời nữa.", {"k": "debris"}, "story", None),
  ("Con dấu: / SAI. // Bạn còn muốn soi cảnh nào trong phim?", {"k": "stamp", "text": "SAI"}, "happy", "stamp"),
 ]},
 {"id": "S2", "slug": "theia-va-mat-trang", "verdict": "ĐÚNG", "title": "Trái Đất từng bị đâm thật", "scenes": [
  ("Hành tinh đâm vào Trái Đất / không chỉ có trong Avengers: Doomsday. // Chuyện đó đã xảy ra thật.", {"k": "title", "text": "CHUYỆN THẬT"}, "aha", "whoosh"),
  ("Khoảng bốn tỷ rưỡi năm trước, / một hành tinh cỡ Sao Hỏa, / tên là Theia, / đâm sượt vào Trái Đất non.", {"k": "impact", "label": "THEIA · 4,5 TỶ NĂM TRƯỚC"}, "story", "boom"),
  ("Mảnh vỡ văng ra quỹ đạo, / gom lại thành... / Mặt Trăng.", {"k": "moonform"}, "wow", "ding"),
  ("Đá Mặt Trăng mà phi hành gia Apollo mang về / giống đá Trái Đất đến bất ngờ, / như anh em ruột.", {"k": "rocks", "a": "Đá Mặt Trăng", "b": "Đá Trái Đất"}, "story", None),
  ("Năm hai nghìn không trăm hai mươi ba, / một nhóm khoa học đề xuất: / phần còn lại của Theia / có thể vẫn nằm sâu gần ba nghìn cây số dưới chân ta, / thành hai khối đá khổng lồ trong lớp manti.", {"k": "mantle", "label": "~3.000 km"}, "story", None),
  ("Còn là giả thuyết, / nhưng nếu đúng, / thì xác hành tinh kia vẫn còn đến hôm nay.", {"k": "mantle", "label": "GIẢ THUYẾT", "glow": 1}, "story", None),
  ("Con dấu: / ĐÚNG. // Mỗi đêm nhìn Mặt Trăng, / bạn đang nhìn hậu quả của một vụ va chạm.", {"k": "stamp", "text": "ĐÚNG"}, "happy", "stamp"),
 ]},
 {"id": "S3", "slug": "vu-tru-va-cham", "verdict": "GẦN ĐÚNG", "title": "Vũ trụ khác từng đụng ta?", "scenes": [
  ("Trong phim, / các vũ trụ va vào nhau gọi là xâm lấn. // Các nhà vật lý / đã thật sự đi tìm dấu vết của chuyện này.", {"k": "bubbles", "touch": 1, "label": "XÂM LẤN?"}, "ask", "whoosh"),
  ("Theo một giả thuyết về lạm phát vũ trụ, / vũ trụ của ta / chỉ là một bong bóng giữa vô số bong bóng.", {"k": "bubbles"}, "story", None),
  ("Nếu hai bong bóng từng chạm nhau, / vết va chạm sẽ in thành một đốm tròn / trên ánh sáng cổ nhất vũ trụ: / bức xạ nền.", {"k": "cmb", "ring": 1, "label": "BỨC XẠ NỀN (minh họa)"}, "story", "ding"),
  ("Năm hai nghìn không trăm mười một, / một nhóm ở Anh / đã soi bản đồ của vệ tinh WMAP / để tìm đúng những đốm như vậy.", {"k": "title", "text": "WMAP · 2011", "sub": "đi tìm vết va chạm"}, "story", None),
  ("Kết quả: / chưa thấy vết nào đủ thuyết phục. // Còn Vết Lạnh nổi tiếng trên bầu trời / thì đến nay vẫn chưa ai giải thích trọn vẹn.", {"k": "cmb", "cold": 1, "label": "VẾT LẠNH (minh họa)"}, "wow", None),
  ("Con dấu: / GẦN ĐÚNG. // Có giả thuyết, / có người đi tìm, / nhưng chưa có bằng chứng.", {"k": "stamp", "text": "GẦN ĐÚNG"}, "happy", "stamp"),
 ]},
 {"id": "S4", "slug": "da-vu-tru-co-that", "verdict": "GẦN ĐÚNG", "title": "Đa vũ trụ có thật không?", "scenes": [
  ("Avengers: Doomsday có cả chục vũ trụ song song. // Khoa học có đồng ý không?", {"k": "grid", "label": "ĐA VŨ TRỤ?"}, "ask", "whoosh"),
  ("Nhà vật lý Max Tegmark / chia đa vũ trụ thành bốn tầng. // Tầng một / đơn giản đến bất ngờ.", {"k": "tower"}, "story", None),
  ("Nếu không gian rộng vô hạn, / các hạt chỉ xếp được một số cách hữu hạn. // Đi đủ xa, / mọi cách xếp sẽ lặp lại.", {"k": "grid", "repeat": 1}, "story", None),
  ("Kể cả... / một bản sao y hệt bạn, / đang xem đúng video này.", {"k": "clone"}, "aha", "ding"),
  ("Tegmark ước tính bản sao gần nhất / cách ta khoảng mười mũ mười mũ hai mươi tám mét. // Con số dài đến mức / viết ra không đủ giấy.", {"k": "power"}, "wow", None),
  ("Nhưng ta chưa biết vũ trụ có thật sự vô hạn không, / và chưa ai nhìn thấy vũ trụ nào khác.", {"k": "title", "text": "CHƯA KIỂM CHỨNG"}, "story", None),
  ("Con dấu: / GẦN ĐÚNG. // Nếu gặp bản sao của mình, / bạn sẽ hỏi gì đầu tiên?", {"k": "stamp", "text": "GẦN ĐÚNG"}, "happy", "stamp"),
 ]},
 {"id": "S5", "slug": "phan-ra-chan-khong", "verdict": "ĐÚNG", "title": "Ngày tận thế thật của vũ trụ", "scenes": [
  ("Phim có tên Doomsday, / ngày tận thế. // Vật lý cũng có một kịch bản tận thế, / và nó còn đáng sợ hơn.", {"k": "title", "text": "DOOMSDAY THẬT"}, "ask", "rumble"),
  ("Nó tên là / phân rã chân không.", {"k": "title", "text": "PHÂN RÃ CHÂN KHÔNG"}, "wow", "ding"),
  ("Đo khối lượng hạt Higgs, / các nhà vật lý thấy vũ trụ của ta / có thể chưa nằm ở trạng thái ổn định nhất.", {"k": "well"}, "story", None),
  ("Giống viên bi kẹt trong một hố nông. // Chỉ cần nó lọt sang hố sâu hơn ở một điểm, / một bong bóng sẽ nở ra gần bằng tốc độ ánh sáng, / xóa sạch mọi thứ trên đường đi.", {"k": "well", "roll": 1}, "wow", "whoosh"),
  ("Không báo trước, / không kịp thấy.", {"k": "bubblegrow"}, "story", None),
  ("Tin vui: / theo tính toán, / chuyện này nếu có / cũng lâu hơn tuổi vũ trụ hiện nay / gấp vô số lần.", {"k": "timeline"}, "aha", None),
  ("Con dấu: / ĐÚNG, / về lý thuyết. // Bạn ngủ ngon nhé.", {"k": "stamp", "text": "ĐÚNG"}, "happy", "stamp"),
 ]},
 {"id": "S6", "slug": "du-hanh-thoi-gian", "verdict": "GẦN ĐÚNG", "title": "Du hành thời gian được không?", "scenes": [
  ("Các Avengers đã từng quay về quá khứ. // Vật lý có cấm chuyện đó không?", {"k": "clock"}, "ask", "tick"),
  ("Đi tới tương lai / thì ta đang làm mỗi ngày. // Đồng hồ trên vệ tinh GPS / chạy nhanh hơn dưới mặt đất khoảng ba mươi tám micro giây mỗi ngày, / và phải chỉnh liên tục.", {"k": "gps", "label": "+38 µs / ngày"}, "aha", "ding"),
  ("Quay về quá khứ / thì khó hơn nhiều. // Thuyết tương đối không cấm hẳn: / có lời giải cho phép, / như lỗ sâu xuyên không gian.", {"k": "wormhole"}, "story", None),
  ("Nhưng giữ lỗ sâu mở / cần một loại vật chất năng lượng âm / mà chưa ai tìm thấy đủ.", {"k": "wormhole", "label": "NĂNG LƯỢNG ÂM ?"}, "wow", None),
  ("Năm hai nghìn không trăm lẻ chín, / Stephen Hawking tổ chức tiệc cho người du hành thời gian, / và chỉ gửi thiệp mời / sau khi tiệc đã xong.", {"k": "party", "label": "28/6/2009"}, "story", None),
  ("Không ai đến.", {"k": "party", "empty": 1, "label": "0 KHÁCH"}, "happy", "laugh"),
  ("Con dấu: / GẦN ĐÚNG. // Tới tương lai: được. // Về quá khứ: chưa.", {"k": "stamp", "text": "GẦN ĐÚNG"}, "happy", "stamp"),
 ]},
 {"id": "S7", "slug": "tia-vu-tru", "verdict": "SAI", "title": "Tia vũ trụ cho siêu năng lực?", "scenes": [
  ("Bộ Tứ Siêu Đẳng, / có mặt trong Avengers: Doomsday, / có siêu năng lực sau khi dính tia vũ trụ. // Ngoài đời thì sao?", {"k": "particles", "ship": 1, "label": "SIÊU NĂNG LỰC?"}, "ask", "whoosh"),
  ("Tia vũ trụ có thật: / là hạt mang năng lượng cực lớn, / bay đến từ Mặt Trời / và những vụ nổ sao xa xôi.", {"k": "particles"}, "story", None),
  ("Điều kỳ lạ: / từ chuyến Apollo mười một, / phi hành gia kể rằng, / dù nhắm mắt, / họ vẫn thấy những chớp sáng.", {"k": "eye"}, "wow", "ping"),
  ("Đó là hạt tia vũ trụ / bay xuyên qua mắt họ.", {"k": "eye", "ray": 1}, "aha", None),
  ("Nhưng thứ chúng mang lại / không phải sức mạnh. // Chúng làm hỏng ADN, / tăng nguy cơ ung thư, / nên NASA đặt giới hạn phóng xạ / cho cả sự nghiệp mỗi phi hành gia.", {"k": "dna", "broken": 1, "label": "GIỚI HẠN PHÓNG XẠ"}, "story", None),
  ("Con dấu: / SAI. // Tia vũ trụ không cho bạn bay, / chỉ cho bạn thấy pháo hoa trong mắt.", {"k": "stamp", "text": "SAI"}, "happy", "stamp"),
 ]},
 {"id": "S8", "slug": "nguoi-dot-bien", "verdict": "GẦN ĐÚNG", "title": "Người đột biến có thật!", "scenes": [
  ("Các dị nhân X-Men / có siêu năng lực nhờ đột biến gen. // Loài người thật có dị nhân không?", {"k": "dna", "label": "DỊ NHÂN?"}, "ask", "whoosh"),
  ("Có, / chỉ là khiêm tốn hơn.", {"k": "title", "text": "CÓ!"}, "aha", "ding"),
  ("Một gia đình ở Mỹ / mang một đột biến gen hiếm / có xương đặc bất thường. // Một người gặp tai nạn xe / mà không gãy cái xương nào.", {"k": "bone", "label": "GEN LRP5"}, "story", None),
  ("Người Bajau ở Đông Nam Á, / sống nhờ lặn biển, / có lá lách to hơn khoảng năm mươi phần trăm, / giúp nín thở lâu hơn.", {"k": "bars", "a": "Lá lách thường", "b": "Người Bajau", "ratio": 1.5, "label": "+50%"}, "wow", "bubble"),
  ("Người Tây Tạng / sống khỏe trên cao nguyên thiếu oxy, / nhờ một phiên bản gen thừa hưởng từ người Denisova, / một loài người cổ đã biến mất.", {"k": "mountain", "label": "GEN EPAS1 · DENISOVA"}, "story", None),
  ("Con dấu: / GẦN ĐÚNG. // Đột biến có thật, / chỉ là không bắn tia laser từ mắt. // Bạn muốn đột biến gì?", {"k": "stamp", "text": "GẦN ĐÚNG"}, "happy", "stamp"),
 ]},
 {"id": "S9", "slug": "goi-set-nhu-thor", "verdict": "GẦN ĐÚNG", "title": "Gọi sét như Thor?", "scenes": [
  ("Thor trở lại trong Avengers: Doomsday / cùng sấm sét. // Con người có gọi được sét không?", {"k": "storm", "label": "GỌI SÉT?"}, "ask", "thunder"),
  ("Có. / Và không cần búa.", {"k": "title", "text": "CÓ", "sub": "không cần búa"}, "aha", "ding"),
  ("Các nhà khoa học bắn một quả tên lửa nhỏ / kéo theo sợi dây đồng / lên đám mây giông. // Tia sét sẽ chạy dọc sợi dây xuống đất, / đúng chỗ người ta muốn.", {"k": "rocket"}, "story", "whoosh"),
  ("Kỹ thuật này đã dùng từ những năm sáu mươi. // Có trạm ở Florida / chuyên gọi sét mỗi mùa hè để nghiên cứu.", {"k": "title", "text": "FLORIDA", "sub": "trạm gọi sét mỗi mùa hè"}, "story", None),
  ("Một tia sét / nóng khoảng ba mươi nghìn độ, / gấp khoảng năm lần bề mặt Mặt Trời. // Và trên cả Trái Đất, / mỗi giây có chừng bốn mươi tia sét.", {"k": "bars", "a": "Bề mặt Mặt Trời", "b": "Tia sét", "ratio": 5, "label": "≈ 30.000 °C"}, "wow", None),
  ("Con dấu: / GẦN ĐÚNG. // Gọi được sét, / nhưng cầm thì đừng.", {"k": "stamp", "text": "GẦN ĐÚNG"}, "happy", "stamp"),
 ]},
]

# Spoken spelling for foreign names; captions keep the original text.
SAY = {
 "Avengers: Doomsday": "A ven giơ Đum đây", "Avengers": "A ven giơ", "Doomsday": "Đum đây",
 "Roche": "Rốt", "Theia": "Thê a", "Apollo": "A pô lô", "WMAP": "vê kép mắp",
 "Max Tegmark": "Mắc Téc mác", "Tegmark": "Téc mác", "Higgs": "Híc", "GPS": "Gi Pi Ét",
 "Stephen Hawking": "Xti phơn Hốc kinh", "NASA": "Na sa", "X-Men": "Ích Men", "LRP5": "e lờ e rờ pê năm",
 "Bajau": "Ba giao", "Denisova": "Đê ni xô va", "Thor": "Tho", "Florida": "Flo ri đa", "ADN": "a đê en",
 "GẦN ĐÚNG": "gần đúng", "ĐÚNG": "đúng", "SAI": "sai",
}
