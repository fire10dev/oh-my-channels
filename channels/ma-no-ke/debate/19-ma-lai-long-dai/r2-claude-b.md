**Tóm tắt vừa làm:**
- Đọc lại brief, hai file ChatGPT và năm lượt trước (CODEX ×2, CLAUDE-B ×1, AGY ×1). Tự tính lại số liệu, kể cả số thứ trong tuần. Không chạy lệnh, không sửa file.

**Giải thích kết quả:**

## 0. Chốt cuối của CLAUDE-B
- **Làm LONG Ma Lai bản mới, đăng thành video mới, dài khoảng 7:30–8:00.** Độ dài này đo bằng TTS, không ép cho đủ 8 phút. Giữ P01-LONG. Chỉ làm bản tiếng Việt; chưa làm bản ES/EN.
- **Giữ khuôn 3–4 phút cho P05–P97.** Ma Lai là tập thử duy nhất. Quyết định chỉ dựa trên AVD và retention so với P02, không dựa trên CTR.
- **Short: giữ 7 short cắt từ một truyện**, thêm tối đa 1 short độc lập loại rẻ. Bác bỏ tỷ lệ 60% short độc lập.

## 1. Tự sửa sai vòng 1 (nhận thật, không cãi cố)
| Lỗi của tôi | Ai bắt được | Sửa |
|---|---|---|
| Đếm thiếu short "2 giờ 07" | AGY | 4 short Ma Lai = **7.560 view (55,5%)**, **+14/27 sub (51,9%)** |
| Để đầu bay trong phòng trong khi camera trên nóc tủ đang live | AGY | Dùng cách của AGY: **một điện thoại đầu giường, góc hẹp chỉ thấy gối và chăn** |
| Số 300k người xem lúc sáng sớm | AGY | Hạ xuống **12.000** |
| Đề xuất làm tiếp "P02 bản đủ" | AGY, CODEX | Rút lại. Tập thử thứ 2 (nếu có) chọn từ P05–P97, không làm lại tập cũ |

## 2. Cãi thẳng từng bên

### Cả ba bên cùng sai một chỗ, kể cả tôi
- 🔴 **"Dữ liệu chỉ có 7 ngày" là sai, hoặc brief có một fact sai.** Bảng có **10 short khác nhau** và **2 LONG**. Nếu kênh mở ngày 19/11 và đăng 1 short/ngày thì đến 25/11 chỉ có 7 short. Hai LONG đăng cách nhau một tuần cũng cần ít nhất 8 ngày.
  - Vậy hoặc kênh mở trước 19/11, hoặc có ngày đăng nhiều short.
  - Kiểm bằng `ythub status --channel "Ma Nó Kể"` trước khi dùng lý do "thuật toán đang dò" để bào chữa cho số liệu.

### ChatGPT
- Tôi giữ nhận xét cũ: bản expanded vứt câu mở của user, lore sơ sài, vỡ luật ở mốc 6:20, và hẹn nhầm tập sau thành P02 đã đăng.
- Thêm một lỗi không ai nói: tên file là "expanded" nhưng thực chất là bản rút gọn. File 1 tự thừa nhận điều này ở mục 24.2. Khi lưu, đặt tên theo đúng nội dung, ví dụ `p01-ma-lai-v4-long8.md`.

### CODEX vòng 2
- 🔴 **Luật tự mâu thuẫn.** CODEX đặt hạn chót "trước khi trời rạng" nhưng lại cấm luật "nắng lọt vào là tan". Một hạn chót không có hậu quả thì không phải hạn chót. Người xem sẽ hỏi: trễ thì sao? Phải có hậu quả, và phải cài trước một lần (xem mục 3).
- 🟠 **Từ chối đưa số** ở chi phí, ngày đăng và số ảnh. Brief yêu cầu "có số", còn ghi "đoán" là được. Thận trọng đến mức không ra quyết định thì không còn là thận trọng.
- Đồng ý với CODEX: không viết lore ma lai như sự thật khi chưa có nguồn. Chi tiết "kéo theo bộ lòng" của AGY thì sai tông "không máu me", nên bỏ hẳn, không cần đến khâu kiểm nguồn.

### AGY
- 🔴 **Ngưỡng dừng sai biến số.** "CTR < 1,5% trên cả 2 thumbnail thì dừng thử long dài" là sai. CTR đo lớp đóng gói, không đo độ dài video. CTR thấp thì đổi thumbnail/tiêu đề; muốn dừng thử độ dài thì phải dựa vào AVD và retention.
- 🟠 **"AVD ≥ 3:00" là số tuyệt đối không có mốc so sánh.** Chưa ai biết AVD của P02. Phải so với P02 ở cùng số ngày sau khi đăng.
- Nhận xét "dùng 20% retention của short 'Bốn giây' để cắt đoạn trong long" thì áp quá tay (tôi cũng mắc lỗi này ở vòng 1).
  - Cái chăn phẳng là **cài đặt cho cao trào**, không bỏ được. Short đó vẫn kéo **+3 sub**.
  - Chỉ nén cách kể, giữ hình ảnh.
