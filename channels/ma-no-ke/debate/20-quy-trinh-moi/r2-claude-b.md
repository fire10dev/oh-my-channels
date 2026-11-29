**Tóm tắt vừa làm:**
- Đọc brief, 3 lượt Vòng 1 và lượt Vòng 2 của CODEX. Phản biện từng bên, kể cả bản Vòng 1 của chính tôi, rồi chốt bản cập nhật đủ 7 mục.
- Không chạy lệnh, không sửa file. Mọi giá dịch vụ đều là giả định chưa kiểm trên tài khoản.

**Giải thích kết quả:**

## Khuyến nghị cuối, đọc trong 30 giây
1. **Làm rig Ma Nó trước, chưa đụng LONG.** Rig không tốn credit. Áp nó ngay vào short, vì short là chỗ duy nhất đang có người xem và YouTube Studio đo được kết quả.
2. **LONG làm theo dạng "Ma Nó kể + minh họa".** Hình đi theo beat câu chuyện, không theo từng câu thoại. Âm thanh thiết kế ba lớp. Bỏ comment livestream giả.
3. **Veo phải chứng minh nó đáng tiền** bằng một biến thể pilot riêng, không mặc định có trong pipeline.
4. **Giọng Ma Nó:** người thật nếu user chịu thu. Nếu không thu, chọn giữa Gemini TTS và VieNeu bằng nghe mù.

---

## A. Phản biện

### CODEX (Vòng 2)
- **Thành trọng tài, thôi là người tranh luận.** Lượt này chủ yếu tóm tắt hai bên kia rồi thêm chữ "giả định" vào mọi con số. Kết quả: không chốt giọng, không chốt tỷ lệ clip, không chốt quota short, không ước token. User hỏi "đổi ra sao cho ngon"; trả lời "quyết sau pilot" cho mọi thứ là đẩy việc lại cho user.
- **Xếp "kịch bản và nhịp" #1 nhưng không đưa cách sửa kịch bản nào.** Chỉ nói "chưa biết bản 9 phút có đủ diễn biến". Mục C.1 bên dưới đưa khung cụ thể.
- **Ngưỡng "tối đa 4 giờ cho pilot, không tính dựng rig"** khiến con số giờ trông đẹp nhưng sai. Rig là việc lớn nhất của pilot, cần ghi giờ thật.
- **Giữ của CODEX:** rig cần prototype trước khi hứa, nếu tách lớp xấu thì giảm scope. Impression ít thì chưa đủ để thay chẩn đoán chất lượng. Không ép quota short.

### AGY (Vòng 1)
- **Mã hex da trong prompt là độ chính xác giả.** Model ảnh không tuân theo `#D4A574` trong prompt. Tôi đề xuất bảng màu ở Vòng 1, AGY biến nó thành mã hex, và cả hai đều sai cách làm. Đòn bẩy thật:
  - bỏ hẳn từ "ma mị/pale" khỏi phần style chung;
  - đưa ảnh reference một người sống được chiếu sáng ấm;
  - QC bằng script đo hue/saturation vùng da trên ảnh người sống, có ngưỡng.
- **Nhầm gói Gemini với Gemini API.** Câu "không tính credit riêng nếu dùng API Gemini Pro" sai: gói tiêu dùng và API tính tiền riêng.
- **Câu "token trong capacity gói Pro" sai mô hình.** Gói Pro bị giới hạn theo khung 5 giờ, không theo tổng token mỗi tháng. Chỗ nghẽn thật là một phiên viết kịch bản dài làm cạn một khung 5 giờ.
- **"Short funnel sang long" là giả định, không phải cơ chế.** Người xem short rất ít khi bấm sang long `[!assumption]`. Muốn biết thì gắn "Related video" từ short sang long và đo lượt click trong Studio. Đừng thiết kế cả lịch đăng dựa trên giả định này.
- **Giờ user 4–5 giờ/tập chưa tính 5 short.** Mỗi short phải viết lại hook, dựng dọc và duyệt. Tính đủ thì khoảng 6–7 giờ cho mỗi tuần sản xuất.
- **"Rig tự làm = original creative work"** nói quá. Không ai bảo đảm được quyết định của đội xét duyệt YPP.
- **Bỏ sót chi tiết kỹ thuật lớn nhất của rig:** tách lớp từ ảnh phẳng thì phần bị che (thân sau tay, phần dưới nón) bị thủng. Cần inpaint một lần cho từng vùng hở, user duyệt một lần. Đây mới là chỗ tốn công, không phải miệng.
- **Giữ của AGY:**
  - Ba trạng thái miệng theo amplitude, không lip-sync theo phoneme. Tôi rút lại lời hứa phoneme ở Vòng 1.
  - Cảnh đứng yên 6–8 giây có lý do kinh dị là hợp lệ. Tôi rút lại quy tắc "không quá 4 giây".
  - WCAG không đo được độ dễ chịu. Tôi rút lại tiêu chí này.
  - Chọn Season 1 khoảng 12–15 tập, không render hàng loạt 98 tập.
  - Gọi đúng tên lỗi: SPEC gắn hình theo câu.

