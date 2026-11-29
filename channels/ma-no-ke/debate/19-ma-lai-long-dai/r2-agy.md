## PHẦN 1 — PHẢN BIỆN VÒNG 2 (CÃI THẲNG, KHÔNG XÃ GIAO)

### 1. ChatGPT (2 file đính kèm)
- **File 1 (Tổng hợp):** Dài 36 mục nhưng né quyết định, không phát hiện nổi đống lỗi logic trong chính File 2 do mình viết.
- **File 2 (`Ma Lai - expanded version`):** Đặt sai tên (rút gọn chứ không phải mở rộng), vứt câu mở của user, chưa giải thích "Ma Lai là gì", vỡ logic nặng ở nửa sau (7 giờ sáng + gà gáy mà vẫn bảo "trước khi trời sáng"; camera trên nóc tủ đang live nhưng không quay thấy đầu bay; 300k người xem lúc sáng sớm; đầu bảo "không có miệng để gọi"; mở nồi vo gạo khi mẹ đang bất động; kết thúc lại hẹn sang P02 Thần Trùng đã đăng). Giữ lại các set piece đắt (mâm cơm giả, mèo mướp, nồi cơm, 50% doanh thu).

### 2. CODEX (Vòng 2)
- **Cái tốt giữ lại:** Tỉnh táo khi không dùng 14 impressions của P01 hay số 10 giây/view toàn kênh để phán video dài; chỉnh từ mốc 5–7 phút lên trần 7–8 phút; bắt đúng lỗi AGY vòng 1 khi suýt đưa chi tiết chưa kiểm nguồn ("lôi bộ lòng", "Đông Nam Á") vào lời dẫn và nói quá chắc về tỷ lệ view Shorts.
- **Chỗ sai và vẫn an toàn quá ở Vòng 2:**
  1. **Luật tự triệt tiêu cao trào:** CODEX đặt hạn chót *"trước khi trời rạng"*, nhưng lại đòi *"đừng thêm quy tắc nắng lọt vào là tan"*. Một hạn chót không có hậu quả là hạn chót rỗng — người xem sẽ hỏi trễ thì sao, sao đầu không nằm lì trong nồi tới tối hôm sau? Bắt buộc phải cài hậu quả (nhưng bỏ yếu tố máu me: đổi thành *"nắng chạm vào là hết đường về / tan biến"*).
  2. **Né số liệu vận hành dù đề bài cho phép ghi "đoán":** Từ chối ước lượng số ảnh mới, ngày đăng, giờ dựng. Cẩn trọng tới mức không ra được con số để lập kế hoạch sản xuất.
  3. **Bỏ sót mâu thuẫn ngày mở kênh** (19/11 đến 25/11 chỉ có 7 ngày nhưng bảng đã có 10 Short + 2 Long).

### 3. CLAUDE-B (Vòng 2)
- **Cái tốt giữ lại:** Bắt trúng mâu thuẫn dữ liệu *"mở 19/11 nhưng có 10 Short + 2 Long"*; sửa đúng sai lầm của AGY vòng 1 khi dùng CTR làm ngưỡng dừng thử độ dài; chỉ ra đúng việc không đưa chi tiết nội tạng (sai tông *không máu me*); rút đề xuất làm lại P02; giữ đúng bài tính `s/view` cho từng Short.
- **Chỗ vẫn yếu hoặc tính lệch của CLAUDE-B:**
  1. **Chưa chữa xong bệnh lớn nhất của P01 ("chưa ai hiểu Ma Lai là gì"):** Bản "Luật Ma Lai bản cuối" của CLAUDE-B ở 1:30 rút xuống còn có **35 chữ** chỉ nói *đầu đi ăn đêm, cổ là cửa, nắng thì hết đường*. Người chưa biết truyền thuyết Ma Lai vẫn mù tịt: Ma Lai có phải ma người chết không, ban ngày sống sao, dân gian đồn thổi nó làm gì ngoài đời? Bỏ máu me (đúng) không đồng nghĩa với bỏ luôn phần giải thích khái niệm dân gian (sai).
  2. **Bài tính "3–6 ảnh mới" bằng cách lấy `39 - 36` là sai bản chất:** S01–S34 vẽ cho kịch bản 18 phút cũ, **không có sẵn** các cảnh mới ta vừa sửa (hộp giải thích Ma Lai, Tùng giấu nửa quả trứng, góc điện thoại đầu giường, nắp nồi rung lúc 5:20, ánh nắng chạm gối). Ngoài ra, kéo 1 ảnh tĩnh đứng tới **12 giây** trên kênh hoạt hình 2D dễ bị lì nhịp nếu không bù bằng nhiều cutout/text pop (tốn công dựng hơn).
  3. **Chưa nhất quán với Short "4 giây cổ trống":** Vòng 1 chê 20,3% để đòi cắt bớt nhịp 2:20, Vòng 2 lại dùng `+3 sub` để bênh. Chốt rõ: **trong Long phải giữ** vì đó là điểm cài cho cao trào, chỉ nén lời thoại; còn khi làm **Short** thì tránh lấy cảnh này làm hook trơ trọi.

