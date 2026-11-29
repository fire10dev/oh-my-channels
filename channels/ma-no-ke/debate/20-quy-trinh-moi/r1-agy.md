# AGY — Vòng 1/2: Phản biện và Bản cập nhật

---

## A. Phản biện CODEX

**1. Né số là né trách nhiệm, không phải thận trọng.**
"Không thể đưa USD/tháng đáng tin cậy", "không thể dự báo token" — tám lần viết "không thể" trong mục chi phí. Brief cho sẵn giá credit, cho sẵn gói, và bảo "nói rõ". CODEX chọn an toàn hơn là chọn hữu ích. Đưa con số kèm giả định rồi gắn nhãn vẫn hơn giao user một bảng trống. CLAUDE-B đã làm đúng ở chỗ này.

**2. Vẫn đề xuất tạo Ma Nó bằng image-to-image cho từng cảnh.**
Muse đã thất bại hai vòng liên tiếp ở đúng việc này. Vòng 1 đổi mặt, user từ chối. Vòng 2 tô màu da, vẫn sai vài ảnh. CODEX viết "dùng image-to-image/reference từ master cho cảnh" — tức là lặp lại chính xác cái đã hỏng, chỉ thêm một lời dặn "kiểm tra". Ma Nó xuất hiện ở 98 tập. Giải pháp phải là **không tái sinh nhân vật này bằng AI nữa**.

**3. Xếp SFX/foley cuối bảng, gọi "ít khả năng cứu".**
Bible kênh: "rợn ở ý, không ở hình." Ý rợn truyền qua tai: tiếng gỗ kêu, khoảng im, tiếng ọc điếu cày. Âm thanh là vũ khí rẻ nhất (không tốn credit, chạy local), mạnh nhất với thể loại này, và CODEX xếp nó dưới cùng. Sai.

**4. Pilot "5 người ngoài chấm trung vị" — phi thực tế.**
Dự án cá nhân, một người, kênh 27 sub. Lấy đâu 5 người ngoài nhóm sản xuất chấm 1–5 cho cảm giác slideshow? CODEX tự biết nên mới thêm vế "nếu ít hơn, xem là tín hiệu sơ bộ" — nhưng vẫn ghi tiêu chí chính là "trung vị của nhóm thử". Tiêu chí phải thiết kế cho người dùng thật, không cho bài nghiên cứu.

**5. Không chạm vào kiến trúc builder/SPEC.**
SPEC gắn ảnh + framing + pop chữ + SFX + comment livestream *cho từng câu thoại*. Nhịp hình bị trói vào nhịp nói: mỗi câu = một sự kiện hình ảnh. Đây là nguyên nhân cấu trúc khiến video rối mắt, nhưng CODEX không đề cập.

**6. Chỗ CODEX đúng, tôi giữ:**
- Không làm phim hoạt hình full 9 phút — đúng.
- Image-to-video chọn lọc, không phủ toàn bộ — đúng.
- Chọn giọng bằng tai, không bằng cosine — đúng.
- Short phải viết lại hook — đúng.
- Không giả định Ingredients có trên gói hiện tại — đúng.
- Mỗi lần clip sai mặt/dáng, dùng lại keyframe tĩnh thay vì cứu bằng hiệu ứng — đúng.

---

## A′. Phản biện CLAUDE-B

**1. Rig Ma Nó — ý tưởng tốt nhất phòng, nhưng bị bán rẻ.**
CLAUDE-B viết "R1. Rig Ma Nó — Agent làm" như thể agent ngồi một buổi là xong. Thực tế:
- Tách lớp PNG (thân, tay + điếu cày, nón, mắt, miệng) từ một ảnh AI: cần mask chính xác, retouching viền, và user duyệt.
- "5–6 hình miệng vẽ bằng SVG trong Remotion" — lip-sync tiếng Việt phức tạp. Tiếng Việt có 11 nguyên âm đơn, 3 âm cuối môi, thanh điệu ảnh hưởng miệng. SVG miệng do agent vẽ sẽ trông như hoạt hình Flash 2005 nếu không có artist.
- **Giải pháp thực tế:** bỏ lip-sync theo phoneme. Làm 3 trạng thái miệng (đóng, mở nhỏ, mở rộng) đồng bộ theo biên độ âm thanh (amplitude envelope). Thêm chớp mắt ngẫu nhiên + khói điếu cày loop. Đủ sống, không cần artist, không tốn sprint kỹ thuật.
- Rig vẫn là **ý đúng** vì giải quyết cả nhất quán lẫn chi phí cho 98 tập. Nhưng phải scope nhỏ, làm đúng, không hứa lip-sync.

