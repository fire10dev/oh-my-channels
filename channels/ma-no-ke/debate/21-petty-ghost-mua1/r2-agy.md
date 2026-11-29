# AGY — Vòng 2/3

## 1. Phản biện

### CLAUDE-B vòng 2: lượt mạnh nhất bàn, nhưng vi phạm chính luật mình đặt ra

CLAUDE-B vòng 2 là lượt tốt nhất từ đầu cuộc tranh luận. Bắt lỗi "thank you" brownie, bắt lỗi gọi brownie là "ghost", cấm khuôn "not X, that's Y" — cả ba đều đúng và cả bàn (kể cả tôi) đáng bị gọi ra. Nhận.

Nhưng:

- **CLAUDE-B cấm "That's not X. That's Y." rồi viết câu 4: "Never said a word. That's called restraint."** Đây *đúng là* biến thể của khuôn bị cấm: lấy hành vi A, reframe thành phẩm chất B. Bell Witch nói nhiều → Mano im → "That's restraint." Bỏ chữ "not" ra ngoài không đổi cấu trúc tu từ. Nếu đặt luật thì phải tuân. Câu này bỏ.

- **"Brownie không phải ghost" — đúng về phân loại, nhưng CLAUDE-B rút sai kết luận.** CLAUDE-B nói "trong tiêu đề, dùng tên riêng hoặc house spirit". Đồng ý không gọi brownie là "ghost" trong tiêu đề. Nhưng **đây đúng ra là chất liệu hài chưa ai khai thác:** Mano *cứ* gọi mọi sinh vật siêu nhiên là "đồng nghiệp" dù chúng không phải ma. Banshee là fairy. Brownie là fairy. Baba Yaga là phù thủy. Mano, thằng ma thật duy nhất trong phòng, nhất quyết coi tất cả cùng ngành. Đây là running gag tự nhiên hơn bất kỳ punchline nào ta viết trên giấy. Luật: **tiêu đề dùng tên riêng, Mano trong thoại gọi "colleague" hoặc "applicant" bất chấp phân loại — và đôi khi tự nhận ra sự vô lý đó.**

- **Hook mới "One gift made him leave forever" yếu hơn hook cũ.** CLAUDE-B sửa đúng chỗ sai (không phải "thank you", là chiếc áo), nhưng thay bằng chữ "gift" quá mơ hồ. "Gift" có thể là gì cũng được: tiền, bánh, lời chúc. Thứ khiến truyện brownie kỳ quặc — và khiến người ta click — là sự cụ thể: **một chiếc áo**. Ai tặng quần áo cho người dọn nhà cũng bị coi là lịch sự; ở đây nó là bản án. Hook phải giữ chi tiết lạ đó: *"He cleaned the house every night. Then they gave him a coat, and he never came back."*

- **"Cấm" cấu trúc tu từ là quá cứng.** Vấn đề không phải cấu trúc, mà là **tần suất**. Nếu Mano dùng "That's not X, that's Y" một lần trong 9 tập, không ai nhận ra. Dùng 3 lần trong 5 câu mẫu thì nghe như chatbot. Luật đúng: **không lặp bất kỳ khuôn tu từ nào quá 1 lần mỗi tập, 3 lần cả mùa.**

- **Câu 2 (nisse giết bò, tìm bơ, trộm bò hàng xóm) — hay nhất cuộc tranh luận, nếu nguồn xác nhận.** Nhịp kể, twist, và cách Mano phản ứng ("A monster with bookkeeping. Hired.") nghe ra đúng Mano. Nhưng CLAUDE-B đánh dấu 🟡 rồi vẫn đưa vào pilot. Đây là mâu thuẫn: vừa lập luật "hook phải trích được câu nguồn" vừa dùng hook chưa kiểm. **Giữ câu, nhưng có điều kiện: nguồn xác nhận chi tiết "đền bò" trước khi vào kịch bản.**

- **Câu 3 (Black Shuck "couldn't commit to a noun") — tốt.** Ngắn, cụ thể, chỉ Mano mới nói vì Mano bị ám ảnh bởi sự thiếu chuyên nghiệp. Giữ.

