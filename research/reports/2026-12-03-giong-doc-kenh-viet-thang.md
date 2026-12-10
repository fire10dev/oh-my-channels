# Các kênh tiếng Việt thắng trong ngách explainer địa chính trị/lịch sử dùng giọng gì? (2026-12-03)

Phương pháp: dùng YouTube search (Chrome, đã đăng nhập) với 6 truy vấn ("vì sao địa chính trị", "giải mã lịch sử thế giới", "phân tích tin quốc tế", "tại sao quốc gia", "bình luận quốc tế lịch sử", "câu chuyện lịch sử thế giới kể chuyện"), lấy top 12 mỗi truy vấn → **67 video, 29 kênh**.
Với mỗi video, đọc trang xem: có mục **"Cách tạo nội dung này: nội dung đã chỉnh sửa/tổng hợp"** không (cờ này do chủ kênh tự khai khi dùng giọng/hình AI dạng chân thực), và mô tả có ghi tên công cụ giọng nào không.

Giới hạn: 🟠 cờ AI là **tự khai**. Có kênh dùng AI nhưng không khai, và có kênh khai vì dùng hình AI chứ không phải giọng. 🟠 **Không kênh nào ghi tên công cụ giọng trong mô tả** (các từ "zalo" khớp được đều là số điện thoại liên hệ). Vì vậy dữ liệu chỉ cho biết người thật hay AI, không biết AI hãng nào. Muốn biết hãng thì phải nghe.

## 1. Kết quả

| Kênh | View cao nhất trong mẫu | Cờ AI | Giọng (suy ra) |
|---|---|---|---|
| BBC News Tiếng Việt | 5,2M | 0/4 | Người thật (phóng viên) |
| CD Media (Khám Phá / Why?) | 4,0M | 0/13 | Người thật, có giọng "thương hiệu" riêng |
| Tuấn Tiền Tỉ | 3,8M | 0/1 | Người thật (chủ kênh) |
| Vui Vẻ | 2,9M | 0/3 | Người thật |
| Sâu Kén | 1,3M | 1/4 | Người thật |
| Đêm Sử Việt, Thế Giới Cổ Đại | 1,3M | 0 | Không khai AI |
| Duy Thanh Nguyen | 517K | 1/1 | AI |
| **HỒ SƠ LỊCH SỬ** | **508K** | 1/1 | **AI** |
| BNC Now | 439K | 7/14 | Có người dẫn thật + phần thuyết minh/hình AI |
| **Trạm Tri Thức** | **368K** | 2/2 | **AI** |
| VTC News, VOV, Báo Nhân Dân | 30K–350K | đa số có | Báo nhà nước cũng đã dùng AI |
| **Lật Sử Tây** | **231K** | 1/1 | **AI** |
| GIẢI THÍCH TV | 94K / 4 ngày | 0/2 | Không khai (có thể là AI không khai, 🟡) |
| Kinh Tế Chiến Lược, Ghiền Địa Lý, Lịch Sử Loài Người 1% | 11K–33K | có | AI |

**Kết luận:**
1. **Tầng hàng triệu view gần như đều dùng giọng người thật**, và thường là một giọng cố định trở thành thương hiệu (CD Media, Vui Vẻ, Tuấn Tiền Tỉ, BBC).
2. **Giọng AI vẫn lên được 100K–500K view/video** (HỒ SƠ LỊCH SỬ, Trạm Tri Thức, Lật Sử Tây) và vẫn bật kiếm tiền. Ngay cả báo nhà nước (VOV, Nhân Dân, VTC) cũng đã dùng AI.
3. Với kênh mới cần ra video nhanh khi tin còn nóng, giọng AI là đủ. Giọng người thật là bước nâng cấp khi kênh đã có tệp người xem.