**2. "3 short thay vì 7" — cắt sai chỗ.**
Short là thứ **duy nhất đang hoạt động**: 4 short Ma Lai = 7.560 view, 14 sub. Long P01 = 14 lượt hiển thị. CLAUDE-B viết "686 short gần giống nhau = inauthentic" — nhưng 686 short từ 98 tập khác nhau không phải "superficial differences" nếu mỗi short có câu chuyện riêng. Chính sách nhắm vào nội dung lặp khuôn, không nhắm vào số lượng.

Cắt từ 7 xuống 3 short/tập khi short là kênh phân phối duy nhất = **giảm cơ hội tiếp cận đúng lúc cần tăng**. Con số đúng: **5 short/tập** — 3 cắt từ long (beat đủ mạnh), 2 short hook riêng (câu chuyện ngắn gọn hơn, dùng rig host + 1 ảnh). Nếu beat không đủ 5 thì chỉ làm đủ beat hay, không ép.

**3. Chi phí "2–3 giờ/tập" — không thật.**
Pipeline mới có: biên tập kịch bản, tạo 18–22 ảnh với bảng màu + reference, tạo 8–10 clip Veo (mỗi clip cần prompt, chờ, review, có thể render lại), thiết kế âm thanh 3 lớp, dựng Remotion, mix, duyệt. Với pipeline ổn định và tool chạy trơn, **4–5 giờ user** là sàn thực tế. Pilot đầu: 6–8 giờ. 2–3 giờ chỉ đúng nếu bỏ kiểm tra chất lượng.

**4. WCAG 2.3.1 cho "nhức mắt" — cargo cult.**
Ngưỡng 3 flash/giây là tiêu chuẩn an toàn chống co giật quang. Dùng nó để đo "dễ chịu khi xem" là lạm dụng: video có thể dưới 3 flash/giây mà vẫn nhức mắt (flicker tần suất thấp, contrast cao, chuyển cảnh giật). Video v4.4 không vi phạm WCAG nhưng user vẫn thấy slideshow. Tiêu chí đúng là: user xem mù, đánh dấu giây khó chịu.

**5. ElevenLabs cho tiếng Việt — cần kiểm chứng.**
CLAUDE-B đề xuất "ElevenLabs v3 voice design 'cụ già 500 tuổi'" như phương án chính. Chất lượng tiếng Việt của ElevenLabs chưa bao giờ ngang tiếng Anh. Voice Design cho tiếng Việt có thể không hoạt động hoặc cho ra giọng lai. Phương án B, không phải A.

**6. "Không có cảnh nào đứng yên > 4 s" — sai với kinh dị.**
Khoảng lặng và ảnh đứng yên là **kỹ thuật kể chuyện kinh dị**: giữ ảnh, cắt nhạc, chỉ còn tiếng gỗ kêu — rồi bùng. Quy tắc "không quá 4 giây" sẽ buộc mọi cảnh phải chuyển động, phá vỡ nhịp rợn. Đúng ra: **không đứng yên > 4 s mà KHÔNG CÓ LÝ DO KỂ CHUYỆN**. Cảnh rợn cố tình đứng yên có thể 6–8 giây.

**7. Chỗ CLAUDE-B đúng, tôi giữ:**
- Rig Ma Nó (scope lại).
- Bảng màu tách người sống / ma, mã hex cụ thể.
- Comment livestream giả cần bỏ — rẻ tiền và rủi ro "inauthentic".
- Âm thanh lên #2–3 thay vì #6.
- Tiếng ọc điếu cày làm âm hiệu nhận diện — xuất sắc.
- Thumbnail/tiêu đề sửa song song, không chờ video đẹp.
- codex sinh SPEC để tiết kiệm token Claude.

---

## B. Chẩn đoán gốc rễ