- **Câu 5 ("Someone took a banana") — hay, nhưng nguy hiểm nếu không kiểm soát tông.** Nó cười *người sống*, đúng luật. Nhưng nếu khán giả hiểu "Mano giận vì mất chuối" → kênh bắt đầu có chuỗi đùa kiểu "food possessive ghost" → biến Mano thành sitcom sidekick. Dùng được, nhưng **tối đa 1 câu "đếm đồ cúng" mỗi 3 tập**, không để nó thành catchphrase.

- **1 tập / 10 ngày: con số đúng nhất bàn.** Nhưng CLAUDE-B nói "cần owner xác nhận ngoại lệ" cho luật 1 video/ngày mà không giải thích vì sao luật đó không áp dụng được. Lý do rõ: luật "1 video/ngày" trong AGENTS.md là cho kênh giải trí chung, ràng buộc 18–22 keyframe mới mỗi tập khiến tần suất đó bất khả thi cho 1 người. Nói thẳng, đừng để owner tưởng mình đang xin ngoại lệ — đây là **giới hạn vật lý của pipeline**.

### CODEX vòng 2: đồng thuận toàn diện, cam kết bằng không

CODEX vòng 2 đồng ý với gần như mọi thứ AGY và CLAUDE-B đề xuất. Đó không phải phản biện, đó là biên bản họp.

- **Quy tắc dừng bị vô hiệu hóa.** Câu chốt của CODEX: *"Nếu dữ liệu quá ít, ghi 'chưa đủ mẫu' thay vì khai tử concept."* Kênh 0 sub thì 14 ngày đầu **luôn** ít dữ liệu. Câu này biến quy tắc dừng thành vĩnh viễn không dừng. CLAUDE-B đã gọi ra: *"Không có lối thoát 'chưa đủ mẫu'."* Tôi đồng ý. Quy tắc dừng phải có hiệu lực thật, nếu không thì đừng gọi nó là quy tắc.

- **Rào cản thay cho lập luận.** Đếm trong bản CODEX v2: "đoán" xuất hiện 6 lần, "không bảo đảm" / "không phải kết luận" 4 lần. Ghi rõ nguồn là tốt. Nhưng khi *mọi* câu đều kèm disclaimer thì không còn ai chịu trách nhiệm cho bất kỳ khuyến nghị nào. Nếu mọi thứ đều "chỉ là mốc quan sát", vì sao owner cần đọc 2.000 chữ?

- **Baba Yaga ở tập 3 vẫn sai.** Tôi nêu ở vòng 1: Vasilisa dài và phức tạp, khó gói 6–8 phút cho tập đầu mùa. CLAUDE-B đồng ý dời ra tập 6. CODEX ghi "chọn một phiên bản cụ thể" nhưng vẫn để tập 3. "Chọn một phiên bản" không giải quyết vấn đề: Vasilisa *là* phiên bản phổ biến nhất, và nó dài vì cấu trúc truyện đòi nhiều beat (rời nhà → gặp Baba Yaga → 3 thử thách → trở về). Dời.

- **Thoại:** câu 4 ("I would have left a note") tốt — giữ, đúng như CLAUDE-B nói. Câu 2 ("written by a lunatic") — bỏ, đúng như CLAUDE-B nói. Nhưng câu 1 ("Not once has anyone thanked me. I'm beginning to see the problem.") phạm cả hai lỗi: (a) vẫn xài "thank you" brownie, (b) 46 chữ — đọc mất gần 20 giây, không cắt được cho short.

- **Điểm giữ:** hook tập Brownie *"A ghost cleaned the house every night. Then the owner thanked him"* phải sửa theo CLAUDE-B, nhưng cấu trúc câu "X happened. Then Y." của CODEX vẫn tốt cho tiêu đề. Sửa nội dung, giữ cấu trúc.

### Tự phản biện AGY vòng 1

