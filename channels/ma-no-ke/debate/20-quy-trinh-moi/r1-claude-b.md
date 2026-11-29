**Tóm tắt vừa làm:**
- Đọc brief và lượt Vòng 1 của CODEX. Phản biện CODEX, rồi đưa bản đề xuất đầy đủ theo 7 mục yêu cầu đầu ra.
- Không chạy lệnh, không sửa file. Giá dịch vụ trong bài lấy từ trí nhớ, chưa kiểm lại, nên gắn nhãn `[!assumption]`.

**Giải thích kết quả:**

## A. Phản biện CODEX

- **Bỏ sót hướng đáng giá nhất: làm Ma Nó thành nhân vật rig 2D cắt lớp, điều khiển bằng code.** Ma Nó chiếm khoảng 40% thời lượng màn hình, và nhân vật này xuất hiện lại ở cả 98 tập. Nếu làm rig một lần trong Remotion (các lớp PNG, mắt chớp, miệng nhép theo audio, khói điếu cày, nón nghiêng) thì:
  - Ma Nó nhất quán 100% vì máy không vẽ lại lần nào.
  - Không tốn credit.
  - Không phụ thuộc tài khoản Google hay Muse.
  
  CODEX lại đề xuất tạo Ma Nó bằng image-to-image cho từng cảnh. Muse đã thất bại hai lần đúng ở chỗ này.
- **Né con số, nên kế hoạch không dùng để quyết được.** Các câu "60–1.000 credit", "không thể đưa USD/tháng", "không thể dự báo token" không giúp user quyết gì. Có thể đưa con số kèm giả định để user kiểm lại. Mục D bên dưới làm việc đó.
- **Hiểu sai ý nghĩa số liệu.** P01-LONG chỉ có 14 lượt hiển thị, nghĩa là YouTube gần như chưa đưa video cho ai xem. Với 14 lượt hiển thị thì chất lượng hình không tác động được gì. Đây là vấn đề phân phối và đóng gói: kênh mới 27 sub, CTR 1,16%. CODEX gọi đó là "mẫu nhỏ" rồi bỏ qua. Hệ quả thực tế: đổ tiền làm long đẹp lúc này sẽ không ai thấy, trừ khi short kéo người sang và thumbnail/tiêu đề được sửa song song.
- **Xếp SFX cuối bảng và cho rằng "ít khả năng cứu" là sai với thể loại kinh dị.** Bible của kênh là "rợn ở ý", và ý rợn chủ yếu đi qua tai: tiếng tắc kè, mái ngói, gỗ kêu, và nhất là khoảng lặng. Âm thanh là đòn bẩy rẻ nhất, không tốn credit.
- **Không gọi tên lỗi trong cách builder hoạt động.** SPEC gắn ảnh, framing, pop chữ, sfx và comment cho từng câu thoại. Nhịp hình vì thế bị trói vào câu, không theo beat câu chuyện: mỗi câu là một "sự kiện" nên hình rối, mà ảnh thì vẫn đứng yên. Comment livestream giả cũng thêm cảm giác rẻ tiền, và có thể bị nhìn như tương tác giả.
- **Tiêu chí pilot không làm được với người làm một mình.** "Ít nhất 5 người ngoài nhóm chấm trung vị" là phi thực tế. Cần chỉ số đo bằng máy (ffmpeg) cộng với user xem mù.
- **Chưa xử lý nguyên nhân gây da tái.** Phong cách "ma mị" trong prompt lan sang mọi nhân vật. Cách sửa là bảng màu tách hẳn cho từng nhóm: người sống tông ấm, ma tông lạnh, có mã màu da cụ thể. Không cần thêm vòng image-to-image.
- **Chỗ CODEX đúng, tôi giữ lại:**
  - Không làm phim hoạt hình full 9 phút.
  - Image-to-video chỉ cho 25–40% số beat.
  - Chọn giọng bằng tai, không bằng cosine.
  - Short phải viết lại hook, không cắt cụt.
  - Không giả định gói tài khoản có Ingredients.
- **Chỗ brief sai:**
  - "Kỹ xảo hậu kỳ không cứu được": đúng một nửa. Ken Burns có động cơ (máy đẩy vào khi tiết lộ, kéo ra khi kết beat) vẫn hiệu quả. Hỏng là do phủ hiệu ứng lên toàn bộ video mà không có lý do kể chuyện.
  - Rủi ro YPP là chuyện tương lai: kênh còn rất xa ngưỡng 1.000 sub. Tuy vậy, nên thiết kế quy trình đúng ngay từ bây giờ.
  - 98 kịch bản viết hàng loạt chính là dáng "mass-produced" mà chính sách inauthentic content nhắm tới.

## B. Chẩn đoán gốc rễ (xếp theo mức ảnh hưởng)