## 2. Chính sách YouTube với giọng AI
- Từ 15/7/2025, YouTube đổi tên quy định "nội dung lặp lại" thành "**nội dung không chân thực**" (inauthentic). Đây là làm rõ, **không cấm AI**. Thứ bị chặn kiếm tiền là nội dung hàng loạt, theo khuôn mẫu, ít đóng góp của người làm. [eWeek](https://www.eweek.com/news/youtube-responds-to-ai-concerns/), [Social Media Today](https://www.socialmediatoday.com/news/youtube-clarifies-monetization-update-inauthentic-repeated-content/752892/)
- Phải tự khai nội dung tổng hợp khi giọng/hình AI trông như thật. Các kênh AI ở mục 1 đều khai mà vẫn có view lớn.
- Rủi ro thật nằm ở **kịch bản rập khuôn** và **reup**, không phải ở bản thân giọng AI.

## 3. Công cụ giọng tiếng Việt (2026)

| Lựa chọn | Tiếng Việt | Kiếm tiền | Ghi chú |
|---|---|---|---|
| **Vbee AIVoice** | ★★★ hơn 30 giọng, đủ 3 miền, chỉnh cảm xúc (nguồn blog) | 🟡 chưa thấy điều khoản thương mại công khai, phải hỏi Vbee | Bảng giá phải liên hệ; gói tùy chỉnh 2025: 500đ/1.000 ký tự, tối thiểu 5 triệu ký tự [help.vbee.vn](https://help.vbee.vn/docs/thong-bao/ban-cap-nhat-thang-04-2025) |
| **ElevenLabs v3** | ★★–★★★ có tiếng Việt từ v3 và Flash/Turbo v2.5. **Multilingual v2 KHÔNG hỗ trợ tiếng Việt** (lỗi 400) | ✅ từ gói Starter $6 | Có timestamp cho phụ đề, đã tích hợp sẵn trong repo (Remotion). [docs](https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support), [blog vi](https://elevenlabs.io/blog/introducing-vietnamese-norwegian-and-hungarian) |
| FPT.AI | ★★ khoảng 10 giọng, thiên giọng Bắc | 🟡 | 🔴 Console cho cá nhân **đã đóng từ 29/8/2026**, chỉ còn API qua FPT AI Marketplace |
| Zalo TTS, Google Cloud | ★★ 2–4 giọng | 🟡 | Rẻ, ít tùy chỉnh |
| Gemini TTS / Azure vi-VN | ★★–★★★ | ✅ (trả theo API) | Không có timestamp → cần Whisper căn phụ đề |
| VieNeu-TTS (chạy local) | ★★ clone giọng từ 3–5 giây | ✅ 0đ | Đã ghi trong research 2026-11-07 |
| CapCut TTS | ★★ | 🟡 | Hợp TikTok; giọng quá quen tai → dễ bị xem là nội dung rập khuôn |
| **Người thật (freelance)** | ★★★★ | ✅ (cần hợp đồng chuyển quyền) | Chưa có bảng giá VN theo phút; giá quốc tế cho video 10–15 phút khoảng $120–400 [VoiceBros](https://voicebros.com/en/blog/voice-over-pricing-guide-2026) |

## 4. Đề xuất cho video Quebec và kênh tin/explainer tiếng Việt
1. **Giai đoạn đầu: giọng AI, một giọng nam trầm cố định cho cả kênh.** Làm bài nghe thử 60 giây (đoạn Hook + "Thứ Bảy dùi cui") trên **ElevenLabs v3** và **Vbee** (có thể thêm Gemini TTS), rồi chọn bằng tai. Tiêu chí: đọc đúng tên riêng (Plamondon, Québec, de Valera), số (50,58%), nhịp kể chuyện.
2. Nếu Vbee thắng thì phải hỏi rõ điều khoản thương mại YouTube trước khi trả tiền.
3. Khai "nội dung tổng hợp" trong YouTube Studio.
4. Khi kênh có video đạt 100K view, cân nhắc thuê một giọng người thật cố định để lên tầng của CD Media/Vui Vẻ.

## Nguồn khác
- [ghacks: YouTube inauthentic content](https://www.ghacks.net/2025/07/15/youtube-wont-allow-inauthentic-videos-to-be-monetized-no-more-ai-trash/)
- [nhipai.com: AI voice 2026](https://nhipai.com/ai-voice/), [huymmo: top voice AI tiếng Việt](https://huymmo.com/blog/top-nen-tang-tao-voice-ai-tieng-viet), [ikigaiteck: so sánh TTSOpenAI/ElevenLabs/Vbee](https://ikigaiteck.com/blogs/cong-cu-ai-sang-tao/chon-nen-tang-tts-cho-sang-tao-noi-dung) (blog, độ tin cậy thấp)
- [CoolMe: kênh faceless dùng ElevenLabs tiếng Việt](https://www.coolme.vn/blog/youtube-faceless-ai-3200-usd-thang-kiem-tien-mn1xr5nia) (một kinh nghiệm cá nhân)
- Research cũ trong repo: `/Users/luan/Projects/FIRE10.DEV/REPO/oh-my-channels/channels/rice-and-empires/docs/research/youtube-claude-remotion-banana-voice-2026-11.md` §3