| # | Gốc rễ | Tại sao đây là gốc, không phải triệu chứng | Mức ảnh hưởng |
|---|---|---|---|
| 1 | **Không ai thấy video** | 14 impression, CTR 1,16%. YouTube chưa test long cho bất kỳ ai. Làm đẹp hơn không tăng impression. Phân phối bằng short + thumbnail/tiêu đề mới là điều kiện tiên quyết. | 🔴 Chặn hết |
| 2 | **Kiến trúc SPEC gắn hình theo câu, không theo beat** | Mỗi câu thoại = 1 sự kiện hình ảnh → nhịp rối, ảnh lặp vì hết ảnh, pop chữ + comment livestream dày đặc. Đây là nguyên nhân cấu trúc, không sửa được bằng thêm hiệu ứng. | 🔴 Cấu trúc |
| 3 | **Host là ảnh tĩnh, phải vẽ lại mỗi cảnh** | Ma Nó chiếm ~40% màn hình, xuất hiện 98 tập. Vẽ lại bằng AI → drift. Không vẽ lại → đứng yên. Cần rig một lần, dùng mãi. | 🔴 Kinh tế + nhất quán |
| 4 | **Âm thanh không thiết kế** | "Rợn ở ý" nhưng tai không nghe gì ngoài TTS + 4 bài nhạc. Thể loại kinh dị sống chết bằng âm thanh. | 🟠 Rẻ, impact cao |
| 5 | **Hình minh họa ít, drift màu da** | 34 ảnh cho 9 phút; không có bảng màu → "pale" lan sang người sống. | 🟠 |
| 6 | **Giọng TTS máy** | Ma Nó cần cá tính giọng: châm biếm, ngắt nhịp, thì thào. TTS + cosine similarity không đo được. | 🟡 |
| 7 | **Nhạc 4 bài dùng chung** | Hợp 3 phút, không nâng được 9 phút. | 🟡 |

**Phản biện brief:**
- "Kỹ xảo hậu kỳ không cứu được" — đúng một nửa. Ken Burns **có động cơ** (đẩy vào khi tiết lộ, kéo ra khi kết) vẫn hiệu quả. Hỏng vì phủ parallax/grain lên toàn bộ mà không có lý do.
- "98 kịch bản viết hàng loạt" — brief coi đây là tài sản. Tôi coi đây là **nợ**. Nếu 98 tập chỉ thay tên/địa danh nhưng cùng cấu trúc 3 hồi, cùng beat, cùng kiểu twist, thì chính là "narrated stories with superficial differences." Cần **biên tập lại từng tập**, không phải render hàng loạt.
- Research blog vendor: "40K/tháng" là marketing. Case thật (2.162 sub, $895/2 năm) phản ánh đúng thực tế kênh nhỏ dùng AI hơn.

---

## C. Quy trình mới

### Dựng nền (một lần, dùng cho toàn bộ kênh)

| Bước | Tool · ai làm | Đầu vào → đầu ra | Khóa nhất quán |
|---|---|---|---|
| **N1. Rig Ma Nó** | Agent tách lớp + code Remotion; user duyệt | Ảnh master đã duyệt → 5–6 lớp PNG (thân+tủ thờ, tay phải+điếu cày, tay trái, nón mê, mắt×3 trạng thái, miệng×3). Chớp mắt ngẫu nhiên; miệng mở/đóng theo amplitude envelope (không lip-sync phoneme). Khói điếu cày: sprite loop 4 frame. | Ma Nó **không bao giờ** được vẽ lại bằng AI. Mọi biến thể (giật mình, cúi, cười) = tổ hợp lớp + transform. |
| **N2. Bộ biểu cảm host** | Remotion: 6–8 preset (kể bình thường, cười rung, cúi thì thào, giật mình, nhìn ngang, rít điếu). Mỗi preset = tổ hợp scale/rotate/opacity các lớp. | Thư viện preset gọi bằng tên trong timeline | Thêm preset khi cần; không bao giờ thay thế bằng ảnh AI mới |
| **N3. Bảng màu + nhân vật** | Agent lập; user duyệt | Người sống: da #D4A574–#8D5524 (tùy nhân vật), ánh sáng ấm. Ma: #E8DFD0 (ngà), ánh sáng lạnh xanh. Mã hex cụ thể cho 4 archetype người sống (trẻ em, nông dân, thầy pháp, cô gái). Từ "pale/ghostly/ethereal" **cấm** trong prompt người sống. | Prompt template cố định, chỉ thay tên + hành động |
| **N4. Thư viện âm** | Freesound CC0 + thu thủ công (nếu có mic); ACE-Step cho bed nhạc | ~30 âm nền: room tone nhà gỗ, tắc kè, dế, mưa mái ngói, gió luồn, cửa gỗ kẹt, bước chân đất, sàn gỗ kêu, chuông chùa xa, tiếng ọc điếu cày. | License ghi vào `LICENSES.csv`. Tiếng ọc điếu cày = audio logo mở mỗi tập. |
| **N5. Template Remotion mới** | Agent code; user duyệt bản preview | Layout: host (rig) chiếm khung cố định (góc dưới phải hoặc giữa tùy cảnh) + vùng minh họa + sub. **Bỏ comment livestream giả.** Pop chữ chỉ cho từ khóa kinh dị, không phải mọi câu. | Template đảm bảo mọi tập cùng "look" |

