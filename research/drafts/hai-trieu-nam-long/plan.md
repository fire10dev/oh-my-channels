# Long ~6:30: "Hai Triệu Năm" — từ Trái Đất sơ khai đến con người (2026-12-08)

Kịch bản v1.0 gốc (`KICH-BAN-SAN-XUAT-HAI-TRIEU-NAM-SCENE-BY-SCENE.md`) KHÔNG có trên máy → kịch bản này tự viết theo bảng cảnh S01–S17 + timecode trong `kit/FOOTAGE-KIT-README.md`.
Lời đọc: `remotion/script.json` (55 cảnh lời, 11 chương, ~1.390 âm tiết). `/` = nghỉ 0,3 s, `//` = nghỉ 0,8 s. Chi tiết dựng: `README.md`.

## 0. Ràng buộc đã tuân
- Không dùng audio, không chép lời bài "Hai Triệu Năm" (Đen Vâu). Chỉ nhắc tên bài làm câu dẫn ở cảnh 3 + cảnh 50 ("con số đẹp cho một bài hát"); mọi lời đọc tự diễn đạt.
- 🟡 "2 triệu năm" = chi *Homo* / *Homo erectus*, KHÔNG phải *Homo sapiens* (~300.000 năm). Nói rõ ở chương 10 (cảnh 43–50) + thumbnail A.
- Ảnh AI (4 ảnh batch1) chỉ minh họa, góc phải trên luôn có "Ảnh tạo bằng AI · Minh họa". Sơ đồ ghi "Sơ đồ". Ảnh không đúng mẫu được nhắc (stromatolite, Bokol Dora, T. rex, sọ) có nhãn nói rõ là mẫu gì.
- S09 lửa: ảnh `s09-fire-gathering` không có trong kit → vẽ minh họa bằng SVG trong Remotion (`Campfire`), nhãn "Hình vẽ trong video · Minh họa".
- Nhạc: "Did You Know?" (Flow Music, đã dùng ở Long Đồng Văn), ghép lặp bằng `tools/make_bed.py`. Không nhạc ngoài.

## 1. Fact và nguồn (chỉ dùng fact 🟢; số tự tính ghi rõ)

Nguồn (Wikipedia EN, đọc qua API ngày 2026-12-08):
- **[AoE]** Age of Earth · **[HAD]** Hadean · **[EKL]** Earliest known life forms · **[STR]** Stromatolite · **[GOE]** Great Oxidation Event · **[LUCA]** Last universal common ancestor · **[CAM]** Cambrian explosion
- **[OOS]** On the Origin of Species · **[CHLCA]** Chimpanzee–human last common ancestor · **[PAN]** Pangaea · **[PT]** Plate tectonics (dẫn lại từ plan Đồng Văn) · **[DIN]** Dinosaur · **[BRA]** Brachiosaurus · **[TRX]** Tyrannosaurus · **[STE]** Stegosaurus · **[KPG]** Cretaceous–Paleogene extinction event
- **[FIRE]** Control of fire by early humans · **[OLD]** Oldowan · **[BRAUN]** Braun et al. 2019, PNAS, "Earliest known Oldowan artifacts at >2.58 Ma from Ledi-Geraru, Ethiopia…" (doi:10.1073/pnas.1820177116, kiểm qua Crossref)
- **[COP]** Nicolaus Copernicus · **[GAL]** Galileo Galilei · **[DF]** Darwin's finches · **[EXT]** Extinction · **[WRI]** History of writing
- **[HE]** Homo erectus · **[HOMO]** Homo · **[HS]** Homo sapiens
- Mô tả ảnh: trang Commons của từng file (`kit/wiki-images/MANIFEST.md` + metadata API).