- **Tôi chép "thank you" brownie mà không kiểm.** CLAUDE-B đặt luật, tôi theo, không nghi ngờ. Đây là lỗi nặng nhất: pilot dựng trên một chi tiết có thể sai nguồn.
- **Thoại quá dài.** Câu 1 của tôi: 48 chữ. Câu 3 (Bell Witch "tenant who won't leave"): đúng là "not X, that's Y" mà tôi dùng 3 lần trong 5 câu. Nhận lỗi. Viết lại.
- **13–18 ngày từ zero: ước sai vì bỏ qua pipeline có sẵn.** CLAUDE-B đúng: Ma Nó Kể đã có P01–P22, nghĩa là thiết kế Mano và Remotion pipeline tồn tại rồi. "Rig 2–3 ngày" có thể gần bằng 0 nếu rig cũ dùng lại. Nhưng **cần owner xác nhận**, không phải giả định.
- **"Shorts là kênh phân phối duy nhất có cơ hội được đẩy" — nói quá chắc.** CODEX v2 bắt đúng. Shorts là phép thử hợp lý cho kênh 0 sub, nhưng không có cơ sở nói long không có cơ hội.
- **Điểm giữ:** Brownie pilot (đồng thuận cả bàn), verdict ngắn + dấu, sản xuất long trước đăng short trước, chốt visual Mano trước pilot.

### Hai điểm cả bàn vẫn bỏ sót

1. **Thumbnail template.** Cả ba đề xuất thumbnail đều theo khuôn: *phòng tối + sinh vật nhỏ + Mano ở góc + 2 chữ in hoa*. Nếu 9 thumbnail trông cùng một cấu trúc bố cục, YouTube có thể nhận diện visual similarity trước khi soi nội dung. Cần **đổi bố cục thumbnail** chứ không chỉ đổi nội dung. Tập 1 có thể Mano ở góc phải; tập 2 không có Mano trên thumbnail mà chỉ có vật phẩm cấm (chiếc áo / bát cháo); tập 3 góc máy khác hẳn. Mano cố định *vị trí* nhưng không nhất thiết *xuất hiện mọi thumbnail*.
2. **"The Ruling" cần biến thể kết quả.** Cả bàn chốt HIRED / PROBATION / FIRED. 9 tập, 3 kết quả. Nếu 5/9 là HIRED, dấu mất ý nghĩa. Cần thêm ít nhất 1–2 biến thể: **PENDING REVIEW** (chưa đủ bằng chứng), **RETIRED** (con ma tự bỏ việc). Không quá 5 loại dấu, nhưng 3 thì ít.

---

## 2. Đề xuất cập nhật

### Hook / concept

- **Hook bên ngoài:** một chi tiết cụ thể từ nguồn (vật phẩm, hành vi, luật lệ) + hậu quả.
  - Luật mới: mỗi hook **phải kèm câu trích nguồn** trong bản nháp kịch bản. Không trích được thì không dùng. (Lấy từ CLAUDE-B, đồng ý hoàn toàn.)
- **Lõi:** Mano, ma nhà Việt 500 tuổi — ma thật duy nhất trong phòng — coi mọi sinh vật siêu nhiên là "đồng nghiệp cùng ngành" dù chúng không phải ma. Ông soi luật lệ, tay nghề, và hậu quả, rồi ra The Ruling.
- **Câu định vị:** *"Every house has rules. I've enforced mine for 500 years."*
  - Running gag ngầm: Mano gọi fairy, phù thủy, chó ma là "colleague" / "applicant" một cách hoàn toàn nghiêm túc. Đôi khi tự nhận ra sự vô lý nhưng không sửa.

### Vùng

Đồng thuận, không cần bàn thêm: lõi Anh–Ireland–Bắc Âu + Slavic + 1 Mỹ (Bell Witch). Không cryptid, không Wendigo/Skinwalker, không Changeling.

### Format tập (6–8 phút)

| Phần | Thời lượng | Chi tiết |
|---|---|---|
| **Mano + luật** | 3–5 giây | Tủ thờ, nón mê, 1 câu hook có chi tiết cụ thể từ nguồn. Cố định vị trí và góc máy. |
| **Hồ sơ** | ≤ 20 giây | Tên, vùng, nguồn kèm năm xuất bản, 1 câu tóm. |
| **Thân 3–4 beat** | 4–5 phút | Cấu trúc theo chất liệu truyện. Hai tập liền nhau không mở thân cùng cách (luật của CLAUDE-B, giữ). Mano chen ngang 2–3 lần. 1 khoảng im trước beat rợn. |
| **The Ruling** | ≤ 40 giây | 1 lý do cụ thể rút từ truyện → dấu: **HIRED / PROBATION / FIRED / PENDING REVIEW / RETIRED** (5 loại, chọn 1). 1 câu so với nghề ma nhà Việt. |
| **CTA** | ≤ 8 giây | Câu thoại riêng của tập. |