### Mỗi tập

| # | Bước | Tool · ai làm | Đầu vào → đầu ra | Ghi chú |
|---|---|---|---|---|
| 1 | **Biên tập kịch bản** | Claude viết/sửa; user duyệt | Kịch bản P-xx (kho) → bản 7–9 phút. Beat sheet ~18–22 beat. Mỗi beat ghi: (a) lý do hình, (b) cue âm thanh, (c) nhịp cảm xúc. Thêm ≥2 chi tiết dân gian có nguồn. | Thời lượng do chuyện quyết. Không ép 9 phút. Nếu chuyện chỉ đủ 6 phút, dừng ở 6 phút. |
| 2 | **Phân cảnh theo beat** | **codex** sinh timeline/SPEC mới (beat-based, không sentence-based); tiết kiệm token Claude | Beat sheet → shot list: `host` / `still` / `i2v` / `host+still` (host ở góc + minh họa nền). Tỷ lệ: host 35–40%, still 45–50%, i2v 10–15%. | Mỗi beat = 1 đơn vị, không phải mỗi câu. Pop chữ chỉ ở beat cần nhấn. |
| 3 | **Giọng** | *Pilot:* test mù 3 phương án (xem mục F). *Sau pilot:* phương án thắng. VieNeu chỉ còn vai phụ nếu đạt. | Kịch bản khóa → WAV thoại tách nhân vật | Cosine similarity chỉ dùng lọc bản lỗi rõ (<0.6), không dùng chọn bản hay. |
| 4 | **Keyframe** | Nano Banana / Gemini Image + reference ảnh + bảng màu N3. Muse = dự phòng. | 18–22 ảnh mới/tập. Mỗi ảnh khác nhau. **0 ảnh lặp** trong một tập. | Duyệt ảnh TRƯỚC khi chuyển sang bước 5. Ảnh sai nhân vật → vẽ lại, không chữa hậu kỳ. |
| 5 | **Image-to-video** | Flow Veo 3.1 Fast (phương án A). Kling = phương án B nếu Veo drift. | **6–8 clip/tập**, chỉ cho: (a) hook 5 giây mở đầu, (b) 2–3 hành động then chốt, (c) khoảnh khắc 10% rợn thật, (d) kết. | Mỗi clip duyệt: nhân vật đúng master? Nếu không → dùng ảnh tĩnh, không render lại quá 2 lần. |
| 6 | **Âm thanh** | Agent mix; ACE-Step sinh nhạc theo hồi; thư viện N4 | 3 lớp: (1) room tone liên tục, (2) foley theo hành động, (3) nhạc bed theo hồi (chậm → căng → **im** → bùng). **Cắt nhạc hẳn trước khoảnh khắc rợn.** | Tiếng ọc điếu cày mở tập. Loudnorm -14 LUFS, true peak ≤ -1 dBTP, kiểm sau mix. |
| 7 | **Dựng Remotion** | Agent code + render; user duyệt rough cut | Rig host nhép amplitude + biểu cảm preset. Ảnh tĩnh dùng Ken Burns **có động cơ** (đẩy vào = tiết lộ, kéo ra = kết beat, giữ yên = căng thẳng có chủ đích). Clip i2v chèn tại beat. Sub, pop chữ tiết chế. | Ken Burns giữ vai minh họa. Host rig giữ vai "người kể sống". Clip i2v giữ vai "cảnh phim". |
| 8 | **Short** | Agent cắt + viết hook; user duyệt | 5 short/tập: 3 cắt từ long (beat đứng riêng được, viết lại hook + kết), 2 short hook riêng (micro-story dùng rig + 1–2 ảnh). Dựng dọc. | Nếu tập chỉ có 3 beat đáng cắt → 3 short + 2 hook. Không ép. |
| 9 | **Đóng gói** | Agent: 3 phương án thumbnail + 3 tiêu đề; user chọn | Test & Compare thumbnail trên YouTube nếu có. Tiêu đề: câu hỏi/conflict cụ thể, không generic. | Thumbnail + tiêu đề là **bước quan trọng ngang sản xuất**. CTR 1,16% = chết ở cửa. |
| 10 | **Đăng** | User duyệt và đăng | Short đăng trước (tạo funnel → long). Long đăng sau 2–3 ngày. | Lịch 19:00 giờ VN (Asia/Ho_Chi_Minh). |