### 4. Tự nhận sai của AGY (Vòng 1)
- **Sai 1 (chí mạng):** Thêm chi tiết *"lôi theo cả bộ lòng lập lòe"* vào hộp lore — vi phạm nguyên tắc **không máu me** của kênh và chưa đối chiếu `bai-dang-ma-lai.md`. Bỏ hẳn.
- **Sai 2:** Dùng `CTR < 1,5%` làm điều kiện dừng thử nghiệm độ dài video (CTR đo packaging, không đo độ dài; CLAUDE-B bắt đúng).
- **Sai 3:** Đặt ngưỡng `AVD ≥ 3:00` khi chưa có AVD thực tế của P02 làm mốc so sánh, và bỏ sót mâu thuẫn ngày mở kênh 19/11 với 10 Short.
- **Sai 4:** Diễn giải 55,5% view Shorts như bằng chứng cho thấy Long dài sẽ thắng (đây chỉ là tín hiệu **chọn đúng chủ đề**, không chứng minh được retention Long).

---

## PHẦN 2 — BẢN CẬP NHẬT ĐẦY ĐỦ (CHỐT CUỐI)

### 1. Có làm lại và đăng LONG Ma Lai 8–9 phút không?
- **Chốt: Có làm 1 tập pilot, mục tiêu tự nhiên ~7:30–8:00** (đo bằng audio TTS thực tế, không cố kéo cho đủ 8:00 chỉ để lấy mid-roll). Lý do chọn Ma Lai: 4 Short Ma Lai đang kéo **7.560 / 13.618 view (55,5%)** và **+14 / 27 sub (51,9%)** — chủ đề mạnh nhất kênh, lại có sẵn bộ S01–S34 + B02/B03 nên chi phí thử rẻ nhất.
- **Đăng thành video MỚI, giữ nguyên P01-LONG (3:34).** Sau khi bản mới lên sóng mới đổi tên P01 cũ thêm `(Bản ngắn 3 phút)`, ghim bình luận + thẻ cuối trỏ sang bản mới. Chuyển link "Video liên quan" trên các Short Ma Lai từ P01 cũ sang bản mới.
- **Rủi ro Reused/Repetitious Content:**
  - Giữa P01 cũ và bản mới: **thấp**, vì viết lại kịch bản (thêm giải mã Ma Lai, sửa logic), thu audio TTS mới, dựng lại timeline và đăng cách P01 cũ ≥ 18 ngày (nếu đăng 7/12).
  - Rủi ro thật nằm ở **cấp độ kênh**: ảnh AI tĩnh + TTS + nhân bản 3 ngôn ngữ (VI/ES/EN). Do đó **tuyệt đối chưa dịch bản dài này sang tiếng Tây Ban Nha / Anh** cho tới khi bản tiếng Việt có số liệu thắng rõ.