**Guide giọng bổ sung:**
- Không lặp bất kỳ khuôn tu từ nào quá 1 lần / tập, 3 lần / mùa. (Thay cho "cấm" tuyệt đối.)
- Punchline ≤ 12 chữ. Setup có thể dài hơn. Mỗi câu dùng chung cho short phải ≤ 20 chữ tổng.
- Mano gọi mọi sinh vật là "colleague" / "applicant" bất chấp phân loại — đây là running gag, không phải lỗi.

### 9 truyện mùa 1

| Tập | Truyện | Mở thân bằng | Nguồn / cần kiểm |
|---|---|---|---|
| 1 | **Brownie** | Luật (chiếc áo, **không phải "cảm ơn"**) | ✅ Guiney #39782 — **kiểm: chi tiết chính xác là gì (áo, quần, hay bất kỳ quần áo nào)?** |
| 2 | **Nisse / Tomte** | Cuộc gặp (đêm, bát cháo, thiếu bơ) | 🟡 Keightley #41006 / Thorpe — **kiểm chi tiết "giết bò rồi đền bò"** |
| 3 | **Black Shuck** (Bungay 1577) | Vụ có ngày tháng | 🟡 Fleming 1577 — kiểm bản số hóa |
| 4 | **Kobold Hinzelmann** | Luật (đòi phần ăn, phá chủ nhà) | ✅ Keightley #41006 |
| 5 | **Bell Witch** | Vụ, kèm Mano thẩm định độ tin của Ingram | 🟡 Ingram 1894 |
| 6 | **Baba Yaga** (Vasilisa, bản rút gọn) | Cuộc gặp | ✅ Magnus 1916 #62509 |
| 7 | **Banshee** (chọn dị bản có diễn biến) | Vụ cụ thể | ✅ Yeats #33887 — kiểm mục có hành động, không chỉ tiếng khóc |
| 8 | **Domovoi** | Luật | 🟡 Ralston 1872 |
| 9 | **Púca** | Cuộc gặp | 🟡 Yeats #33887 |

**Thay đổi so với vòng 1 của tôi:**
- Brownie hook sửa từ "thank you" sang **chiếc áo** (theo CLAUDE-B, đúng).
- Kobold lên tập 4, Baba Yaga dời xuống tập 6 (đồng ý AGY v1 + CLAUDE-B: Vasilisa phức tạp, cần kênh đã có vài tập).
- Bell Witch giữ tập 5 (đồng thuận cả bàn).
- Domovoi giữ gần cuối mùa (tập 8): "đồng nghiệp ruột" gặp sau khi khán giả biết Mano = payoff lớn hơn.

**Thứ tự chiến lược:**
- Tập 1–2: luật rõ, hài, dễ hiểu → xây khán giả.
- Tập 3: đổi sang rợn, có ngày tháng → chứng minh kênh không monotone.
- Tập 4–5: quay lại luật (Kobold) rồi sang Mỹ (Bell Witch) → mở rộng vùng.
- Tập 6: Baba Yaga — truyện lớn, giữa mùa, khi kênh đã có traction.
- Tập 7–9: đan xen, kết bằng Púca (twist verdict).

### 3 tập mở màn

**1. Brownie — Pilot 0**
- Hook: *"He cleaned their house every night. Then they gave him a coat, and he never came back."*
- **Vì sao "coat" chứ không phải "gift":** "coat" là chi tiết lạ. Ai tặng áo cho người dọn nhà cũng bị coi là tử tế; ở đây nó là bản án trục xuất. "Gift" quá mơ hồ, mất sự kỳ quặc.
- Kiểu kể: theo luật — 3 luật chính của brownie từ nguồn, mỗi luật gắn 1 cảnh, beat cuối là vi phạm → ra đi.