**Vai trò ảnh tĩnh + Ken Burns:** ~45–50% thời lượng. Chỉ làm minh họa câu chuyện. Mỗi chuyển động phải có lý do kể chuyện. Cảnh rợn có thể đứng yên 6–8 giây có chủ đích (kèm âm thanh). Không parallax tự động toàn bộ. Depth Anything Small chỉ cho 2–3 cảnh đắt nhất cần tách lớp.

**Comment livestream giả: BỎ.** Lý do: (1) trông rẻ, (2) rủi ro "inauthentic interaction" theo chính sách YouTube, (3) chiếm không gian màn hình vô ích.

---

## D. Định dạng

**LONG: "Ma Nó ngồi kể + minh họa"** — podcast hoạt hình giới hạn. Không phải phim hoạt hình. Rig host là người kể xuyên suốt, minh họa là cảnh trong câu chuyện.
- 7–9 phút, do chuyện quyết. Tập nào chỉ đủ 5–6 phút thì dừng ở đó.
- Nhịp đăng: **1 long/tuần** khi pipeline ổn. Pilot xong mới bắt nhịp.

**SHORT: 5/tập, không phải 7, không phải 3.**
- 3 cắt từ long: beat tự đứng được, hook + kết viết lại.
- 2 hook riêng: micro-story, rig host + 1–2 ảnh, dùng làm bait kéo người xem sang long.
- Đăng short trước long 2–3 ngày. Short là **kênh phân phối chính** cho giai đoạn 0–1.000 sub.
- Lý do không giữ 7: pipeline mới tốn thời gian hơn. 5 short đã đủ feed hàng ngày (1 long + 5 short = 6 video/tuần).

**98 kịch bản: không render hàng loạt.**
- Chọn 12–15 tập mạnh nhất (premise độc, twist rõ, chi tiết dân gian thú vị) làm Season 1.
- Phần còn lại là nguyên liệu thô, biên tập lại khi cần.
- Mỗi tập PHẢI khác ở: premise, cấu trúc beat, nhân vật phụ, địa danh, kiểu twist. Nếu 5 tập liên tiếp đều là "ai đó vào nhà hoang → gặp ma → chạy" thì chính sách inauthentic content có cơ sở.

---

## E. Chi phí và thời gian: 1 tập 9 phút