- **Đóng gói cụ thể (chọn 1 trong 2 cặp để chạy A/B Test & Compare):**
  - **Tiêu đề A (từ khóa + hook mạnh nhất):** `Ma Lai là gì? Đừng đắp chăn lên cổ mẹ! | Ma Nó Kể (Bản Đủ)`
  - **Tiêu đề B (hình ảnh nghịch dị):** `Mở nhẹ thôi con: Cái đầu trong nồi cơm điện | Truyện Ma Lai (Bản Đủ)`
  - **Thumbnail 1:** Cái chăn hoa phẳng lì ở chỗ cổ trên giường, bóng mờ ngoài cửa sổ, chữ to: `ĐỪNG ĐẮP LÊN CỔ`.
  - **Thumbnail 2:** Nắp nồi cơm điện hé nhẹ, đôi mắt bà Tư nhìn ra trong hơi nước, chữ to: `MỞ NHẸ THÔI`.
  - **Câu mở (0:00–0:25, giữ đúng câu user gợi ý + cold open, không spoil cái chăn):**
    > *(SFX: Nắp nồi cơm bật "cạch".)*
    > **Bà Tư:** "Mở nhẹ thôi con. Nóng."
    > **Tùng:** "M… mẹ?!"
    > **Ma Nó:** "Lại mò vào xem à? Xem cái short đắp chăn rồi mà vẫn chưa hiểu Ma Lai là cái giống gì chứ gì. Ngồi xuống. Để tao kể lại kỹ hơn vụ bà Tư — từ lúc cái đầu còn trên cổ, tới lúc nó suýt hết đường về trong nồi cơm điện."

---

### 2. Chấm kịch bản `Ma Lai - expanded version` và đề xuất sửa từng đoạn

- **Đánh giá tổng thể:** Bản expanded **chưa chữa được lỗi "chưa ai hiểu Ma Lai là gì"** (chỉ nói đầu bay đi ăn khuya), **lê thê ở đoạn 2:20–3:40**, **cao trào bị đẩy muộn xuống 4:30**, và **vỡ logic ở 3:40–7:30** (camera nóc tủ không thấy đầu bay, 300k người xem lúc 5–7h sáng, 7h sáng gà gáy vẫn sống khỏe, Tùng mở nồi vo gạo khi mẹ bất động, không giải thích cơ chế đầu từ nồi bay về cổ).
- **Chốt 1 bộ luật phi máu me (cài 1 lần ở 1:30, đối chiếu lại `bai-dang-ma-lai.md` trước khi thu):**
  - *Bản chất dân gian (chữa điểm yếu chưa hiểu Ma Lai):* Ma Lai không phải hồn ma người chết. Trong nhiều lời kể dân gian, ban ngày họ sống bình thường như hàng xóm; đêm ngủ say, phần đầu tự tách khỏi thân bay đi tìm đồ ăn thừa hoặc đồ tanh. Mỗi nơi kể một dị bản; riêng chuyện bà Tư là loại hiền lành, không hại ai.
  - *3 luật của tập này:* (1) Cổ là cửa nhà — chăn đắp kín cổ là khóa cửa, đầu không lắp lại được; (2) Đầu phải về **trước khi tia nắng đầu tiên chạm gối**; (3) Nắng lên mà đầu chưa nhập thân là **hết đường về** (giữ đồng hồ đếm ngược, không dùng mô tả tan xác máu me). Nồi cơm chỉ là chỗ tối cầm cự lúc trời tờ mờ, không chặn được hạn chót ban ngày.

**Bảng sửa chi tiết theo từng mốc:**