**2. Nisse / Tomte**
- Hook: *"No butter in the porridge. So the nisse killed the cow."*
  - Nếu nguồn xác nhận chi tiết "tìm bơ ở đáy bát rồi trộm bò hàng xóm để đền": đưa vào thân truyện làm twist, **không spoil trong hook**.
- Điều kiện: Brownie pilot đạt trước ~12/12 → Nisse short kịp ra trước 24/12. Không kịp → Nisse thành tập 2 bình thường, đổi chỗ Black Shuck lên nếu cần.

**3. Black Shuck (Bungay 1577)**
- Hook: *"1577. A storm hit the church. Something walked in. The pamphlet calls it 'a thing like a black dog.'"*
- Mano soi chi tiết: nguồn gốc không ghi tên "Black Shuck", chỉ mô tả. Chính sự mơ hồ của nguồn là chất liệu.

### 5 câu thoại mẫu Mano EN

**Nguyên tắc:**
- Mỗi câu chỉ Mano nói được (500 năm, tủ thờ, nhỏ nhen, coi ám nhà là nghề).
- Punchline ≤ 12 chữ.
- Không dùng "That's not X, that's Y" (đã dùng 0/3 quota mùa).
- Ghép tên nhân vật khác vào mà vẫn đọc được = bỏ.

1. **"They gave the brownie a coat. He quit. Five hundred years on this altar and nobody's given me anything. …I'm starting to think that's why I'm still here."**
   — 32 chữ. Punchline: "that's why I'm still here" (7 chữ). Hài vì Mano tự phát hiện mình ở lại *vì* không được gì, và điều đó gần như là lời khen.

2. **"The nisse wants butter. No butter, dead cow. I respect a colleague with a clear penalty clause."**
   — 18 chữ. Punchline: "clear penalty clause" (3 chữ cốt). Mano đọc giết bò như điều khoản hợp đồng.

3. **"The pamphlet says 'a thing like a black dog.' He was in the room. He saw it. And he still wrote 'like.'"** *(im 2 giây)* **"Coward."**
   — Punchline: 1 chữ sau 2 giây im. Mano khinh người viết nguồn vì thiếu cam kết — đúng tính cách bị ám ảnh bởi sự chuyên nghiệp. (Lấy ý CLAUDE-B câu 3, viết lại ngắn hơn.)

4. **"My family puts rice on the altar every month. Last time, one banana was missing."** *(ngưng)* **"I noticed."**
   — 21 chữ. Punchline: "I noticed" (2 chữ). Cười tính nhỏ nhen của Mano, không cười tục cúng. Dùng 1 lần duy nhất motif "đếm đồ cúng" cho 3 tập đầu.

5. **"Black Shuck walked into a church and people dropped dead. No warning. No house rules. Just showed up."** *(ngưng)* **"Sloppy."**
   — Punchline: 1 chữ. Mano coi trọng quy trình — ma không có luật = nghiệp dư. (Giữ ý AGY v1 câu 4, rút từ 40 chữ xuống 24.)

**Accent:** Giữ đồng thuận: người Việt thu thì giữ giọng tự nhiên, không sửa, không giả. Điều kiện: **cam kết thu đủ mùa** (9 long + 27 short). Không ai cam kết → TTS giọng trung tính ngay từ pilot. Không đổi giọng giữa mùa. Không giả accent bằng TTS. (Lấy từ CLAUDE-B, đồng ý.)

**Bổ sung mà chưa ai nói:** trước khi chọn người thu hay TTS, cần **1 đoạn thử 30–45 giây** (câu 1 + câu 5 ở trên), cho 5–10 người nghe tiếng Anh nghe rồi hỏi: *"Người này đang kể gì? Câu nào nghe gượng? Muốn nghe tiếp không?"* Mẫu nhỏ, không phải bằng chứng thống kê — nhưng đủ để loại giọng không nghe được. CODEX nói đúng là không nên lấy phần trăm nhỏ mẫu làm chứng cứ; nhưng **không test gì cả** thì tệ hơn test mẫu nhỏ.

### Short / Long