| Hạng mục | Ước tính | Giả định |
|---|---|---|
| Veo Fast clip | 7 clip × 20 credit × hệ số làm lại 2 = **280 credit** | Giá brief: 20 credit/clip Fast. Hệ số 2 = trung bình 1 lần render lại/clip. |
| Veo Fast (tháng) | Gói Pro 1.000 credit → đủ **~3 tập/tháng** | Chừa ~150 credit cho thử nghiệm |
| Keyframe | 20 ảnh × Nano Banana/Gemini Image | Nằm trong gói Gemini, không tính credit riêng nếu dùng API Gemini Pro. Nếu dùng Flow: 20 × 1 credit = 20 credit `[cần verify]` |
| Google AI Pro | ~$20/tháng | `[cần verify trên tài khoản]` |
| ElevenLabs (nếu dùng) | Starter $5/tháng (~30k char); 1 tập ~8–10k char | `[cần verify]`. = $0 nếu user tự thu hoặc dùng Gemini TTS |
| ACE-Step nhạc | $0, chạy local | |
| Freesound SFX | $0, CC0 | |
| **Tổng tiền/tháng** | **$20–25** (không ElevenLabs) hoặc **$25–30** (có ElevenLabs) | Không cần Ultra. Không dùng Quality. |
| **Giờ user/tập** | **4–5 giờ** khi pipeline ổn định: duyệt kịch bản (30′), duyệt ảnh (30′), thu/chọn giọng (30–60′), duyệt clip i2v (30′), nghe mix âm (20′), duyệt rough cut (30′), thumbnail (20′), đăng (10′) | Pilot đầu: **6–8 giờ** (bao gồm setup rig, test giọng, học pipeline) |
| Token Claude | ~80–120k/tập: kịch bản (40–60k) + 2 vòng sửa (20–30k) + metadata (10–20k). SPEC giao codex. | Gói Pro $20/tháng; 3 tập/tháng = 240–360k token/tháng, trong capacity |

---

## F. Pilot: 75 giây mở đầu P01 Ma Lai

**A** = v4.4 hiện tại, cùng đoạn.
**B** = quy trình mới: rig host + keyframe bảng màu + 1–2 clip Veo + mix âm 3 lớp.
Cùng lời thoại, cùng thời lượng, cùng mức âm.

| Tiêu chí | Cách đo | Đạt khi |
|---|---|---|
| **Nhân vật đúng** | User chấm đạt/không từng shot | Ma Nó 100% đúng (rig = tự động đúng). 0 người sống da tái. Ghi tỷ lệ clip Veo bị bỏ. |
| **Hết slideshow** | Đếm: bao nhiêu giây ảnh đứng yên **không có lý do kể chuyện** | B: 0 giây đứng yên vô cớ. Cảnh đứng yên có chủ đích (cue rợn) được phép ≤ 8 s nếu có âm thanh đi kèm. |
| **Dễ xem** | User xem mù (file đặt tên random). Đánh dấu timestamp gây khó chịu. | B có ít timestamp khó chịu hơn A. Không có frame nhức mắt. |
| **Âm thanh** | Đo loudness ffmpeg; user nghe tai nghe | -14 LUFS ±1, true peak ≤ -1 dBTP. Có ≥1 khoảng im trước beat rợn. User thấy "rợn hơn A" ở đoạn tương ứng. |
| **Giọng** | Test mù 3 phương án cho cùng 30″ đầu: (1) user tự thu, (2) VieNeu best, (3) Gemini TTS. Nếu user không muốn thu: 2 phương án. | User chọn 1 phương án và chấm ≥ 4/5 "hợp vai". |
| **Tổng thể** | User xem A rồi B (thứ tự random), chấm: "Bản nào tôi muốn xem tiếp?" | User chọn B. Nếu chọn A hoặc hòa → dừng, chẩn đoán lại trước khi mở rộng. |
| **Chi phí** | Log credit, giờ, số lần render lại | ≤ 150 credit. User ≤ 4 giờ cho pilot đầu (bao gồm setup rig). |

**Không cần 5 người ngoài.** Dự án một người, pilot đầu tiên: user tự chấm đủ để quyết có đi tiếp hay không. Muốn tín hiệu thật → đăng bản B dưới dạng short sau khi duyệt, so 48h với 4 short Ma Lai hiện có.

---

## G. Rủi ro