| # | Fact dùng trong lời đọc / trên hình | Nguồn | Cảnh |
|---|---|---|---|
| 1 | 🟢 Tuổi Trái Đất 4,54 ± 0,05 tỷ năm | AoE | 4, 38 |
| 2 | 🟢 Liên đại Hadean: bề mặt được cho là dung nham, tên lấy từ Hades (thần địa ngục); có va chạm thiên thạch, núi lửa thoát khí | HAD | 5 |
| 3 | 🟢 Khoáng vật cổ nhất: tinh thể zircon Jack Hills, Tây Úc, ít nhất 4,404 tỷ năm | AoE, HAD | 6 |
| 4 | 🟢 Bề mặt nguội → hơi nước ngưng tụ → đại dương phủ gần hết hành tinh | HAD | 7 |
| 5 | 🟢 Nguồn gốc sự sống chưa rõ (giả thuyết; LUCA "có thể" 3,5–4,3 tỷ năm) | LUCA, EKL | 8 |
| 6 | 🟢 Sự sống trực tiếp cổ nhất: stromatolite 3,48 tỷ năm, Dresser Formation, Pilbara (Tây Úc) | EKL | 9 |
| 7 | 🟢 Stromatolite = thảm vi sinh (vi khuẩn lam…) dính cát bùn, lớn dần từng lớp | STR | 9 |
| 8 | 🟢 Ảnh stromatolite trong kit là *Cryptozoon proliferum*, Lester Park, New York, không phải mẫu 3,48 tỷ năm → nhãn "Stromatolite hóa thạch ở New York (Mỹ), trẻ hơn nhiều" | Commons | 9, 10 |
| 9 | 🟢 Oxy tích tụ trong khí quyển từ ~2,46–2,43 tỷ năm (GOE) | GOE | 39 |
| 10 | 🟢 Bùng nổ kỷ Cambri ~538,8 triệu năm → "gần ba tỷ năm sự sống chủ yếu là đơn bào" (3,48 − 0,54 ≈ 2,9 tỷ; chữ "chủ yếu" vì tảo đa bào có thể từ ~1,6 tỷ năm) | CAM, EKL | 11, 40 |
| 11 | 🟢 Tiến hóa phân nhánh, chung tổ tiên (không phải thang) | OOS | 12, 13 |
| 12 | 🟢 Tổ tiên chung người–tinh tinh: ước tính 13 → 5 triệu năm (chênh nhiều), chưa có hóa thạch trực tiếp | CHLCA | 14 |
| 13 | 🟢 Pangaea hợp lại ~335 triệu năm trước, tách ra từ kỷ Jura | PAN | 16, 17 |
| 14 | 🟢 Mảng kiến tạo trôi 10–40 mm/năm ("vài cm/năm", "như móng tay mọc") | PT | 17 |
| 15 | 🟢 Khủng long thống trị sau tuyệt chủng Trias–Jura 201,3 triệu năm tới 66 triệu năm → "> 130 triệu năm" (tự trừ: 135) | DIN | 18 |
| 16 | 🟢 Khủng long cổ dài (sauropod) như *Brachiosaurus* nặng 28–47 tấn ("hàng chục tấn") | BRA | 19 |
| 17 | 🟢 *Stegosaurus* 155–145 triệu năm; *T. rex* 69,4–66 triệu năm → cách nhau > 75 triệu năm, còn T. rex → nay 66 triệu năm (tự trừ) | STE, TRX | 20 |
| 18 | 🟢 K–Pg 66 triệu năm: ~75 % loài biến mất; tiểu hành tinh 10–15 km, hố Chicxulub (Yucatán, Mexico) | KPG | 21 |
| 19 | 🟢 Chim là khủng long chân thú, dòng duy nhất sống sót | DIN | 22 |
| 20 | 🟢 Dùng lửa có kiểm soát sớm nhất được chấp nhận: hang Wonderwerk, Nam Phi, 1,0–1,79 triệu năm (lời đọc: "khoảng một triệu năm, có thể sớm hơn") | FIRE | 24 |
| 21 | 🟢 Bằng chứng chắc chắn sớm nhất về TỰ TẠO lửa: ~400.000 năm, di chỉ Neanderthal ở miền đông nước Anh (đất cháy, rìu đá lửa, 2 mảnh pyrit) | FIRE | 25 |
| 22 | 🟢 Công cụ Oldowan: đập một hòn đá vào hòn khác lấy mảnh tước sắc; dùng từ 2,9 tới ít nhất 1,7 triệu năm (→ "hơn một triệu năm", tự trừ) | OLD | 27, 28 |
| 23 | 🟢 Oldowan cổ nhất: Nyayanga (Kenya) ~2,9 triệu năm, đi cùng răng *Paranthropus* | OLD | 28 |
| 24 | 🟢 *Paranthropus*: nhánh bên của họ người, không phải tổ tiên trực tiếp (kiến thức nền; [HOMO] xếp *Homo* + *Paranthropus* là hai chi riêng) | HOMO | 28 |
| 25 | 🟢 Ảnh công cụ: Oldowan, Bokol Dora 1 (Afar, Ethiopia), > 2,58 triệu năm | BRAUN, Commons | 27, 28 |
| 26 | 🟢 Copernicus xuất bản *De revolutionibus* (Mặt Trời ở trung tâm) năm 1543 | COP | 30 |
| 27 | 🟢 Galileo thấy các vệ tinh của Sao Mộc ngày 7/1/1610 (Sidereus Nuncius, 3/1610) | GAL | 31 |
| 28 | 🟢 *Nguồn gốc các loài* xuất bản 24/11/1859: chung tổ tiên, phân nhánh, chọn lọc tự nhiên | OOS | 32 |
| 29 | 🟢 Sẻ Galápagos: ví dụ kinh điển về đa dạng mỏ; thu mẫu trên chuyến Beagle; lúc đó Darwin chưa nhận ra tầm quan trọng của chúng | DF | 33 |
| 30 | 🟢 Hơn 99,9 % loài từng sống đã tuyệt chủng | EXT | 36 |
| 31 | 🟢 Chữ viết: Lưỡng Hà ~3400–3100 TCN, Ai Cập ~3250 TCN ("khoảng 5.000 năm") | WRI | 42 |
| 32 | 🟢 *Homo erectus*: kéo dài gần 2 triệu năm; loài người đầu tiên có dáng cơ thể giống người, đầu tiên rời châu Phi (lời đọc giữ "thường được coi là"); Dmanisi (Gruzia) 1,78–1,85 triệu năm; Java (Sangiran, Mojokerto) 1,6–1,8 triệu năm | HE | 44, 45 |
| 33 | 🟢 Chi *Homo*: mẫu hàm LD 350-1, Afar (Ethiopia), 2,8 triệu năm | HOMO | 46 |
| 34 | 🟢 *Homo sapiens* xuất hiện ở châu Phi ít nhất ~300.000 năm trước | HS | 47 |
| 35 | 🟢 Neanderthal, Denisova cùng thời; gen của họ còn trong người hiện đại ngoài châu Phi (tới ~6 %) — video chỉ nói "một ít gen… nhiều người" | HS | 49 |
| 36 | 🟢 Ảnh sọ: bản đúc *Homo erectus* Hòa Huyện (Hexian), Bảo tàng Cổ động vật Trung Quốc | Commons | 43, 44 |