### Chính tôi (CLAUDE-B Vòng 1)
- Sai ba chỗ đã kể trên: lip-sync phoneme, quy tắc 4 giây, WCAG. Ước 2–3 giờ/tập quá lạc quan.
- "3 short/tập": tôi chuyển sang **trần 5 short, có cổng chất lượng** (mục D).

### Lỗi chung của cả ba pilot
- **Biến thể B đổi 4 biến cùng lúc** (rig, keyframe, Veo, âm thanh). Nếu B thắng, user vẫn không biết Veo có đáng tiền không, mà đó là quyết định chi phí lớn nhất.
- Remotion cho phép bật/tắt từng lớp mà không tốn thêm credit, nên phải chia B thành các biến thể nhỏ (mục F).
- **Veo trên ảnh 2D** có nguy cơ kéo style sang kiểu 3D bóng bẩy và tự sinh audio `[!assumption]`. Phải tắt audio của Veo và đưa "giữ style 2D" vào tiêu chí loại clip.

---

## B. 1. Chẩn đoán gốc rễ (bản chốt)

| # | Gốc rễ | Bằng chứng | Đòn bẩy |
|---|---|---|---|
| 1 | **Kịch bản 3–4 phút bị kéo lên 9 phút, hình gắn theo câu** | 34 ảnh lặp lại; v4.3 rối mắt | Viết lại theo beat; hình theo beat |
| 2 | **Host là ảnh tĩnh, mỗi cảnh AI vẽ lại** | Muse thất bại 2 vòng; Ma Nó có mặt ở cả 98 tập | Rig một lần |
| 3 | **Âm thanh không được thiết kế** | 4 bài nhạc dùng chung; bible "rợn ở ý" | Room tone, foley, khoảng lặng |
| 4 | **Ảnh minh họa: style ma lan sang người sống** | Người sống da tái | Tách style, QC hue da |
| 5 | **Giọng TTS máy, chọn bằng cosine** | Score 0,68; "nghe máy" | Người thật hoặc chọn bằng nghe mù |
| 6 | **Đóng gói** | CTR 1,16%, P01-LONG 14 impression | Làm song song; mẫu còn nhỏ, chưa phải gốc đã xác nhận |
| 7 | **Kỹ xảo phủ đều, không có động cơ** | v4.3 nhức mắt, v4.4 nhạt | Chỉ dùng chuyển động có lý do |

Bất đồng còn lại: AGY xếp phân phối #1. CODEX và tôi xếp thấp hơn vì 14 impression chưa tách được lỗi gói hay lỗi nội dung.

---

## C. 2. Quy trình mới

### Dựng nền, một lần
| Bước | Tool · ai làm | Đầu vào → đầu ra | Khóa nhất quán |
|---|---|---|---|
| N1 Rig | Agent tách lớp; Gemini edit inpaint vùng bị che; user duyệt **một lần** | Ảnh master → lớp PNG: thân+tủ thờ, tay+điếu cày, nón, mắt ×3, miệng ×3 | Ma Nó không bao giờ được AI vẽ lại |
| N2 Preset | Remotion | 6–8 preset: kể, cười rung, cúi thì thào, giật mình, rít điếu, nhìn ngang | Biến thể = tổ hợp lớp + transform |
| N3 Style người sống | Agent lập template prompt + ảnh reference ấm; script QC hue da | Template + ngưỡng QC | Cấm từ ghost/pale trong style chung |
| N4 Thư viện âm | Freesound CC0 + ACE-Step | ~30 âm nền; tiếng ọc điếu cày làm audio logo | License vào `LICENSES.csv` |
| N5 Template | Agent viết code Remotion | Layout host + minh họa + sub; bỏ comment giả; pop chữ chỉ cho từ khóa | Mọi tập cùng một "look" |