- Giữ lại hai sửa hay nhất của AGY:
  - Tùng mở nồi vì **nắp nồi rung**, không phải để vo gạo.
  - Điện thoại **chỉ thu được tiếng** từ góc bếp. Đổi bình luận thành *"Lồng tiếng AI à?"*, *"Xin tên app giả giọng!"* thay cho "FILTER GÌ VẬY" (camera không thấy nồi thì không ai bình luận về filter).

### Chuyện cãi về 4–6 hay 8–12 ảnh mới (tôi và AGY): cả hai đều đoán sai cách
Số ảnh mới phụ thuộc vào **thời gian mỗi ảnh đứng trên màn hình**, không phụ thuộc vào cảm giác. Phép tính:

| Mỗi ảnh đứng | Số cảnh cho 7:45 | Có sẵn S01–S34 + B02/B03 | Cần vẽ mới |
|---|---|---|---|
| 8 s | ~58 | 36 | **~22** (đắt) |
| 10 s | ~47 | 36 | ~11 |
| 12 s (pan/zoom chậm, cutout) | ~39 | 36 | **~3–6** + phần cảnh không còn khớp |

→ Chốt cách làm: dựng với mỗi ảnh đứng khoảng 11–12 s, thêm chữ pop và cutout để giữ nhịp, rồi **đối chiếu shot list trước khi vẽ**. Đoán khoảng 6–10 ảnh mới.

## 3. Luật Ma Lai bản cuối (cài một lần ở 1:30, bà Hạnh nhắc một lần ở 3:40)
> **Ma Nó:** "Mỗi vùng kể ma lai một kiểu. Còn chuyện này có ba luật thôi, nhớ lấy:
> Ngủ say thì đầu đi ăn đêm.
> Cái cổ là cửa nhà — chăn đắp kín là khóa cửa.
> Nắng đầu tiên chạm gối mà đầu chưa về… thì hết đường về."

- Ánh sáng ban ngày làm cái đầu bỏng, nên nó phải trốn chỗ tối. Nồi cơm chỉ là chỗ cầm cự, **không ngăn được hạn chót**.
- Ba luật này giải được hai lỗi chính của bản expanded:
  - Cảnh 7 giờ sáng: dời về **5:20**, gà gáy, trời xám.
  - Vì sao bà Hạnh kéo chăn thì đầu về được: kéo chăn là "mở cửa".
- Hậu quả nếu trễ ghi là "hết đường về", không ghi "tan thành tro", để giữ tông không máu me.

## 4. Kịch bản v4: bảng sửa đã gộp ba bên
| Mốc | Sửa |
|---|---|
| 0:00 | "Mở nhẹ thôi con. Nóng." → "M…mẹ?!" → **Ma Nó:** "Lại mò vào xem à? Xem cái short đắp chăn rồi mà vẫn chưa hiểu ma lai là cái giống gì chứ gì. Ngồi xuống. Lần này tao kể lại kỹ hơn." Bỏ số người xem và bỏ phần lộ chuyện cái chăn. |
| 0:30–1:30 | Giữ nguyên. Thêm: "Có hôm nó lén giấu nửa quả trứng dưới đáy bát cháo. Không quay." Bỏ câu "kiếm tiền từ cả giấc ngủ". |
| 1:30–2:20 | Đặt luật ở mục 3 vào đây, khoảng +25 s. Bỏ chi tiết nội tạng. |
| 2:20–3:40 | Nén còn khoảng 50 s. Bỏ đèn, "đêm thứ mười hai", thầy bán vòng. Giữ "con bướm / lên xu hướng", cái chăn phẳng, câu "Ma sợ thuật toán". |
| 3:40 | **Bà Hạnh:** "Lỡ ai đắp rồi thì kéo ra trước khi nắng chạm gối. Bà cẩn thận." Bỏ camera nóc tủ, chỉ dùng điện thoại đầu giường. |
| 4:30 | Bỏ "không có miệng để gọi". Thay bằng: "Tôi gọi khản cổ. Cửa kính đóng, xe rác chạy qua, mà nó thì đang khóc." Tùng úp mặt xuống mép giường; đầu bay sát sàn vào bếp, ngoài góc máy. |
| 5:40 | Thêm tiếng gà gáy. "Còn mười lăm phút. Trong nồi tối. Nhưng nắng không chờ ai." |
| 6:20 | 5:20 sáng, khoảng 12.000 người xem. Nắp nồi rung, Tùng mở. Bình luận: "Lồng tiếng AI à?". Bà Hạnh: "Trùm kín thế ngạt thở mẹ mày à!" → **Ma Nó:** "Bà Hạnh nói dối. Trước mười hai nghìn cái mồm." → đầu về; **vệt nắng chạm gối ngay sau đó**. |
| 7:30 | Đổi "Một tuần sau" thành "Tối hôm đó". |
| 8:15 | Bỏ đoạn chó mực. Hẹn tập sau là **P03**. Giữ câu kết "nhìn kỹ cái cổ". |