| Mức | Rủi ro | Cách xử lý |
|---|---|---|
| 🔴 | **Inauthentic content** — 98 tập kể chuyện bằng ảnh AI, cùng template | Biên tập lại từng tập (không render hàng loạt). Giọng có cá tính (người thật hoặc TTS thiết kế riêng). Chi tiết dân gian có nguồn. Comment livestream giả → **bỏ**. Rig host tự làm = "original creative work." Giữ bằng chứng quy trình biên tập. |
| 🔴 | **Đổ tiền làm long khi không ai thấy** — 14 impression | Sửa thumbnail + tiêu đề **song song** với pilot. Short đăng trước, funnel sang long. Không scale long trước khi long đạt ≥ 1.000 impression. |
| 🟠 | **Credit Veo cháy** | Trần 300 credit/tập (kể cả render lại). Veo drift → dùng ảnh tĩnh, không ép. 7 clip/tập × 2 lần × 20 = 280 credit, vừa trần. |
| 🟠 | **Drift nhân vật ở clip i2v** | Host = rig, không drift. Chỉ 6–8 clip minh họa có rủi ro. Duyệt từng clip; clip sai → thay bằng keyframe tĩnh + Ken Burns. |
| 🟡 | **Phụ thuộc tài khoản Google** | Rig, âm thanh, Remotion, ACE-Step đều local. Mất Flow → mất 10–15% thời lượng clip, thay bằng ảnh tĩnh. Pipeline không chết. |
| 🟡 | **Giá/tính năng thay đổi** | Kiểm credit + Ingredients trên tài khoản thật TRƯỚC pilot. Không giả định. |
| 🟡 | **Giọng người thật khó** | "Cụ già 500 tuổi châm biếm" là vai khó. Nếu user thu mà không hợp → test mù sẽ cho thấy, chuyển sang TTS được thiết kế, không mất gì. |

---

## H. Tổng kết: AGY khác gì CODEX và CLAUDE-B

| Điểm | CODEX | CLAUDE-B | AGY |
|---|---|---|---|
| Rig Ma Nó | ❌ Không đề cập | ✅ Đề xuất, nhưng hứa lip-sync phoneme | ✅ Giữ rig, scope lại: 3 miệng amplitude, không phoneme |
| Phân phối | Gọi "mẫu nhỏ" rồi bỏ qua | Xếp #2, nói sửa thumbnail | **Xếp #1** — không ai thấy video thì chất lượng vô nghĩa. Short-first. |
| Kiến trúc SPEC | ❌ Không chạm | Nói builder có vấn đề, chưa đi sâu | **Gọi tên**: SPEC gắn hình theo câu, không theo beat. Chuyển sang beat-based timeline. |
| Short | Viết lại hook, giữ 7 | Cắt xuống 3 | **5**: 3 cắt + 2 hook riêng. Không cắt kênh phân phối đang hoạt động. |
| Âm thanh | Xếp #6 | Xếp cao, thiết kế 3 lớp | **Xếp #4**, giữ thiết kế 3 lớp + khoảng im trước rợn. Thêm: tiếng ọc điếu cày = audio logo. |
| Chi phí | Bảng trống | $20–45, [!assumption] | **$20–30**, giả định gắn rõ, giờ user 4–5h (không lạc quan giả) |
| 98 tập | Nói cần khác biệt | Nói biên tập lại | **Chọn 12–15 tập Season 1**, phần còn lại là nguyên liệu, không phải pipeline sẵn sàng |
| Pilot | 5 người ngoài chấm | ffmpeg + WCAG | **User chấm mù đủ cho pilot 1.** WCAG cargo cult → bỏ. Đo = timestamp khó chịu + "muốn xem tiếp?" |
| Cảnh đứng yên | Không đề cập | Cấm > 4s | **Cho phép 6–8s nếu có lý do kinh dị** (im + foley = kỹ thuật genre) |
| Comment livestream | Không đề cập | Bỏ | **Bỏ** — rẻ tiền + rủi ro inauthentic |

---

## Next steps

1. **User xác nhận gói Google** (Pro/Ultra/Free?) và số credit Flow thực tế.
2. **Chọn 12–15 tập Season 1** từ kho P01–P98: user đọc premise, chọn tập mạnh.
3. **Dựng rig Ma Nó** trên Remotion: tách lớp + 3 miệng + chớp mắt + khói. Agent làm, user duyệt.
4. **Test mù giọng**: 30 giây, 2–3 phương án.
5. **Pilot A/B 75 giây P01** theo bảng F.
6. Sửa thumbnail + tiêu đề P01–P04 song song.
7. User duyệt → quyết có đi tiếp hay chẩn đoán lại.