### Mỗi tập
| # | Bước | Tool · ai làm | Đầu ra |
|---|---|---|---|
| 1 | Biên tập kịch bản | Claude; user duyệt | Khung cố định: **lời hứa trong 20 giây đầu**; mở một câu hỏi treo khoảng mỗi 90 giây; đảo chiều ở giữa tập; một khoảnh khắc rợn thật đặt ở 70–80%; Ma Nó có quyền lợi riêng trong chuyện (không chỉ đứng ngoài kể). Ít nhất 2 chi tiết dân gian có nguồn. Thời lượng do chuyện quyết. |
| 2 | Timeline theo beat | **codex** sinh SPEC mới | 18–22 beat, mỗi beat ghi `host` / `still` / `host+still` / `i2v` |
| 3 | Giọng | Ma Nó: người thật hoặc phương án thắng test mù; vai phụ: VieNeu nếu đạt | WAV thoại tách theo vai; cosine chỉ dùng lọc lỗi < 0,6 |
| 4 | Keyframe | Gemini/Nano Banana + reference; Muse dự phòng | Ảnh mới, 0 ảnh lặp; QC hue da tự động rồi user duyệt |
| 5 | Image-to-video | Flow Veo 3.1 Fast; tắt audio | **Chỉ dùng nếu pilot B2 thắng B1.** Nếu dùng: 4–6 clip/tập (~5–10% thời lượng) cho hook, hành động then chốt, khoảnh khắc rợn. Mỗi clip render lại tối đa 1 lần, drift thì thay bằng still |
| 6 | Âm thanh | Agent; ACE-Step nhạc theo hồi | Room tone liên tục, foley theo hành động, nhạc chậm → căng → **im** → bùng. -14 LUFS, true peak ≤ -1 dBTP |
| 7 | Dựng | Remotion | Host rig nhép amplitude; ảnh tĩnh dùng Ken Burns có động cơ hoặc đứng yên có chủ đích; sub |
| 8 | Short | Agent cắt + viết hook; user duyệt | Xem mục D |
| 9 | Đóng gói + đăng | Agent soạn 3 thumbnail + 3 tiêu đề; **user duyệt và đăng** | Test & Compare; 19:00 Asia/Ho_Chi_Minh |

- **Ảnh tĩnh + Ken Burns:** giữ khoảng 45–55% thời lượng, chỉ làm minh họa. Ảnh đứng yên được phép khi có lý do kể chuyện.
- **Phân bổ thời lượng:** host khoảng 35–40%. Clip i2v 0–10%, tùy kết quả pilot.
- **Remotion:** giữ vai trò trung tâm (rig, timeline theo beat, sub, mix). Bỏ kiểu builder "mỗi câu thoại là một sự kiện hình".

---

## D. 3. Định dạng
- **LONG:** dạng "Ma Nó ngồi kể + minh họa", hoạt hình giới hạn. Không làm phim hoạt hình 9 phút. Dài 6–9 phút tùy chuyện. Nhịp 1 long/tuần, chỉ bắt đầu sau khi pilot đạt.
- **SHORT:** trần 5 short/tập, có cổng chất lượng. Short nào không có premise và payoff riêng thì không đăng.
  - Tối đa 3 short cắt từ long, viết lại hook.
  - 2 short micro-story riêng, dùng rig host.
  - Trong 4 tuần đầu, short là sản phẩm chính vì đây là nơi đo được ngay.
- **98 kịch bản:** chọn Season 1 khoảng 12–15 tập. Phần còn lại là nguyên liệu thô.

## E. 4. Chi phí và thời gian (mỗi tuần: 1 long khoảng 9 phút + tối đa 5 short)

| Hạng mục | Ước tính | Nhãn |
|---|---|---|
| Veo Fast | 0 credit nếu B2 thua; nếu thắng: 5 clip × 20 × 2 lần = **200 credit/tập**, gói Pro đủ khoảng 4 tập/tháng | Giá lấy từ brief; cần kiểm trên tài khoản |
| Google AI Pro | ~$20/tháng, bằng $0 nếu user đã có gói | `[!assumption]` |
| TTS trả phí | $0 nếu tự thu hoặc dùng Gemini TTS / VieNeu; ElevenLabs chỉ thêm sau khi nghe thử | `[!assumption]` |
| **Tổng** | **$0–20/tháng phát sinh thêm** | Không cần Ultra, không dùng Quality |
| Giờ user | Dựng nền: 4–6 giờ (chủ yếu duyệt rig và inpaint). Mỗi tuần: **long 4–5 giờ + short 1,5–2 giờ** (+1 giờ nếu tự thu giọng) | Ghi giờ thật ở pilot |
| Token Claude | Kịch bản + 2 vòng sửa khoảng 60–100k/tập; SPEC, timeline, code giao codex. Rủi ro thật là cạn khung 5 giờ, nên viết kịch bản trong một phiên riêng | Ước lượng |

## F. 5. Pilot: hai tầng, tách biến