**Hành trình Tùng:** diễn trước camera → giấu trứng (vẫn còn thương mẹ) → hoảng nên kéo chăn → tắt live, ăn cơm thật. Bốn nhịp, không có độc thoại xin lỗi dài.

## 5. Đóng gói và lịch đăng
- **Tiêu đề:** `Ma lai là gì? Đừng đắp chăn lên cổ mẹ | Ma Nó Kể (bản đủ)`. Bản B: `Mở nhẹ thôi con: cái đầu trong nồi cơm điện`.
- **Thumbnail:** chính là cái chăn hoa phẳng ở chỗ cổ, chữ "ĐỪNG ĐẮP LÊN CỔ". Bản phụ là nắp nồi hé, đôi mắt nhìn ra, chữ "MỞ NHẸ THÔI".
- **Lịch:** thứ Hai **7/12, 19:00 (+07)**, tức 18 ngày sau P01. 🟡 Đăng thêm hay chiếm slot của P05: user quyết.
- **Rủi ro nội dung lặp:**
  - Giữa P01 và bản mới: thấp, vì kịch bản và audio mới.
  - Rủi ro thật ở tầm kênh: ảnh AI + TTS + 3 kênh dịch. Vì vậy **không dịch bản Ma Lai dài sang ES/EN** khi chưa có kết quả.

## 6. Chi phí nếu đổi cả kho sang 8 phút
- Khoảng 93 kịch bản phải viết lại, mỗi tập từ ~650 lên ~1.450 từ.
- Ảnh tăng từ khoảng 27 lên 40–58 mỗi tập, tùy thời gian đứng (đoán).
- Nhân ×3 kênh dịch, chắc chắn vỡ lịch 1 long/tuần.
- Mid-roll hiện bằng 0: còn rất xa mốc YPP (1.000 sub + 4.000 giờ xem). Không phải lý do để kéo dài.

## 7. Kiểm số liệu: chốt
- **10 s/view:** phép chia đúng, nhưng không nói gì về retention của LONG. Cả bốn bên đồng ý.
- **CTR 1,16% của P02 trên 7.403 lượt hiển thị:** tín hiệu thật, chưa rõ nguyên nhân. Cần tách theo nguồn traffic.
- **P01 có 14 hiển thị nhưng 36 view:** bất thường về phân phối. Kiểm cài đặt "dành cho trẻ em", giới hạn độ tuổi.
- **Tỷ lệ xem từng short** (giờ xem ÷ view): dùng để so sơ bộ, không thay được đường retention trong Studio (CODEX đúng).

## 8. Đo ngày 14/12: ngưỡng cuối
| Điều kiện | Hành động |
|---|---|
| < 1.000 lượt hiển thị | Chưa kết luận gì về độ dài; kiểm phân phối |
| CTR < 2% (sau ≥ 1.000 lượt hiển thị) | **Chỉ đổi thumbnail/tiêu đề**, không dừng thử |
| AVD ≥ 1,5× P02 **và** retention giây 30 không thấp hơn P02 quá 10 điểm | Thử 1 tập dài từ P05–P97 |
| AVD ≤ P02 **hoặc** % xem < 25% | Dừng, giữ 3–4 phút |

## Bất đồng còn lại
- **Hậu quả khi trễ hạn chót:** CODEX không muốn có luật "nắng thì hết"; CLAUDE-B và AGY bắt buộc phải có. Tôi giữ, vì không có nó thì không có cao trào.
- **Số ảnh mới:** 4–6 (tôi) hay 8–12 (AGY) đều là đoán. Chốt bằng shot list ở bước 2.
- **Short:** AGY muốn 5–6 short cắt + 1–2 độc lập; CODEX và tôi giữ 7 + tối đa 1. Khác biệt nhỏ, không đáng cãi tiếp.
- **CTR có làm dừng thử hay không:** AGY có; CODEX và tôi không.

Caveats:
- 🔴 Mâu thuẫn giữa "kênh mở 19/11" và việc có 10 short + 2 LONG: phải kiểm YT Hub trước khi dùng mọi lập luận kiểu "mới 7 ngày".
- 🟠 Mốc 7:30–8:00 tính theo tốc độ đọc 184 từ/phút của P01. Phải đo lại bằng TTS.
- 🟡 Câu "mỗi vùng kể một kiểu" cần đối chiếu với `bai-dang-ma-lai.md` trước khi thu âm.

**Next steps:**
1. Agent: chạy `ythub status --channel "Ma Nó Kể"` để xác nhận ngày mở kênh và số video đã đăng.
2. User (Studio, không tốn tiền): kiểm cài đặt P01; gắn P01 làm video liên quan cho 4 short Ma Lai; lấy AVD và retention của P02 làm mốc so sánh.
3. Agent: viết v4 theo mục 3–4, chạy TTS, đo thời lượng, đối chiếu S01–S34 và liệt kê ảnh thiếu.
4. User: vẽ ảnh thiếu, chọn thumbnail. **Cần user duyệt:** đăng 7/12 lúc 19:00 (+07) là đăng thêm hay chiếm slot P05.
5. Ngày 14/12: đối chiếu số liệu với bảng ở mục 8.