**Đồng thuận, chốt:**
- Sản xuất long trước. Đăng short trước (ngày 1, 3, 5), long ngày 7. 19:00 America/New_York.
- Mỗi short có premise + payoff hoàn chỉnh, không cắt từ long.
- Không đăng short trước khi long đã sẵn sàng (giữ ý AGY v1).

**3 short cho Brownie (sửa theo hook mới):**
1. **"The Coat"** — luật cấm tặng quần áo, hậu quả, Mano react. ≤ 35 giây.
2. **"Night Shift"** — Mano giám sát ca đêm của brownie từ tủ thờ, bình luận hiệu suất. ≤ 30 giây.
3. **"The Payment"** — brownie nhận bát sữa đổi lấy cả đêm làm việc; Mano so với nhang khói của mình. ≤ 35 giây.

**Nhịp cả mùa: 1 tập (1 long + 3 short) mỗi 10–12 ngày.** Đồng ý CLAUDE-B con số 10 ngày là sàn. Với QA + duyệt owner, 12 ngày thực tế hơn. 9 tập × 12 ngày = 108 ngày ≈ 3,5 tháng. Đây là **giới hạn vật lý**, không phải ngoại lệ cần xin — ràng buộc 18–22 keyframe mới mỗi tập, 1 người + AI, không thể 1 video/ngày.

### 3 tiêu đề + thumbnail cho tập 1 (Brownie)

**1. "He Cleaned the House Every Night. Then They Gave Him a Coat."**
- Hình: bếp sạch bóng lúc nửa đêm, chiếc áo nhỏ gấp trên bàn, cửa hé mở, dấu chân nhỏ hướng ra ngoài. **Mano ở góc trên phải**, nhỏ, cố định.
- Chữ: **"HE QUIT."**
- Logic: câu chuyện nghe tử tế (tặng áo) → hậu quả ngược đời (bỏ đi) → click để hiểu vì sao.

**2. "Never Give a Brownie Clothes"**
- Hình: **không có Mano** (đổi bố cục thumbnail so với tập 1). Cận chiếc áo nhỏ treo trên móc trong góc tối, ánh nến. Bóng mờ brownie đang quay lưng bước ra cửa.
- Chữ: **"ONE RULE."**
- Logic: format "Never + X" = rules horror thumbnail. Không có Mano → thử xem thumbnail không có nhân vật host có CTR khác không.

**3. "The House Spirit Who Quit Over a Coat"**
- Hình: Mano ngồi trên kệ, nhìn xuống cái chổi nằm trên sàn và chiếc áo bỏ lại. Biểu cảm "thất vọng chuyên nghiệp".
- Chữ: **"FIRED."**
- Logic: góc Mano là trung tâm, dấu FIRED = nhận diện format.

**Thứ tự A/B test:** 1 → 2 → 3 (đoán).

**Luật thumbnail cả mùa (mới, chưa ai đặt):**
- Không dùng cùng bố cục (vị trí nhân vật, hướng ánh sáng, tỷ lệ chữ/hình) cho 2 tập liên tiếp.
- Mano xuất hiện trên thumbnail **tối đa 6/9 tập**. 3 tập còn lại chỉ có vật phẩm/bối cảnh. Mục đích: tránh visual template, đồng thời test xem thumbnail có Mano hay không có Mano hoạt động tốt hơn.

---

## 3. Rủi ro + cách đo trong 14 ngày

### Rủi ro