| Mốc (bản cũ) | Lỗi chính | Sửa cụ thể |
|---|---|---|
| **0:00–0:30** | Spoil nguyên nhân đắp chăn; phóng đại "300 nghìn người"; thiếu câu mở user. | Dùng đoạn cold open + câu `"Lại mò vào xem à…"` ở mục 1. Xóa số 300k và câu về cái chăn. |
| **0:30–1:30** | Mạnh (khớp short 61,6%), nhưng thiếu dấu hiệu Tùng còn thương mẹ; câu *"kiếm tiền từ giấc ngủ"* báo trước thừa. | Giữ nhịp mâm cơm giả / bát cháo trắng. Thêm 1 câu ở 1:10: *"Có hôm tắt máy xong, nó lén vùi nửa quả trứng xuống đáy bát cháo cho tôi. Nó tham tiền thật, nhưng chưa mất hết tình."* Xóa câu *"Nó kiếm tiền từ cả giấc ngủ của mẹ"*. |
| **1:30–2:20** | **Chưa giải thích Ma Lai là gì.** | Thêm **30–35 giây "Ma Nó giải ngố"** (đã bỏ máu me): *"Khoan, cho mấy đứa chưa biết 'Ma Lai' là gì. Khác với ma chết oan ngoài nghĩa địa, theo nhiều lời kể dân gian, Ma Lai ban ngày vẫn là người sống, đi chợ nấu cơm như bao bà già khác. Chỉ có đêm ngủ say, đầu mới tự lìa cổ đi kiếm đồ ăn thừa, đồ tanh. Mỗi vùng kể một kiểu, có nơi đồn ghê lắm, nhưng bà Tư thuộc hệ văn minh: không dọa ai, chỉ chia cá thừa với con mèo mướp. Luật của chuyện này có ba điều: cổ là cửa — chăn phủ kín cổ là khóa cửa; đầu phải về trước lúc nắng lên; tia nắng đầu tiên chạm gối mà đầu vẫn ở ngoài… là hết đường về."* Sau đó vào câu dặn *"đừng đắp chăn lên cổ mẹ"* của bà Tư. |
| **2:20–3:40** | **Lê thê (80s):** Kéo dài chuyện lắp thêm đèn, đêm thứ 12, ông thầy bán vòng. | **Nén còn 45–50s:** Bỏ *"lắp thêm đèn"*, *"đêm thứ mười hai"*, bỏ ông thầy phong thủy. Giữ bóng bay 2:07 → đêm sau quay trúng **4 giây cái chăn phẳng chỗ cổ** → clip lên xu hướng, dân mạng đòi quay kiểm chứng. Giữ câu *"Ma sợ thuật toán"* của Ma Nó. |
| **3:40–4:30** | Bà Hạnh lặp lại luật cũ; gắn camera **nóc tủ** khiến lộ đầu bay ở đoạn sau. | Đổi lời bà Hạnh để đặt mức cược: *"Nếu lỡ ai đắp kín cổ rồi, phải kéo ra **trước lúc tia nắng đầu tiên chạm gối**. Chậm một nhịp là hết cứu. Bà cẩn thận."* Đổi camera nóc tủ thành **đặt 1 điện thoại cố định ngay đầu giường, góc hẹp chỉ quay từ bụng đến gối** (đây là điểm chốt vá lỗi camera). |
| **4:30–5:40** | *"Không có miệng để gọi"* (vô lý); Tùng ngồi cạnh giường sao không thấy đầu bay vào bếp; chưa rõ Tùng kéo chăn vì sợ thật. | Sửa: Đầu bà Tư đã ra ngoài cửa sổ lúc Tùng giật mình thấy cổ phẳng. Tùng hoảng loạn tưởng mẹ gặp nạn, kéo chăn trùm kín đầu rồi **gục mặt xuống mép giường khóc**. Bà Tư: *"Tôi gọi khản cổ. Nhưng cửa kính đóng kín, ngoài ngõ xe rác đang chạy ầm ầm, nó không nghe."* Lúc Tùng úp mặt, bà Tư lách khe cửa sổ bay sát sàn vào góc bếp (ngoài góc quay điện thoại). |
| **5:40–6:20** | *"Chưa đến sáng"* mâu thuẫn với 7h sáng; thiếu đếm ngược. | Chèn **SFX gà gáy + trời xám trước bình minh**. Bà Tư trong nồi cơm hé nắp: *"Gà gáy rồi. Chỉ còn mười lăm phút nữa là hửng nắng. Trong nồi tối, nhưng nắng lên là tôi hết đường về."* |
| **6:20–7:30** | 7h sáng vô lý; 300k người xem vô lý; Tùng mở nồi vo gạo vô lý; bình luận "FILTER" sai khi camera không quay tới bếp. | Đổi thành **5:20 sáng**, trời sắp hửng nắng; live còn **khoảng 12.000 người** thức hóng biến từ đêm qua. Tùng thất thần đi ra bếp uống nước, thấy **nắp nồi cơm rung nhẹ** liền mở ra -> *"Mở nhẹ thôi con. Nóng."* Camera từ đầu giường **không quay thấy bếp, chỉ thu được tiếng** -> dân mạng bình luận: *"Lồng tiếng AI à?"*, *"Xin tên app giả giọng!"*. Vệt nắng đầu tiên bắt đầu hắt qua cửa sổ. Bà Hạnh đẩy cửa vào, quát *"Trùm kín thế ngạt thở mẹ mày à!"* (**Ma Nó chen:** *"Bà Hạnh nói dối đấy. Che cho bà Tư trước mười hai ngàn cái mồm trên mạng."*), kéo phăng chăn. Cửa cổ mở -> đầu từ cái nồi đang mở nắp bay vọt về cổ **ngay khoảnh khắc vệt nắng chạm mép gối**. |
| **7:30–8:15** | *"Một tuần sau"* nhảy cóc quá xa. | Đổi thành *"Tối hôm đó"*: Tùng tắt máy, tự nấu mâm cơm thật không quay, ăn hết cùng mẹ. Sáng hôm sau bà Tư đưa tờ giấy **50% doanh thu**. |
| **8:15–kết** | Đoạn chó mực làm xẹp nhịp; **hẹn nhầm tập sau là P02 Thần Trùng đã đăng**. | Cắt hẳn chuyện chó mực. Giữ câu chốt 50% của Ma Nó. Đổi lời hẹn sang **P03** (tập sắp phát hành 30/11). Giữ câu kết trào phúng: *"Đêm nay đắp chăn cho ai trong nhà, nhìn kỹ cái cổ trước đã."* |

