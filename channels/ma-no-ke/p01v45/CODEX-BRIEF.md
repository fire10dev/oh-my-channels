# Brief cho Codex: asset Ma Lai LONG (p01v45/v4.6)

## Yêu cầu của user (bám đúng chữ)
- Kênh Ma Nó Kể: truyện ma **trào phúng**, có cảm giác **rợn**, **không máu me**, không gớm.
- **Chỉ sửa màu da**: người sống da thường (be ấm, má hồng). Chỉ Ma Nó và cái đầu ma lai bay mới da xám tái.
- **Giữ nguyên nhân vật và nét vẽ** của tập gốc S01–S34 (`public/` ảnh S*.png). Không vẽ lại, không chibi.
- **Làm thêm asset và bối cảnh** cùng kiểu S01–S34. Phòng trọ nghèo có người ở, không phải nhà hoang.

## Lô Muse v1 đã làm hỏng gì (đừng lặp lại)
- Prompt cũ `p01v45/muse-assets.txt` đòi "scarier, damp stains, veins, sunken eye sockets". Kết quả: đầu ma lai gớm (C01, C04, C05, C08, C11, A2), nhà nát, Tùng và Hạnh bị vẽ chibi.
- Lỗi ghép trong v4.6: đầu đang bay mà thân trên giường vẫn còn đầu; Ma Nó đè mặt thầy phong thủy; pop "05:09 · 18 PHÚT NỮA NẮNG CHẠM GỐI" tràn mép; nền ban ngày B13 dùng cho câu ban đêm; C03 không thấy thân không đầu.

## File
- Prompt nháp v2 (chưa gửi Muse, user chưa duyệt): `p01v45/muse-assets-v2.txt`
- Ghép cảnh: `tools/p01v46_shots.py` (SHOTS) → `tools/build_p01v45_long.py timeline` → `video/src/data/p01v45-long.json`
- Render nháp: trong `video/`: `npx remotion render P01V45-LONG out/X.mp4 --scale=0.5`
- Soi trước khi gửi: `ffmpeg -i out/X.mp4 -vf "fps=1/6,scale=480:-1,tile=4x4" cs%02d.png`, xem hết.
- Ghi chú đầy đủ: `/Users/nino/Projects/MEGABRAIN/FIRE10/document/ai-video/ma-no-ke-ma-lai-long-dai-2026-11-26.md`

## Ràng buộc
Không đăng video, không tạo tài khoản, không commit/push khi user chưa bảo, không dùng model local.