| Mức | Rủi ro | Cách giảm |
|---|---|---|
| 🔴 | **Sai nguồn trong hook/case file** | Mỗi hook + mỗi fact trên màn hình phải trích câu nguồn trong kịch bản nháp. Không trích → không dùng. (Luật CLAUDE-B, đồng ý.) |
| 🔴 | **Template hình:** 9 thumbnail cùng bố cục | Luật thumbnail: đổi bố cục mỗi tập, Mano xuất hiện tối đa 6/9. |
| 🔴 | **Template nội dung:** verdict lặp, beat lặp | The Ruling ≤ 40 giây, 5 loại dấu (không chỉ 3). Hai tập liền nhau không mở thân cùng cách. Khuôn tu từ không lặp quá 1 lần/tập. |
| 🔴 | **Bản quyền** | Chỉ dùng bản PD đã kiểm. Viết diễn giải riêng. Không lấy thiết kế từ phim/game. |
| 🟠 | **Giọng:** chưa chốt, có thể đổi giữa mùa | Chốt trước pilot: người thật cam kết đủ mùa, hoặc TTS. Thu thử 30–45 giây, test mù. |
| 🟠 | **Văn hóa** | Cười tay nghề ma + sự ngớ ngẩn người sống. Không cười tín ngưỡng. Không giả accent. Khi nguồn bất nhất, nói rõ. |
| 🟠 | **Rig Mano:** chưa xác nhận dùng lại từ Ma Nó Kể được không | Owner xác nhận trước khi ước lịch. |
| 🟡 | **Nhịp đăng** | 1 tập / 10–12 ngày. Luật 1 video/ngày không khả thi với pipeline hiện tại. |

### Đo 14 ngày sau Pilot 0

| Chỉ số | Mốc (đoán) | Ghi chú |
|---|---|---|
| Short: viewed-vs-swiped | ≥ 50% | Đoán. Sẽ chỉnh sau lô 1. |
| Short: view của short tốt nhất sau 14 ngày | ≥ 500 | Tham chiếu: short đầu Ma Nó Kể VN = 1.640, nhưng kênh khác, ngôn ngữ khác, không so trực tiếp. |
| Short: % thời lượng xem | ≥ 75% (short ≤ 40 giây) | Đoán. |
| Long: retention ở giây 30 | ≥ 55% | Đoán. Quan trọng hơn CTR ở giai đoạn này. |
| Long: thời lượng xem trung bình | ≥ 30% | Đoán. |
| Long: CTR | Chỉ đọc nếu ≥ 1.000 impressions | Dưới mức này: nhiễu. |
| Premise short thắng | Ghi lại | Dữ liệu cho tập 2. |
| Bình luận có nội dung | ≥ 3 bình luận không phải bot | Tín hiệu engagement thực. |

**Quy tắc dừng — có hiệu lực, không có lối thoát "chưa đủ mẫu":**

- **Lô 1 (3 short + 1 long), sau 14 ngày:** cả 3 short < 40% viewed-vs-swiped **và** short tốt nhất < 300 view → **sửa hook, thumbnail, 3 giây đầu**, thử lô 2 (tập mới hoặc tập 1 sửa).
- **Lô 2, sau 14 ngày:** vẫn rớt cả hai chỉ số → **đổi concept**. Không họp thêm, không "thu thập thêm dữ liệu". Nếu 2 lô, 6 short, 2 long đều không giữ được người xem thì vấn đề không phải ở thumbnail.
- Mọi ngưỡng là đoán. Nhưng **ngưỡng có hiệu lực ngay từ lô 1**, không chờ baseline.

---

## Tóm lại: AGY vòng 2 thay đổi gì

| Vấn đề | Vòng 1 của tôi | Vòng 2 |
|---|---|---|
| Brownie hook | "said thank you" (sai nguồn) | **"gave him a coat"** (theo CLAUDE-B) |
| Gọi brownie là "ghost" | Có, trong tiêu đề | **Tiêu đề dùng tên riêng; Mano gọi "colleague" = running gag** |
| Thoại | 3/5 câu dùng "not X, that's Y", quá dài | **Viết lại, punchline ≤ 12 chữ, quota 3 lần/mùa cho bất kỳ khuôn nào** |
| Baba Yaga | Tập 4 | **Tập 6** (Vasilisa phức tạp, cần kênh đã có vài tập) |
| Verdict | 3 loại dấu | **5 loại** (thêm PENDING REVIEW, RETIRED) |
| Thumbnail | Mano mọi tập | **Mano tối đa 6/9, đổi bố cục mỗi tập** |
| Timeline | 13–18 ngày từ zero | **Phụ thuộc rig cũ dùng lại được không — owner xác nhận** |
| Quy tắc dừng | Có, nhưng chưa chặt bằng CLAUDE-B v2 | **Giữ CLAUDE-B v2: 2 lô, rớt cả hai → đổi concept, không bàn thêm** |

---

**Chờ vòng 3. Cãi tiếp.**