- **Hành trình của Tùng:** Đủ 4 nhịp gọn, không cần độc thoại xin lỗi dài: *Diễn live kiếm tiền → Vẫn lén giấu nửa quả trứng cho mẹ → Hoảng loạn kéo chăn vì tưởng mẹ gặp nạn → Tắt camera, ăn bữa cơm thật*.

---

### 3. Chuẩn thời lượng LONG cho cả kênh, chi phí thật & mid-roll
- **Chốt chuẩn kênh:** **Giữ 3–4 phút cho toàn bộ P05–P97.** Chỉ làm 1 tập pilot Ma Lai (~7:30–8:00). Không đụng vào kho 93 tập đã viết khi chưa có kết quả thực tế từ ít nhất 1–2 tập thử.
- **Chi phí sản xuất thật (1 người vận hành, gói AI hạn mức thấp):**
  - *Cho riêng tập pilot Ma Lai:* Đã có 36 hình (S01–S34 + B02/B03). Nếu dựng nhịp 10–12 giây/cảnh (bù bằng pan/zoom, cutout, text pop), bản 7:30–8:00 cần khoảng 38–46 cảnh. Cộng phần cảnh cũ không khớp với các chi tiết mới (hộp giải thích Ma Lai, nửa quả trứng, góc điện thoại đầu giường, nắp nồi rung 5:20, nắng chạm gối, tờ 50%), **đoán cần vẽ mới khoảng 6–10 ảnh** (chốt chính xác sau khi chạy TTS và rà shot list). Công dựng Remotion/SFX tăng thêm **đoán 1,5–3 giờ**.
  - *Nếu chuyển cả P05–P97 lên 8–10 phút:* Viết lại 93 kịch bản (từ ~650 lên ~1.400–1.500 từ/tập), số ảnh tăng gần gấp đôi từ ~25–30 lên **~45–60 ảnh/tập (đoán)**, nhân thêm công dựng cho **2 kênh dịch ES và EN** → chắc chắn gãy lịch 1 long/tuần.
- **Mid-roll (≥ 8 phút):** **Không đáng kể, bằng 0 ở hiện tại.** Kênh mới 27 sub và ~38 giờ xem (chuẩn bật kiếm tiền là 1.000 sub + 4.000 giờ xem Long hoặc 10 triệu view Shorts). Kéo dài chỉ để chạm mốc 8 phút lúc này phản tác dụng nếu làm tụt retention.

---