**Pilot 0: rig áp vào short (0 credit).**
- Dựng rig, làm 1 short Ma Lai mới: host rig + 2 ảnh + âm ba lớp.
- Đo trong YouTube Studio, so với trung bình của 4 short Ma Lai cũ: tỷ lệ "Viewed vs swiped away" và % thời lượng xem trung bình.
- Chỉ là tín hiệu, không phải bằng chứng. Đăng cần user duyệt.

**Pilot 1: 75 giây đầu P01-LONG, 3 biến thể, cùng lời thoại.**

| Bản | Nội dung |
|---|---|
| A | v4.4 |
| B1 | Rig + keyframe mới + âm ba lớp, **không Veo** |
| B2 | B1 + 2 clip Veo Fast |

| Tiêu chí | Cách đo | Đạt khi |
|---|---|---|
| Nhân vật | User chấm đạt/không từng shot; script QC hue da | Ma Nó 100% đúng; 0 người sống da tái; clip Veo giữ style 2D |
| Slideshow | Đếm giây đứng yên **không có lý do** | B: 0 giây |
| Khó chịu | User xem mù, file đặt tên ngẫu nhiên, đánh dấu giây khó chịu hoặc muốn tua | B ít điểm đánh dấu hơn A |
| Âm | ffmpeg loudnorm; nghe bằng tai nghe | -14 ±1 LUFS, TP ≤ -1; có khoảng lặng trước beat rợn |
| Giọng | Test mù 30 giây: tự thu / Gemini TTS / VieNeu | Một phương án đạt ≥ 4/5 "hợp vai" |
| **Veo có đáng tiền không** | User xem mù B1 và B2 | B2 phải thắng rõ. Hòa thì bỏ Veo khỏi pipeline |
| Tổng | "Muốn xem tiếp bản nào?" | B1 hoặc B2 thắng A. Nếu thua → dừng, chẩn đoán lại |
| Chi phí | Log credit, số lần render, giờ (**gồm cả rig**) | ≤ 80 credit; ghi riêng giờ setup |

## G. 6. Rủi ro
- 🔴 **Inauthentic content:** nhân vật rig, giọng có cá tính, chi tiết dân gian có nguồn, bỏ comment giả, biên tập từng tập. Không gì trong số này bảo đảm được YPP. Chỉ giảm được rủi ro.
- 🔴 **Đầu tư LONG khi chưa có phân phối:** đó là lý do làm Pilot 0 trên short trước. Sửa thumbnail và tiêu đề P01–P04 song song.
- 🟠 **Rig tách lớp xấu:** làm prototype một buổi. Nếu viền hoặc inpaint lộ, giảm xuống chỉ chớp mắt, khói và nghiêng nón.
- 🟠 **Veo drift style hoặc cháy credit:** nằm sau cổng B2; trần 80 credit cho pilot, 200 credit/tập.
- 🟡 **Phụ thuộc tài khoản:** rig, âm, Remotion đều chạy local. Mất Flow thì pipeline vẫn chạy.
- 🟡 **Giá và tính năng** (Ingredients, gói Pro so với Ultra): kiểm trên tài khoản trước Pilot 1.

## H. 7. Bất đồng còn lại

| Điểm | CODEX | AGY | CLAUDE-B (chốt) |
|---|---|---|---|
| Ưu tiên phân phối | Làm song song, chưa phải gốc | #1 | Song song; Pilot 0 trên short là cách kiểm |
| Veo | 1–2 clip pilot, tỷ lệ chưa chốt | 6–8 clip/tập | **Cổng B1 so với B2**; nếu dùng thì 4–6 clip |
| Short | Trần 5, không quota | 5 cố định | Trần 5 + cổng chất lượng |
| Giọng | Chưa chốt | Test mù | Ưu tiên người thật cho Ma Nó; TTS chọn bằng test mù |
| Token, USD | Không định lượng | Có số, sai mô hình gói | Có số, ghi giả định; chỗ nghẽn là khung 5 giờ |
| Màu da | Prompt tách tông | Mã hex | Bỏ từ khóa ma khỏi style + QC hue bằng script |

🟡 Mọi giá, credit và mô tả chính sách YouTube trong bài lấy từ brief hoặc trí nhớ, chưa kiểm độc lập.

**Next steps:**
1. User xác nhận gói Google và số credit Flow thực tế (cần user).
2. Agent làm prototype rig Ma Nó từ ảnh master; user duyệt lớp và vùng inpaint.
3. Test mù giọng 30 giây; user quyết có tự thu không.
4. Pilot 0: 1 short có rig. **Đăng cần user duyệt.**
5. Pilot 1: A / B1 / B2, 75 giây P01; quyết Veo theo kết quả B1 so với B2.
6. Song song: 3 phương án thumbnail và tiêu đề cho P01–P04. **Đổi trên kênh cần user duyệt.**
