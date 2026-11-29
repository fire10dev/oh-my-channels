# P02V4 — rework Thần Trùng "Điểm danh nhầm" thành LONG 8–9 phút (plan, 2026-11-29 14:30 +07)

Nguồn phong cách: MEGABRAIN `ai-video/ma-no-ke-ma-lai-long-dai-2026-11-26.md` (P01V4 Ma Lai, 7:23 → 8:32 bản cuối) + `ma-no-ke-p01v4-7-short-giao-claude-b-2026-11-29.md`.
Mã YT Hub đề xuất: `P02V4-LONG`, `P02V4-SH1…SH7` (`--channel "Ma Nó Kể"`, theo P01V4). Bản cũ P02-LONG (4:03, https://youtu.be/2hETGPYAxEI) **giữ nguyên**.

## 1. Chuẩn "Long mới" rút từ P01V4
| Mục | Chuẩn | Nguồn |
|---|---|---|
| Độ dài | 8:00–9:00 đo bằng TTS thật (P01V4: 101–123 câu ≈ 8:00–8:32) | note Ma Lai §v4.5, §Trạng thái 28/11 |
| Định vị | Video mới hoàn toàn, không nhắc/gợi bản cũ | §v4.5c–e "Định vị" |
| Kể | Hai dòng thời gian: HIỆN TẠI đếm ngược (chữ đồng hồ có ngữ cảnh, vd "05:12 · 15 PHÚT NỮA NẮNG CHẠM GỐI") + QUÁ KHỨ có thoại | §v4.5, §v4.6 |
| Giải thích | Nói rõ con ma/tín ngưỡng là gì ngay đầu (lỗi user chê ở bản ChatGPT) | §Lỗi bản expanded |
| Rợn | Một khoảnh khắc rợn duy nhất, nhạc tắt; rợn từ tình huống, không máu me/gớm | §v4.6 bị chê |
| Hình | Không hiệu ứng (bỏ parallax/rung/glitch); engine `Story.tsx` gốc (transform translate); nét nhân vật khoá theo ảnh gốc; bối cảnh **có người ở**, không nhà nát | §v4.4, §v4.5, §v4.6 |
| Nhạc | In The Bushes Creepin ×0.85 xuyên suốt, vol 0.06 (≈ -36 LUFS dưới giọng -21); Lullabye No.108 chỉ đoạn gia đình; tắt ở cao trào | §v4.5c–f |
| Duyệt | Storyboard 10 trang → nháp 540p → 1080p; trước khi gửi soi contact sheet toàn bộ | §v4.6, §v4.7 |
| Xuất | -14 LUFS, TP -1.5; private qua `yt.mjs` + `thumbnails.set`; FB qua `fbvideo.sh` | §Bản cuối, §Đăng FB |
| Chữ | Không hứa lịch đăng; CTA "Đăng ký @MaNoKeChuyen…" | `post-style.md` |

## 2. Truyện: từ 700 chữ lên ~1.600 chữ (~120 câu)
Giữ lõi v2 (`scripts/p02-than-trung-v2.md`): giám đốc Phát sửa giờ mất anh Lộc 2:10 tại xưởng → 5:00 tại nhà, tự ký tờ khai "như người nhà"; 5:00 là giờ trùng → thần trùng điểm danh nhầm Phát; không lấy mạng, lấy lịch.

**HIỆN TẠI (sợi chỉ xuyên suốt):** đêm thứ 49, 02:40 → 03:00, Phát quỳ trước ảnh anh Lộc trong xưởng tối, máy chấm công đếm ngược; Ma Nó ngồi nóc tủ hồ sơ hóng. Chữ giờ luôn kèm ngữ cảnh: "02:51 · 9 PHÚT NỮA ĐIỂM DANH LẦN HAI".

**Beat thêm (đề xuất, chờ debate):**
1. Mở: Ma Nó + "trùng tang là gì": giờ trùng, "quay lại gọi người nhà" (nguồn dân gian; chi tiết tự thêm phải nói "nhà mình sáng tạo").
2. Văn phòng thần trùng: sổ, xe đạp, mõ sắt, "ta đọc giấy" — gag công chức (agy/user từng khen).
3. Anh Lộc trước khi mất: gửi tiền về quê, gọi video vợ lúc nghỉ ca → gieo thương, chưa có bi kịch.
4. Chị Hồng gieo sớm (như bà Hạnh P01): luôn thấy mà không nói, giữ bản chấm công giấy.
5. Ông thầy đầu ngõ bán vòng chống trùng −50% (user thấy thầy phong thủy P01 hài) — mở rộng thành 1 cảnh.
6. 49 đêm "lấy lịch": montage khăn tang đi gặp đối tác, máy chấm công tự in tên dán kín cửa, Phát hối lộ ("đốt xe hơi" / "ta đi xe đạp").
7. Cao trào (rợn duy nhất): 03:00 đêm 49, điện thoại "CÓ MẶT 03:00" + mõ sắt ×3, nhạc tắt; thần trùng đọc "lần này không cần thẻ".
8. Lật: chị Hồng đưa bản chấm công giấy → Phát tự sửa lại 2:10 tại xưởng ngay trước thần trùng; tiền đền về vợ Lộc; "hết thẩm quyền".
9. Kết: máy chấm công có nút ra; "trừ chuyên cần" ba đêm quỳ muộn; câu kết Ma Nó + CTA (không hẹn tập sau theo lịch).

## 3. Các bước (cuốn chiếu, ★ = cổng user duyệt)
| # | Việc | Ra | Ước tính |
|---|---|---|---|
| 1 | Brief + debate codex/agy (`tools/debate3.sh`) về beat, luật, chỗ đuối | `debate/24-p02v4-long/` | 1 lượt |
| 2 ★ | Kịch bản v4 theo câu (id cố định `p02v4/long/ids.json`, câu cũ giữ số) | `scripts/p02-than-trung-v4.md` | |
| 3 | TTS VieNeu (TT/PHAT/HONG/MN đã có trong `tools/tts_lines.py`), best-of-6, câu < 0.72 chạy lại; đo độ dài, chỉnh tới 8–9 phút | `p02v4/long/tts/` | |
| 4 ★ | Asset: soát N01–N23 + B04r có dùng lại được; Muse vẽ character sheet nền #00FF00 (Phát, Hồng, Lộc, vợ Lộc, thần trùng) + bối cảnh trống (xưởng sạch có người làm, văn phòng âm phủ) theo nét ảnh gốc, thread Muse d3fbd514 | `p02v4/img/`, `video/public/p02v4/sp/` | |
| 5 ★ | Builder `tools/build_p02v4_long.py` + shots map → storyboard `tools/storyboard.py` | `p02v4/storyboard/` | |
| 6 ★ | Nháp 540p (contact sheet soi trước) → user xem | `video/out/p02v4-long-nhap.mp4` | |
| 7 | 1080p → (user CapCut nếu muốn) → loudnorm -14 | `video/out/P02V4-LONG-final.*` | |
| 8 ★ | Thumbnail (bài học debate 13: 1 mặt diễn to + 1 vật mâu thuẫn, ≤3 chữ, vd phiếu "CÓ MẶT 03:00" + Phát hoảng "CÒN SỐNG MÀ?!") + tiêu đề/mô tả (codex+agy) | `p02v4/thumb/`, `p02v4/upload/` | |
| 9 ★ | Upload private API → user tự Publish/hẹn 19:00 (+07) | YT Hub `P02V4-LONG` | |
| 10 | 7 short 2–3 phút kể trọn truyện từ LONG (mẫu P01V4: plan.json, 6 ảnh dọc Muse) | `p02v4/shorts/` | sau LONG |

## 4. Cần user quyết trước bước 1
- Mã `P02V4` và giữ bản cũ P02-LONG? (đề xuất: có)
- Hiện tại = đêm 49 (đề xuất) hay đêm đầu tiên 03:00?
- Có giữ thoại cho chị Hồng/Lộc (thêm giọng) hay chỉ Ma Nó + thần trùng + Phát?
