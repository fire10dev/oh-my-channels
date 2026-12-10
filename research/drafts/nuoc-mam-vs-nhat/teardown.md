# Teardown 5 video mẫu — nhịp cắt + nhịp đọc (2026-12-04)

Mục đích: lấy nhịp cắt, nhịp đọc và kiểu mở đầu để dựng video "Nước mắm vs Nhật". **Chỉ học cấu trúc.** Không dùng lại hình, nhân vật hay lời thoại của kênh khác, vì như vậy là reup và sẽ bị chặn kiếm tiền hoặc dính bản quyền.

Video tải về (720p) để ở scratchpad: `/private/tmp/claude-502/s/420991802591/scratchpad/ref/`. Đây là thư mục tạm, không vào git.
Số liệu: `teardown/ref-*/summary.json` (công cụ `channels/off-limits-life/tools/frame_teardown.py`) và `teardown/pace-strict.json` (đo lại với ngưỡng chặt).

## Mẫu
| Mã | Video | Kênh | View | Dài |
|---|---|---|---|---|
| BvG Sushi | SUSHI - BIỂU TƯỢNG ẨM THỰC HAY BIỂU TƯỢNG CỦA MARKETING NHẬT BẢN? (`-A-ZBxvtZ24`) | Học viện Bò và Gấu (780K sub) | 1,03M | 10:36 |
| BvG Kimchi | HÀN QUỐC - TẠI SAO ẨM THỰC XỨ KIM CHI CÓ THỂ VƯƠN TẦM THẾ GIỚI? (`zPhsYSaViIc`) | Học viện Bò và Gấu | 881K | 8:02 |
| BvG Bún | VŨ TRỤ BÚN (`2_U6Mgmw9yU`) | Học viện Bò và Gấu | 698K | 9:37 |
| BI Soy | Why Only 1% Of Japan's Soy Sauce Is Made This Way (`MKbRu3_Ynpk`) | Business Insider (10,6M sub) | 9,8M | 8:02 |
| BattleCry Mắm | VÌ SAO NGƯỜI THÁI LAN PHÁT CUỒNG… NƯỚC MẮM VIỆT NAM (`YVd7AbxJnQ8`) | BATTLECRY - KHÁM PHÁ (423K sub) | 245K | 13:32 |

## Số đo (ngưỡng chặt: corr < 0,55 hoặc diff > 45, mỗi cảnh ≥ 0,6 s)
| Video | Cắt/phút | Cảnh trung vị | p10–p90 | 0–30 s | 0:30–2:00 | Giữa | 60 s cuối | Âm tiết/phút |
|---|---|---|---|---|---|---|---|---|
| BvG Sushi | 17,8 | 2,2 s | 0,6–7,3 | 26 | 14 | 20 | 3 | 258 |
| BvG Kimchi | 21,5 | 1,4 s | 0,6–6,5 | 28 | 29 | 21 | 10 | 266 |
| BvG Bún | 12,0 | 3,4 s | 0,6–10,7 | 16 | 13 | 11 | 14 | 257 |
| BI Soy | 11,3 | 3,8 s | 2,3–9,4 | 20 | 14 | 10 | 9 | 93 (từ tiếng Anh, nhiều đoạn không lời) |
| BattleCry Mắm | 14,1 | 3,2 s | 1,5–6,9 | 8 | 12 | 15 | 12 | 222 |

Thông số camera (đo với ngưỡng mặc định): khoảng 17–27% số cảnh có push-in, 16–23% có pan > 100 px. Độ ồn −17 đến −21 LUFS (kênh mình chuẩn hoá −14).

🟠 Với ngưỡng mặc định, công cụ đếm được 55–77 cắt/phút ở BvG. Đó là cắt giả: BvG là hoạt hình vẽ tay, nên mỗi lần nhân vật cử động bị tính là một cảnh. Bảng trên đã dùng ngưỡng chặt để chỉ còn chuyển cảnh thật.

## Rút ra để dựng
1. **Nhịp đọc tiếng Việt khoảng 250 âm tiết/phút.** Muốn video ≥ 8:00 thì cần khoảng **2.100–2.300 âm tiết** lời đọc. Bản v2 đầu tiên (rút gọn) chỉ đạt 1.440 âm tiết, khoảng 5:46. Bản hiện tại đạt 2.109 âm tiết, khoảng 8:26.
2. **Mở đầu nhanh gấp 1,5–2 lần thân bài:** 30 giây đầu khoảng 2 s/cảnh, thân bài khoảng 3 s/cảnh, 60 giây cuối chậm lại.
3. **Kiểu mở đầu:** BI đưa con số ngay câu đầu ("only 1%… 4 years"). BattleCry mở bằng một xung đột ("đối thủ đang nín thở"). BvG Bún mở bằng tiểu phẩm gameshow. BvG đọc câu chào kênh trước giây 20.
4. **Chương khoảng 1:30–2:00,** mỗi chương mở bằng một câu hỏi.
