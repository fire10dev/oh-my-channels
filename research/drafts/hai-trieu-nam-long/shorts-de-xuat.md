# Short từ Long "Hai Triệu Năm": "Bạn xuất hiện lúc 23:25 đêm giao thừa"

Nháp 2026-12-09, chưa duyệt. Bản này thay cho bản nháp 6 short trước đó (owner chỉ muốn 1 short).

## Công thức (giống các short MINDTOBURN trước: ganh-da-dia, son-doong-oc-non, tektite-dong-duong…)
- 12 cảnh, mỗi cảnh 2–4 vế. Giọng Thiện Minh 1.1x (khoảng 4 âm tiết/giây), tổng khoảng 60–65 s.
- `extra`: `{"1": 0.4, "12": 1.8}`.
- Cảnh 1 là nghịch lý kèm cú lật. Cảnh 2 nêu tên đối tượng. Giữa video kể theo trình tự thời gian. Cảnh cuối chốt rồi đặt câu hỏi cho phần bình luận.
- Dựng bằng `tools/short-kit` (`new_short.py hai-trieu-nam-short`, `build.sh`, `make_meta.py`). Hình lấy lại từ Long: cuốn lịch, đồng hồ 20:08/23:25, sọ người đứng thẳng (bản đúc), bản đồ rời châu Phi, thanh thời gian.
- Nhạc dùng như các short trước ("Cave Cold Case", Flow Music). Không dùng nhạc hay lời bài hát của Đen.

## Kịch bản (script.json → scenes)

| # | Lời đọc | Hình |
|---|---|---|
| 1 | Nếu cả lịch sử Trái Đất dồn vào một năm, / bạn mới xuất hiện lúc mười một giờ hai lăm phút đêm giao thừa. // Vậy hai triệu năm là của ai? | đồng hồ 23:25 · 31/12 |
| 2 | Bài hát Hai Triệu Năm của Đen và Biên / bảo loài người đã có mặt chừng ấy thời gian. // Thử kiểm chứng xem. | tag bài hát + "2.000.000 năm?" |
| 3 | Nửa đêm một tháng một: / Trái Đất ra đời, / hơn bốn tỷ rưỡi năm trước. | lịch 12 tháng, điểm 1/1 |
| 4 | Cuối tháng ba: / những vi khuẩn đầu tiên. // Giữa tháng mười hai: / khủng long mới tới. | lịch: 27/3, 16/12 |
| 5 | Tối hai mươi sáu: / tiểu hành tinh rơi, / khủng long biến mất. | lịch: 26/12 (đỏ) |
| 6 | Tám giờ tối ngày cuối năm, / tức khoảng hai triệu năm trước: / họ nhà người đã đi lại ở châu Phi, / như người đứng thẳng. | đồng hồ 20:08 → ảnh sọ (bản đúc) |
| 7 | Họ có dáng khá giống ta, / và là loài người đầu tiên khăn gói rời châu Phi, / đi tới tận Indonesia. | bản đồ: châu Phi → Gruzia → Java |
| 8 | Họ đẽo dao đá, / có lẽ đã biết giữ lửa, / và tồn tại hơn một triệu rưỡi năm. | chip: 🪨 dao đá · 🔥 lửa? · ⏳ > 1,5 triệu năm |
| 9 | Còn loài người hiện đại, / chính là bạn, / chỉ xuất hiện khoảng ba trăm nghìn năm trước, / cũng ở châu Phi. | thanh thời gian: họ nhà người dài, BẠN ngắn |
| 10 | Trên cuốn lịch: / mười một giờ hai lăm phút đêm. // Ba mươi lăm phút trước pháo hoa. | đồng hồ 23:25 + 🎆 |
| 11 | Còn toàn bộ lịch sử có chữ viết? / Chưa tới bốn mươi giây cuối cùng. | đồng hồ 23:59:22 |
| 12 | Hai triệu năm đúng với họ nhà người, / nhưng bạn trẻ hơn gần bảy lần. // Nỗi cô đơn hai triệu năm ấy, / là tài sản thừa kế. // Bạn chấm bài hát mấy điểm? | GẦN ĐÚNG · 2.000.000 vs 300.000 · 💬 |

- Số âm tiết ước khoảng 250, tức khoảng 63 s cộng 2,2 s `extra` ≈ 65 s, nằm trong khoảng 59–67 s của các short trước.
- `say`: không có tên nước ngoài cần phiên âm ("Gruzia", "Java" chỉ hiện trên bản đồ, lời đọc nói "Indonesia").

## Số liệu đã đối chiếu (khớp với bản Long)
- Tuổi Trái Đất 4,54 tỷ năm → 1 năm lịch.
  - 300.000 năm ≈ 34,7 phút → 23:25.
  - 2 triệu năm ≈ 3,86 giờ → 20:08.
  - 5.200 năm chữ viết ≈ 36 giây.
- Người đứng thẳng: khoảng 1,9 triệu năm đến khoảng 110 nghìn năm trước. Rời châu Phi: Dmanisi (Gruzia) khoảng 1,8 triệu năm, rồi Java.
- Họ nhà người: mẫu hàm cổ nhất khoảng 2,8 triệu năm, ở Ethiopia.
- 🟡 Cảnh 8 ghi "có lẽ đã biết giữ lửa", vì dấu vết dùng lửa khoảng 1 triệu năm (hang ở Nam Phi) chưa chắc là của người đứng thẳng.

## Metadata đề xuất
- Tiêu đề: `Nếu Trái Đất là 1 năm, bạn xuất hiện lúc mấy giờ? #HaiTriệuNăm #KhoaHọc`
- Tiêu đề thay thế:
  - `Bài hát "Hai Triệu Năm" nói đúng tuổi loài người không? #KhoaHọc`
  - `Bạn chỉ có mặt 35 phút trước giao thừa của Trái Đất ⏰ #KhoaHọc`
- Câu hỏi cho bình luận: "Bạn chấm bài hát mấy điểm trên 10?". Gắn "Video liên quan" về bản Long https://youtu.be/aB0dvTkjUa0.
