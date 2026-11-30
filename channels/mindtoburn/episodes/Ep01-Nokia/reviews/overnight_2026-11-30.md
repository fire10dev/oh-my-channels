# L001 Nokia — báo cáo chạy đêm 2026-11-30 (agent:night)

Nhánh `night/2026-11-30`, worktree `/Users/nino/Projects/FIRE10.DEV/REPO/oh-my-channels-night`. Chưa đăng, chưa upload gì.

## Đã xong
- **VO text** `long/vo/ch00..ch08.txt` sinh bằng `tools/vo_extract.py` từ script.md §3 (narration + Re-hook). Không sửa script.md; cách đọc nằm trong `long/vo/pronunciation.json`.
- **Giọng**: thử `am_michael`, `bm_george`, `am_adam`, `af_heart` trên Prologue (wav ở `long/vo/<voice>/ch00.wav`). Chọn **am_michael**: 127 wpm (khớp 125–140), giọng nam trầm, đều, không kiểu trailer; Kokoro xếp hạng chất lượng cao hơn bm_george. adam/heart đọc nhanh hơn (139–142 wpm). Cả 4 giọng ASR đúng 100% Prologue → nên chủ kênh nghe 4 file để chốt.
- **Scratch VO** toàn tập: `long/vo/am_michael/chNN.wav` (Kokoro speed 1.0, nghỉ 0,7 s giữa đoạn).
- **ASR** (faster-whisper base.en, CPU): kết quả ở `long/vo/am_michael/asr.json`.
- **Kiểm nguồn** 1865 / 1967 / Elop / memo / iPhone: đã nối vào `reviews/script_qa_report.md`, kèm đề xuất cắt.
- **Đồ hoạ**: Remotion `channels/mindtoburn/remotion/` (`LongVideo.tsx`), edit list `long/edit.json`. Có title, mốc năm, timeline, data card 150 triệu, quote card Q4 2011 (nguyên văn đã kiểm), sơ đồ rẽ nhánh Symbian/MeeGo/Windows Phone, chuỗi hệ sinh thái, cây cầu (nguyên → căng → gãy), biểu đồ Lumia 4,4 so với Symbian 2,2. Bảng màu charcoal / vàng mờ / xanh thép.
- **Rough cut**: `long/render/L001_roughcut_v1.mp4` (1080p30, 10:51, đo -14.8 LUFS integrated, LRA 4.3; loudnorm 1 lượt, lệch 0.8 LU — chạy 2 lượt khi làm bản final), `long/render/contact_sheet.jpg` (1 khung mỗi 20 s).

## Runtime
| Phần | Mục tiêu | Đo | Lệch |
|---|---|---|---|
| Prologue | 0:50 | 0:55 | +5 s |
| Ch1 | 0:25 | 0:31 | +6 s |
| Ch2 | 0:55 | 0:59 | +4 s |
| Ch3 | 1:25 | 1:39 | +14 s |
| Ch4 | 0:55 | 1:13 | +18 s |
| Ch5 | 1:25 | 1:39 | +14 s |
| Ch6 | 1:25 | 1:44 | +19 s |
| Ch7 | 1:15 | 1:26 | +11 s |
| Epilogue | 0:25 | 0:29 | +4 s |
| **VO** | **9:00** | **10:36** | **+96 s** |
| **Rough cut** (có nghỉ giữa chương, outro) | | **10:51** | |

🔴 Vượt gate 9:30. Đề xuất cắt (chưa áp dụng) ở cuối `script_qa_report.md`: cắt 1–5 ≈ -33 s, vẫn ~10:18. Chủ kênh chọn: chấp nhận ~10 phút hoặc cắt sâu Ch6/Ch7.

## ASR
| Chương | WER | Ghi chú |
|---|---|---|
| ch00–ch03, ch06 | 1–4% | Lệch chỉ do chính tả số (1865 ↔ "eighteen sixty-five"), không phải lỗi đọc |
| ch04 | 6% | MeeGo đọc thành "Mee-go" → ASR nghe "migo" ≈ MEE-go ✅ (trước sửa: "mego") |
| ch05 | 1% | Elop: trước sửa ASR nghe "alop" 🔴 → thay "Eelop" → "eilop" ≈ EE-lop ✅ |
| ch07 | 6% | Chỉ là số viết khác (800, 4.4) |
| ch08 | 0% | MINDTOBURN: trước sửa ASR nghe vô nghĩa → thay "Mind to burn" ✅ |
Nokia, Symbian, Lumia: đúng hết. 🟡 ASR chỉ là proxy, vẫn cần tai người nghe Elop/MeeGo.

## Hình còn là placeholder ("PHOTO NEEDED")
Prologue điện thoại Nokia cổ điển · Ch2 Nokia 3310 · Ch3 N97 · Ch4 N9 · Ch7 Lumia 800. Chỉ lấy từ Wikimedia Commons CC/PD; ghi vào `assets/SOURCES.md`. Đêm nay không tải ảnh (tải file cần chủ kênh đồng ý).

## Nhạc
Để trống. YouTube Audio Library phải đăng nhập Studio. Gợi ý tìm trong Audio Library (lọc "Cinematic" / "Ambient", no attribution):
1. Ambient piano chậm, tối (Prologue, Epilogue).
2. Drone/pulse căng dần (Ch5 The Leap, Ch6 cây cầu gãy).
3. Cello/strings buồn, tiết chế (Ch7 The Collapse).
Mức nhạc nền khoảng -26 dB dưới VO.

## Việc chủ kênh quyết
1. Giọng: nghe 4 file audition, giữ am_michael hay đổi.
2. Runtime 10:51: chọn cắt nào trong đề xuất, hay chấp nhận ~10 phút.
3. Duyệt 5 ảnh Wikimedia (cho phép agent tải).
4. Chọn nhạc YouTube Audio Library.
5. Có đẩy nhánh `night/2026-11-30` lên remote không (chưa push).

## Lệnh dựng lại
```
cd channels/mindtoburn
python3 tools/vo_extract.py episodes/Ep01-Nokia
.venv/bin/python tools/tts_vo.py episodes/Ep01-Nokia/long/vo am_michael 1.0
.venv/bin/python tools/asr_check.py episodes/Ep01-Nokia/long/vo am_michael
python3 tools/build_edit.py episodes/Ep01-Nokia am_michael l001
cd remotion && npx remotion render src/index.ts L001 ../episodes/Ep01-Nokia/long/render/L001_raw.mp4
```
`remotion/node_modules` là symlink tới node_modules của rice-and-empires ở checkout chính; `.venv` của kênh tạo bằng `uv venv -p 3.12` + `uv pip install kokoro soundfile faster-whisper`.
