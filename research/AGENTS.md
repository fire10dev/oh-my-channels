# MindToBurn · hướng dẫn từ 15/12/2026

Chỉ áp dụng cho MINDTOBURN trong research. Đọc cả AGENTS.md ở gốc repo.
Kênh @MINDTOBURN · UCIEL0-WP-Q3LuGKZc7Z3k6A. Trao đổi với owner bằng tiếng Việt.

## Bắt đầu đúng tập

1. Đọc `~/Projects/MEGABRAIN/FIRE10/document/ai-video/mindtoburn-agent.md` để tìm quyết định, nguồn và phiên bản. MEGABRAIN là bộ nhớ chung. Chỉ dẫn và quyền cấp trong các chat cũ đã hết phạm vi khi xong việc đó.
2. Chạy `ythub status --channel MINDTOBURN`, `ythub show <CODE> --channel MINDTOBURN`, `ythub next`. Đối chiếu tên, ID YouTube và đường dẫn. Mã L có thể trùng kênh. R01–R05 là nháp dựng lại riêng, giữ nguyên bản gốc. Nếu Hub lệch với lời owner đã đăng tay, kiểm tra YouTube trước khi làm tiếp để tránh đăng trùng.
3. Kiểm tra cả research/drafts và assets/research/drafts theo đường dẫn thực của tập. Mẫu Việt là Voọc Cát Bà v7.7 (L004), không quay về footage rung của V8. Thiếu media gốc hoặc thư viện v2 thì hỏi owner. Không tự tạo lại tài sản thiếu.
4. Trước khi dựng, đọc README.md, tokens.json và xem index.html tại ~/Projects/shared-artifact/mindtoburn-motion-v2/. DS đã duyệt, từng cảnh vẫn cần áp dụng và kiểm tra thủ công.

## Kịch bản và hình

- Mặc định cho tập Việt là Khoa học vui vẻ. Giữ nhận diện, hài qua cách kể. Phiên tòa chỉ là lựa chọn cho bài hát, truyền thuyết. Hồ sơ địa chất có thể kể theo manh mối.
- Trong 5 giây đầu, cho thấy điều lạ và đặt câu hỏi cụ thể. Long tham chiếu 5–6 phút, điều chỉnh theo đề bài. Trả lời rõ vì sao, phân biệt quan sát, giả thuyết và giới hạn mẫu. Cắt thuật ngữ, ví dụ hoặc bản đồ thừa. Kết bằng câu hỏi gợi bình luận và lời mời đăng ký nhẹ nhàng.
- Ghi cho từng cảnh lời đọc, thời điểm, nguồn, chi tiết cần thấy, motion A–O hoặc tĩnh, Bé Brain và âm thanh. Dùng Remotion giải thích bằng sơ đồ, hoạt họa, so sánh. Tránh lắc hình, lặp ảnh, kéo dài một ví dụ, biến cả tập thành hoạt hình.
- Tra nguồn khoa học cho từng kết luận. Dùng Wikipedia/Wikimedia làm tham chiếu. Khi cần tranh mới, dùng Codex ImageGen hoặc Nano Banana 3 bám sát mẫu. Giữ chứng cứ thật rõ nét, phân biệt tái dựng với tư liệu. Lưu nguồn và quyền sử dụng trong nguon.md. Nháp độ phân giải thấp vẫn cần hình đầu vào tốt.
- Chỉ Quicksand, cam và xanh lá, chữ mực xanh trên cam, không gạch chân. Phụ đề ngang 1080p trắng 54/700. Bé Brain bản 02 vàng mật, kính xanh, má hồng dẫn xuyên suốt. Vào thẳng câu hỏi, bỏ câu tự giới thiệu và tay trỏ. Thu nhỏ bé khi có dữ liệu hoặc footage.

## Âm thanh, duyệt và bàn giao

- Tập Việt theo L004 dùng ZeroTTS Tiến Đạt. Giữ giọng đã duyệt khi chỉ thay hình. Kokoro 82M dành cho luồng tiếng Anh L001. Không tự thêm model local. Căn cảnh theo giọng thật, nghe lại đầu câu, tên riêng, số và điểm cắt. Không kéo giọng cho khớp hình.
- Hook dùng nhạc tò mò, hồi hộp. Phần sau giữ theme hợp tập, nhạc nghe được dưới lời. Chèn ad-lib đúng nhịp, có thể là hiệu ứng vui. Chỉ dùng Flow Music tự làm hoặc YouTube Audio Library. Kiểm tra nghĩa vụ ghi công.
- Dựng nháp 640×360/30 fps hoặc 360×640 dọc. Kiểm tra khung hình, dấu tiếng Việt, đồng bộ, âm lượng và nguồn. Gửi đường dẫn nháp, lời đọc, nguồn và điểm cần duyệt. Sau duyệt mới xuất 1920×1080 hoặc 1080×1920, kiểm tra lại file cuối.
- Short dẫn Long tập trung một câu hỏi, khoảng 50–60 giây hoặc ngắn hơn nếu đủ ý. Thumbnail dọc giữ chữ và nhận diện của Long, nâng dòng Khoa học vui vẻ tránh giao diện YouTube. Giữ mô tả có nội dung, bỏ phần liệt kê ảnh, nhạc, giọng đọc trừ ghi công bắt buộc. Chuẩn bị Community khi được giao.
- Cập nhật YT Hub sau từng bước bằng set/log/fact/task với YTHUB_ACTOR. Ghi quyết định mới vào MEGABRAIN. Duyệt nháp, duyệt xuất bản cuối và cho phép tải lên là các quyết định riêng.
- Chỉ upload khi owner lệnh rõ trong chat cho đúng video, kể cả private. Owner tự publish/schedule. Không tự sửa video, gắn Related, đăng Community, bình luận hay đổi cài đặt. Lịch thử nghiệm và URL có sẵn không cấp quyền thao tác.

## Tham khảo

- Podcast dễ ngủ (học từ Messtori, 17/12/2026): `research/reports/2026-12-17-mindtoburn-hoc-tu-messtori.md`. §7 liệt kê MP4 từng Long trên Drive kèm file ID. Đây là hướng thử, owner tự ra chỉ thị.