Phép tính tự làm (thang "4,54 tỷ năm = 1 năm", 1 năm = 365,25 ngày), video ghi "Sơ đồ · tự tính theo tỷ lệ":

| Mốc | Tuổi | Trên lịch |
|---|---|---|
| Stromatolite | 3,48 tỷ | 27/3 |
| Oxy tích tụ (GOE) | 2,43 tỷ | 19/6 |
| Kỷ Cambri | 538,8 triệu | 18/11 |
| Khủng long thống trị | 201,3 triệu | 16/12 |
| Tiểu hành tinh K–Pg | 66 triệu | tối 26/12 |
| 2 triệu năm | 2 triệu | 31/12, 20:08 (còn 3 giờ 52 phút) |
| Homo sapiens | 300.000 | 23:25 (35 phút cuối) — dùng ở thumbnail B |
| Chữ viết | ~5.400 | 23:59:22 (37,5 giây) → "chưa đầy 40 giây" |
| Copernicus 1543 | 483 năm | 23:59:57 (3,4 giây) |
| Darwin 1859 | 167 năm | 23:59:59 (1,2 giây) |

Không dùng / đã sửa:
- 🔴 Ảnh `s08-dinosaur-fossil.jpg` là *T. rex* (kỷ Phấn trắng), KHÔNG phải kỷ Jura → nhãn "Bản đúc T. rex “Stan”", lời đọc không gọi nó là khủng long Jura; dùng nó cho chuyện T. rex vs Stegosaurus.
- 🟠 Đồng hồ địa chất `s14-geologic-time.png` chữ Tây Ban Nha, có dòng "2 Ma: Primeros Homininis" (người cổ sớm nhất ~6–7 triệu năm, không phải 2) → chỉ hiện 2 giây làm nền, ghi "Sơ đồ đồng hồ địa chất (tiếng Tây Ban Nha)", phần giải thích dùng lịch tự vẽ.
- 🟠 [PAN] ghi "bắt đầu tách ~175 triệu năm, đầu kỷ Jura" trong khi kỷ Jura bắt đầu 201 triệu năm → video không nêu số tách, chỉ nói "rồi nó nứt ra". Ảnh Pangaea ghi "~200 triệu năm trước" theo tên file Commons.
- 🟡 "Chim chính là khủng long → gà rán là khủng long rán": câu đùa, dựa trên fact 19.
- 🟡 Ảnh dấu chân Daegu (Hàn Quốc): Commons không ghi tuổi → nhãn chỉ ghi nơi.
- Không nêu tuổi sọ Hòa Huyện (không có nguồn đã đọc).