| # | Gốc rễ | Biểu hiện |
|---|---|---|
| 1 | **Định dạng và nhịp:** kịch bản sinh ra cho 3–4 phút bị kéo lên 9 phút; nhịp hình gắn theo câu, không theo beat | Slideshow, lặp ảnh, rối mắt |
| 2 | **Đóng gói và phân phối:** CTR 1,16%, long chỉ 14 lượt hiển thị | Không ai thấy, dù video có đẹp |
| 3 | **Host là ảnh tĩnh:** "Ma Nó" là tài sản lặp lại nhiều nhất nhưng không cử động | Kênh thiếu "người kể sống" |
| 4 | **Hình minh họa:** chỉ ~34 ảnh, không có bảng màu nhân vật | Drift, da tái |
| 5 | **Âm thanh:** chưa có thiết kế âm trường, nhạc dùng chung | Không rợn; nhạc không hợp video dài |
| 6 | **Giọng:** TTS máy, chọn bản bằng cosine | Ma Nó thiếu cá tính |
| 7 | **Kỹ xảo:** phủ đều, không có động cơ | v4.3 nhức mắt, v4.4 nhạt |

## C. Quy trình mới

**Một lần (dựng nền, dùng cho cả 98 tập):**

| Bước | Tool · ai làm | Đầu vào → đầu ra | Khóa nhất quán |
|---|---|---|---|
| R1. Rig Ma Nó | Agent làm; user duyệt ảnh master | Ảnh master đã duyệt → tách lớp (thân, tay + điếu cày, nón). Mắt và 5–6 hình miệng vẽ bằng **SVG trong Remotion**, không bắt AI vẽ | Không bước nào tái sinh mặt bằng AI |
| R2. Bộ động tác host | Remotion: thở, chớp mắt, khói, cúi người, cười rung; kèm 3–5 clip Veo cho động tác khó (giật mình, rít điếu) | Thư viện loop | Clip Veo nào lệch master thì bỏ, thay bằng rig |
| R3. Bảng màu và bảng nhân vật | Agent; Nano Banana / Gemini Image để sửa ảnh có reference | Mã hex da người sống / ma, ánh sáng theo hồi; 2–4 nhân vật cố định cho mỗi tập | Mô tả nhân vật lặp nguyên văn trong prompt; tuyệt đối không có "pale" trong prompt người sống |
| R4. Thư viện âm | Agent; Freesound CC0 + ACE-Step local | Room tone nhà cổ, tắc kè, mưa trên mái ngói, gỗ kêu, chuông xa; **tiếng ọc điếu cày làm âm hiệu nhận diện** | Ghi license vào `LICENSES.csv` |

**Mỗi tập:**

| Bước | Tool · ai làm | Đầu vào → đầu ra |
|---|---|---|
| 1. Biên tập lại kịch bản kho | Claude | P-xx → bản 7–9 phút, beat sheet khoảng 20 beat, mỗi beat có một "lý do hình". Ít nhất 2 chi tiết dân gian thật, có nguồn |
| 2. Phân cảnh | **codex** sinh SPEC/timeline theo beat (không theo câu), để tiết kiệm token Claude | Beat sheet → shot list: host / ảnh tĩnh / image-to-video |
| 3. Giọng | Test mù 3 phương án ở pilot: user tự thu · ElevenLabs v3 (voice design "cụ già 500 tuổi") · Gemini TTS. VieNeu chỉ còn cho vai phụ nếu đạt | WAV thoại, tách theo nhân vật |
| 4. Keyframe | Nano Banana kèm ảnh reference + bảng màu; Muse chỉ làm dự phòng | 18–22 ảnh mới mỗi tập, không ảnh nào lặp |
| 5. Image-to-video | **Flow Veo 3.1 Fast**; Kling chỉ là phương án B nếu Veo drift | **8–10 clip mỗi tập (~10–15% thời lượng)**, chỉ cho: hook mở đầu, hành động then chốt, khoảnh khắc 10% rợn thật |
| 6. Dựng | Remotion | Host rig nhép miệng theo amplitude/phoneme; host thò đầu bình luận ở góc khung **thay cho comment livestream**; ảnh tĩnh chỉ dùng Ken Burns có động cơ; sub; mix |
| 7. Âm | Remotion + ffmpeg | Ba lớp: room tone liên tục, foley theo hành động, nhạc ACE-Step theo từng hồi. **Cắt nhạc hẳn trước khoảnh khắc rợn.** Loudnorm -14 LUFS, true peak ≤ -1 dBTP |
| 8. Đóng gói | Agent đưa 3 phương án thumbnail; user chọn và duyệt đăng | Dùng YouTube Test & Compare cho thumbnail |

**Ảnh tĩnh + Ken Burns:** giữ khoảng 45–50% thời lượng, chỉ làm minh họa, mỗi chuyển động phải có động cơ. Không dùng parallax tự động cho mọi cảnh. Chỉ tách lớp tay (Depth Anything Small) cho 3–4 cảnh đắt nhất.

**Phân bổ thời lượng màn hình:** host 35–40% · ảnh tĩnh 45–50% · image-to-video 10–15%.

## D. Định dạng