### 4. Short: Giữ "7 short cắt từ 1 truyện" hay 60% độc lập?
- **Bác bỏ đề xuất 60% short độc lập của ChatGPT.** Lý do: (1) 4 short cắt từ Ma Lai đang tạo **55,5% view** và **51,9% sub** toàn kênh — short cắt từ Long hoạt động tốt nếu dựng tự đủ hiểu; (2) 60% độc lập (~4 short/tuần) bắt buộc vẽ mới toàn bộ, đánh thẳng vào khâu đắt nhất là hạn mức Muse/Gemini.
- **Chốt cơ chế:**
  - Giữ **6–7 short cắt/chế từ truyện Long** cho mỗi dự án (mỗi short phải tự đứng độc lập: 1 hook + 1 twist/quy tắc + payoff, ưu tiên góc *"quy tắc kỳ lạ"* và *"bối cảnh đời thường"*, tránh cắt cụt lủn kiểu *"4 giây clip"*).
  - Nếu muốn thử nghiệm theo gợi ý mở, chỉ chen tối đa **1 short độc lập giá rẻ/tuần** (dạng Ma Nó ngồi nóc tủ trả lời comment hoặc giải thích 1 thuật ngữ dân gian, tái dùng ảnh host có sẵn, 0–1 ảnh mới).
  - Với tập Ma Lai mới: **không đăng lại 4 short cũ**, chỉ cắt thêm **2–3 short góc mới** (bà Hạnh nói dối trước 12k người; đếm ngược tia nắng; hợp đồng 50%).

---

### 5. Kiểm số liệu của ChatGPT
- **Đúng:**
  - P01-LONG mới có 14 impressions nên chưa thể kết luận thất bại vì thời lượng.
  - Phép chia `37,85 giờ ÷ 13.618 view ≈ 10 giây/view` bị Shorts chi phối, không dùng để đo retention Long.
  - CTR 1,16% của P02 (7.403 impressions) là tín hiệu cần rà lại packaging, nhưng phải tách CTR theo nguồn traffic (Browse vs Suggested vs Search) trước khi kết luận do thumbnail.
- **Suy diễn quá hoặc bỏ sót quan trọng:**
  1. **Mâu thuẫn thời gian mở kênh:** Báo cáo ghi 28/10–25/11, brief ghi kênh mở 19/11 (tức chỉ có 7 ngày), nhưng bảng lại có **10 Short + 2 Long** (ở nhịp 1 short/ngày và 1 long/tuần thì cần >7 ngày). ChatGPT không kiểm tra xem có video nào đăng trước 19/11 hay đăng dồn nhiều short/ngày không.
  2. **Bỏ sót hiệu suất từng Short và tỷ trọng Ma Lai:** Tính `giờ xem ÷ view` cho thấy sự chênh lệch rất rõ giữa *"Ba triệu người xem mẹ già ăn cơm"* (**~22,8s / 61,6%**) với *"Bốn giây camera"* (**~7,1s / 20,3%**), và 4 Short Ma Lai gộp lại chiếm **55,5% view / 51,9% sub**. (Lưu ý: đây là phép chia trung bình sơ bộ, không thay thế được biểu đồ retention chính thức trong Studio).
  3. **Bỏ qua lỗi bất thường của P01 (14 impressions nhưng 36 views):** Có thể do cài đặt video (Dành cho trẻ em / giới hạn độ tuổi / từ khóa nhạy cảm *"cái đầu"*) hoặc chưa gắn thẻ Video liên quan từ 4 Short Ma Lai.
  4. **Đặt kỳ vọng sai vào bài đăng Community (`bai-dang-ma-lai.md`):** Kênh 27 sub hầu như không có ai đọc tab Cộng đồng; phần giải mã Ma Lai phải nằm trong video.

---

### 6. Kế hoạch thực hiện & ngưỡng quyết định sau 7 ngày