## 2. Nhịp (áp dụng `/Users/luan/Projects/MEGABRAIN/FIRE10/document/youtube/nhip-dieu-video-long-khoa-hoc.md`)

| Mốc | Thời điểm | Áp dụng |
|---|---|---|
| Hook nghịch lý | 0:00–0:09 | "2 triệu năm nghe như vô tận… chỉ là chưa đầy 4 tiếng cuối đêm giao thừa"; montage 6 ảnh 0,47 s/ảnh |
| Thẻ tên/tựa | ~0:14 | title card "HAI TRIỆU NĂM" sau hook |
| 11 chương 17–60 s | xem `metadata/long.md` | mỗi chương mở bằng câu hỏi/"nhưng", đóng bằng câu đùa |
| Hỏi lại / lật lớn | chương 10 (5:04, ~77 %) | "con số hai triệu năm cần một lời đính chính" |
| Điều chưa biết | chương 11 | nguồn gốc sự sống, thời điểm loài người đầu tiên |
| Kết gọi lại mở đầu | 2 cảnh cuối | quay về quả cầu xanh + "nhánh duy nhất biết kể lại câu chuyện" + câu hỏi bình luận |

Câu đùa (một dòng, cuối khối kiến thức): chưa có ai để than nóng · hóa thạch trông như tảng đá vì nó là đá · không cần hẹn hò, không cần quà · họ hàng xa thôi, đừng giận · khớp như hai mảnh ghép · T. rex gần bạn hơn Stegosaurus · khủng long rán · giải trí buổi tối đầu tiên · không điện thoại nào bền thế · Trái Đất bị giáng chức · Darwin chưa nhận ra · một chiếc lá còn xanh · Copernicus 3 giây trước giao thừa · vẫn đủ viết một bài hát rất dài.

## 3. Dựng
- Remotion 4.0.548 (node_modules symlink sang `dong-van-fossil`), 1920×1080, 30 fps. Engine + kit chép từ Long Đồng Văn; `src/diagrams.tsx` mới (Globe từ bản đồ phẳng, Stars, YearCalendar, EveClock, TimeBars, Campfire, Ladder, MiniTree, Jupiter, Layers, Streak, Montage); `src/Scenes.tsx` 55 cảnh.
- Giọng VieNeu Thiện Minh → `speed.py` 1,1x: 424,0 s gốc → 384,4 s, + nghỉ cuối chương 8,7 s.
- Nhạc: `tools/make_bed.py 10` → bed 396,67 s (intro 0–20,6 s nâng ×2,6, đoạn 20,6–57,9 s lặp 10 lần, nối chéo 1,165 s, đuôi 57,9 s–hết).

## 4. Kết quả v1 (2026-12-08)
- `remotion/out/hai-trieu-nam-v1.mp4`: 6:33,0 · 1920×1080 · 30 fps · -14,4 LUFS · true peak -1,4 dBTP.
- Chương: 0:00 / 0:18 / 0:41 / 1:16 / 1:38 / 2:33 / 3:25 / 4:06 / 4:30 / 5:04 / 5:57 (xem `metadata/long.md`).
- Kiểm layout: contact sheet `remotion/out/sheet-v1-*.jpg` (14 tờ, 165 khung) → sửa 15 lỗi (chữ chìm trên nền sáng, nhãn bị cắt/chồng) → `remotion/out/sheet-v2-*.jpg` sạch.
- Cảnh dùng ảnh AI (nhãn "Ảnh tạo bằng AI · Minh họa"): 1 (montage), 4, 5, 7, 8, 11, 18, 19, 51, 53. Cảnh vẽ minh họa: 24–26 (đống lửa). Thumbnail A: nền núi lửa AI (nhãn "Nền: minh họa AI").