- **LONG:** dạng "Ma Nó ngồi trên nóc tủ thờ kể chuyện + minh họa", tức podcast hoạt hình giới hạn. Không làm "phim hoạt hình". Độ dài 7–9 phút, do câu chuyện quyết, không ép đủ 9 phút. Nhịp đăng 1 long/tuần.
- **SHORT:** 3 short mỗi tập, không phải 7. Dựng dọc từ rig host cộng 1–2 beat, hook viết riêng.
  - 7 short × 98 tập = 686 short gần giống nhau, đúng kiểu nội dung chính sách inauthentic content nhắm tới.
  - Short là thứ duy nhất đang có tín hiệu tốt, nên coi short là cửa vào cho long.

## E. Chi phí và thời gian cho một tập 9 phút

| Hạng mục | Ước tính | Nhãn |
|---|---|---|
| Veo Fast | 10 clip × 20 credit × hệ số làm lại 2,5 ≈ **500 credit** → gói Pro (1.000/tháng) đủ khoảng 2 tập/tháng, hoặc 4 tập nếu cắt còn 5 clip/tập | Giá credit lấy từ brief, cần verify trên tài khoản |
| Google AI Pro | ~$20/tháng | `[!assumption]` |
| ElevenLabs | Starter ~$5 hoặc Creator ~$22/tháng; một tập ~8k ký tự | `[!assumption]`; bằng $0 nếu user tự thu |
| Tổng tiền | **~$20–45/tháng** | Không cần gói Ultra ($250); không dùng Quality |
| Giờ user | Dựng nền: khoảng 4–6 giờ một lần. Mỗi tập: **2–3 giờ** (thêm khoảng 1 giờ nếu tự thu giọng) | Ước lượng |
| Token Claude | Khoảng 80–150k mỗi tập (kịch bản + 2 vòng sửa); SPEC giao codex | Ước lượng; đo lại ở pilot |

## F. Pilot: 75 giây đầu P01 Ma Lai

- **A** = v4.4, cùng đoạn đó. **B** = quy trình mới. Hai bản dùng cùng lời thoại.
- Tiêu chí:

| Tiêu chí | Cách đo | Đạt khi |
|---|---|---|
| Hết cảm giác slideshow | Script đếm cảnh: không có cảnh nào đứng yên > 4 s; số ảnh lặp | Không cảnh đứng yên > 4 s; 0 ảnh lặp |
| Không nhức mắt | ffmpeg `signalstats` YDIF; đếm nháy sáng | Tối đa 3 nháy/giây (ngưỡng WCAG 2.3.1); YDIF trung bình của B ≤ A × 1,5 |
| Nhân vật đúng | User chấm đạt/không từng shot | Ma Nó 100% đúng; 0 người sống bị da tái; ghi lại tỷ lệ clip bị bỏ |
| Giọng | Test mù 3 phương án, cùng một đoạn | User chọn được 1 phương án ≥ 4/5 |
| Âm thanh | Đo loudness; user nghe bằng tai nghe | -14 LUFS ±1, true peak ≤ -1 dBTP; có ít nhất một khoảng lặng ở khoảnh khắc rợn |
| Tổng thể | User xem mù (file đặt tên ngẫu nhiên), đánh dấu giây muốn tua | B có ít điểm muốn tua hơn A, và user chấm B "đạt" |
| Chi phí | Log credit và giờ | Tối đa 300 credit; user ≤ 3 giờ |
| Tín hiệu thật (tùy chọn) | Sau khi user duyệt: đăng bản dọc của B dưới dạng short, so 48 giờ với 4 short Ma Lai | Chỉ là tín hiệu, không phải bằng chứng |

## G. Rủi ro

- 🔴 **Inauthentic content:** nhân vật gốc, giọng người hoặc giọng được thiết kế riêng, và chi tiết dân gian có nguồn là cách phòng thủ tốt nhất. Đừng sản xuất 98 tập theo một khuôn; mỗi tập cần được biên tập lại.
- 🔴 **Đổ tiền làm long khi chưa có phân phối:** sửa thumbnail/tiêu đề song song; nhìn số liệu short trước khi mở rộng long.
- 🟠 **Credit:** đặt trần 500 credit/tập; Veo drift thì quay về ảnh tĩnh, không ép render lại.
- 🟠 **Drift ở image-to-video:** host không bị ảnh hưởng vì dùng rig; chỉ 8–10 clip có rủi ro và đều được kiểm từng clip.
- 🟡 **Phụ thuộc tài khoản:** rig, âm thanh và Remotion đều chạy local. Mất Flow thì chỉ mất 10–15% thời lượng là clip chuyển động.
- 🟡 **Giá và tính năng (Ingredients, gói Pro so với Ultra) chưa được verify** → kiểm trên tài khoản thật trước pilot.

**Next steps:**
1. User xác nhận gói Google đang dùng và số credit Flow thực tế.
2. Dựng rig Ma Nó trên Remotion từ ảnh master đã duyệt (agent làm; user duyệt).
3. Test mù giọng (3 phương án, cùng đoạn 30 giây); nếu chọn ElevenLabs thì user tự đăng ký.
4. Làm pilot A/B 75 giây theo bảng mục F.
5. Đăng short thử bản B: cần user duyệt.
