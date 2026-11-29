# Synthesis: quy trình mới cho Ma Nó Kể (28/11/2026 10:45 +07)

Debate 2 vòng giữa codex, claude-b và agy. Nguồn: `brief.md`, `transcript.md`; bản chốt đầy đủ nhất ở `r2-agy.md`.

## Ba bên đồng thuận
1. **Gốc rễ không nằm ở kỹ xảo** mà ở cách tổ chức quy trình:
   - Kịch bản 3–4 phút bị kéo dài thành 9 phút.
   - SPEC gắn hình theo **từng câu thoại**, không theo beat. Hậu quả: khoảng 34 ảnh bị lặp, hình đổi vụn mà câu chuyện thì chưa sang beat mới.
   - Ma Nó bị AI vẽ lại ở mỗi cảnh nên drift.
   - Âm thanh không được thiết kế.
2. **Đổi định dạng LONG sang "Ma Nó ngồi kể + minh họa"** (podcast hoạt hình giới hạn), không làm phim hoạt hình. Dài 6–9 phút tùy câu chuyện.
3. **Rig Ma Nó một lần, không bao giờ để AI vẽ lại.**
   - Tách lớp từ ảnh master, inpaint các phần bị che.
   - 3 trạng thái miệng chạy theo biên độ giọng, mắt chớp, khói điếu cày.
   - 6–8 preset biểu cảm trong Remotion.
   - Nếu tách lớp xấu thì giảm scope: chỉ chớp mắt và khói.
4. **Hình theo beat.** Mỗi tập 18–22 keyframe mới, không ảnh nào lặp. Pop chữ chỉ dùng cho từ khóa. **Bỏ comment livestream giả.**
5. **Chuyển động phải có động cơ.**
   - Ken Burns: đẩy vào khi tiết lộ, kéo ra khi kết beat.
   - Cảnh đứng yên có chủ đích được phép kéo 6–8 giây nếu có cue âm thanh.
   - Không phủ kỹ xảo đều cả video. Bài học v4.3: phủ đều gây nhức mắt.
6. **Âm thanh 3 lớp:** room tone liên tục, foley theo hành động, nhạc bed theo hồi (chậm → căng → **im hẳn** trước beat rợn → bùng). Tiếng ọc điếu cày làm audio logo. Đây là đòn bẩy rẻ nhất.
7. **Màu da người sống, 3 lớp chặn:** cấm từ "pale/ghostly" trong prompt người sống, dùng ảnh reference người sống chiếu sáng ấm, và script QC đo hue/saturation vùng da. Không đưa mã hex vào prompt vì model không tuân theo.
8. **Veo không mặc định có trong pipeline.** Phải thắng ở bài xem mù B1 (không Veo) vs B2 (có Veo).
   - Nếu thắng: 4–6 clip/tập (5–10% thời lượng), Veo 3.1 Fast, tắt audio, giữ style 2D, trần 200 credit/tập.
9. **Giọng Ma Nó:** người thật nếu user chịu thu. Nếu không, nghe mù Gemini TTS vs VieNeu. ElevenLabs chỉ thêm khi đã verify giá và chất lượng tiếng Việt. Cosine chỉ dùng để lọc lỗi rõ.
10. **Short:** tối đa 5 short/tập, có cổng chất lượng: short nào không có premise và payoff riêng thì không đăng.
11. **Season 1 chỉ 12–15 tập** chọn lọc, biên tập từng tập, không render hàng loạt 98 tập. Đây là cách giảm rủi ro "inauthentic content".
12. **Đóng gói làm song song:** làm 3 thumbnail và 3 tiêu đề cho P01–P04 (CTR 1,16%, P01-LONG 14 impression). Gắn Related video từ short sang long và đo click-through.
13. Codex sinh SPEC/timeline để tiết kiệm token Claude. Kịch bản viết trong phiên riêng, vì chỗ nghẽn là khung 5 giờ.

## Pilot
- **Pilot 0 (0 credit, khoảng 3 giờ):** prototype rig Ma Nó, rồi làm 1 short Ma Lai mới với rig, 2 keyframe style mới và âm 3 lớp.
  - Đăng khi user duyệt, so 48 giờ với 4 short cũ (viewed vs swiped, % thời lượng xem).
- **Pilot 1:** 75 giây đầu P01, ba bản A (v4.4), B1 (rig + keyframe mới + âm, không Veo), B2 (B1 + 3–4 clip Veo Fast).
  - User xem mù, đánh dấu những timestamp gây khó chịu, rồi trả lời "muốn xem tiếp bản nào".
  - Đạt khi: Ma Nó đúng 100%, không người sống nào da tái, không có giây đứng yên vô cớ, -14 LUFS ±1, có ít nhất 1 khoảng im trước beat rợn.
  - B2 phải thắng rõ B1 thì mới dùng Veo.
- Đo giờ tổng, tính cả rig. Trần 160 credit.

## Chi phí và thời gian (giả định, cần verify trên tài khoản)
- Tiền phát sinh: $0–25/tháng, không cần gói Ultra. Veo tốn 0 credit nếu B2 thua, khoảng 800 credit/tháng nếu B2 thắng (gói Pro có 1.000).
- Giờ user: dựng nền một lần 5–8 giờ. Sau đó khoảng 6,5–8 giờ/tuần cho 1 long, 5 short và thu giọng.
  - Nếu chỉ có 3–4 giờ/tuần thì làm 1 long + 3 short mỗi 2 tuần.

## Còn bất đồng
- Khung kịch bản:
  - claude-b muốn cứng: hook 20 giây, câu hỏi treo mỗi 90 giây, đảo chiều giữa tập, rợn ở 70–80%.
  - agy muốn linh hoạt: mỗi 60–120 giây có một sự kiện, Ma Nó có stake trong chuyện, đặt beat rợn theo từng chuyện.
- Số clip Veo trong pilot: codex 1–2, agy 3–4.
- Ước giờ user/tuần: codex 4–5, claude-b 5,5–7, agy 6,5–8.
- Codex né đưa số liệu ở hầu hết các mục.

## Cần user
1. Đang dùng gói Google nào (Free/Pro/Ultra) và còn bao nhiêu credit Flow.
2. Có chịu tự thu giọng Ma Nó không.
3. Mỗi tuần có bao nhiêu giờ.
4. Duyệt cho làm Pilot 0.