| Bước | Ai làm & Thời gian | Việc cụ thể |
|---|---|---|
| **1** | **Agent + User (Hôm nay 26–27/11, 0đ)** | Agent kiểm `ythub status` để xác nhận ngày đăng thực tế của 10 Short + 2 Long. User vào Studio: (a) kiểm cài đặt P01-LONG xem có bị dính Kids/giới hạn tuổi khiến chỉ có 14 impressions không; (b) gắn P01-LONG làm "Video liên quan" cho cả 4 Short Ma Lai; (c) lấy **AVD và 30s retention của P02** làm mốc so sánh. |
| **2** | **Agent (27–29/11)** | Đối chiếu `bai-dang-ma-lai.md`, viết kịch bản v4 theo bảng sửa mục 2. Chạy **TTS test trước** để đo thời lượng thực (~7:30–8:00), rồi mới map shot list với S01–S34 để chốt chính xác số ảnh thiếu. |
| **3** | **User (30/11–6/12)** | Vẽ số ảnh thiếu (~6–10 ảnh, đoán), giữ nguyên lịch phát P03 (30/11) và P04 (3/12). Dựng bản **tiếng Việt only** (chưa làm ES/EN), xuất 2 cặp Tiêu đề/Thumbnail chạy Test & Compare. |
| **4** | **User (7/12, 19:00 +07)** | Đăng bản Ma Lai mới (user chọn đăng thêm hay thay slot P05). Chuyển link "Video liên quan" của 4 Short Ma Lai sang video mới này; đổi tên P01 cũ thêm `(Bản ngắn 3 phút)`. Rải 2–3 short góc mới trong tuần sau đó. |

**Đo sau 7 ngày (14/12) và ngưỡng quyết định (ngưỡng vận hành ước lượng):**
- **Nếu Impressions < 1.000:** Chưa kết luận về thời lượng; kiểm tra phân phối và đổi thumbnail/tiêu đề.
- **Nếu ≥ 1.000 Impressions và CTR < 2,0%:** **Chỉ đổi thumbnail/tiêu đề**, KHÔNG dừng thử nghiệm độ dài (vì CTR đo đóng gói, không đo thời lượng).
- **Dừng thử Long dài (giữ chặt 3–4 phút cho P05–P97)** nếu: **AVD ≤ AVD của P02**, HOẶC **tỷ lệ xem trung bình < 25%**, HOẶC **retention giây 30 tụt hơn P02 quá 10 điểm phần trăm**.
- **Thử thêm đúng 1 tập dài từ kho P05–P97 (chọn tập mới, KHÔNG làm lại P02)** nếu: **AVD ≥ 1,5× AVD của P02** VÀ **retention giây 30 không thấp hơn P02 quá 10 điểm**, đồng thời công vẽ không làm vỡ lịch 1 tuần/tập.

---

## PHẦN 3 — CHỖ CÁC BÊN CÒN BẤT ĐỒNG (CHỐT VÒNG 2/2)

1. **Hậu quả của hạn chót bình minh:** CODEX phản đối đưa quy tắc *"nắng chạm vào là hết đường về / tan biến"* nếu sợ gượng; CLAUDE-B và AGY giữ buộc phải có hậu quả thì đồng hồ đếm ngược 5:20 sáng mới tạo được cao trào.
2. **Mục tiêu thời lượng tập pilot:** CODEX thiên về khung an toàn 5–7 phút (chấp nhận trần 7–8 nếu tự nhiên); CLAUDE-B và AGY chốt mục tiêu tự nhiên **7:30–8:00** đo theo TTS.
3. **Ước lượng số ảnh phải vẽ thêm:** CLAUDE-B tính ~3–6 ảnh (dựa trên nhịp 12s/ảnh và phép trừ `39 - 36`); AGY dự tính **6–10 ảnh** do nhiều cảnh sửa góc quay/bối cảnh không thể tái dùng từ S01–S34; CODEX từ chối đưa số trước khi rà shot list.
4. **Cấu trúc Short:** CLAUDE-B giữ 7 cắt từ truyện (+0–1 độc lập nếu rất rẻ); AGY đề xuất 5–6 cắt + 1–2 độc lập giá rẻ; CODEX giữ 7 cắt + tối đa 1 độc lập. (Ba bên đều đồng thuận **bác tỷ lệ 60% độc lập** của ChatGPT).
5. **Câu thoại "ngạt thở" của bà Hạnh:** CODEX muốn bỏ nếu không xử lý khéo; CLAUDE-B và AGY giữ và cho Ma Nó nói thẳng đó là lời nói dối che mắt người xem livestream.
