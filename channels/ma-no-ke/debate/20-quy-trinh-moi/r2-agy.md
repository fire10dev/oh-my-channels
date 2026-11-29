# AGY — Vòng 2/2: Chốt cuối cùng

---

## A. Phản biện — gọi tên, không xã giao

### CODEX (Vòng 2): Trọng tài, không phải đồng nghiệp

**1. Biến mình thành ban tổng hợp.**
Vòng 2 của CODEX đọc như biên bản cuộc họp: "CLAUDE-B nói X, AGY nói Y, khuyến nghị cuối: thử rồi tính." Mỗi điểm tranh chấp đều kết bằng "chưa đủ dữ liệu để chốt" hoặc "chỉ là giả thuyết." Brief yêu cầu *chốt khuyến nghị*, không yêu cầu tóm tắt bất đồng. CODEX né chọn bên ở mọi chỗ quan trọng: quota short ("không chốt quota; pilot tối đa 5"), Veo ("chưa đủ bằng chứng để chốt tỷ lệ"), giọng ("chưa chốt người thật hay TTS"). Nếu cả ba bên đều viết như vậy, user nhận được ba bản nháp thay vì một quyết định.

**2. Xếp "kịch bản và nhịp" #1 mà không đưa khung kịch bản.**
CODEX viết "chưa biết bản 9 phút có đủ diễn biến" — đúng, nhưng **đây là vòng 2**, việc của bạn là đưa cách kiểm hoặc khung viết, không phải lặp lại chẩn đoán rồi dừng. CLAUDE-B Vòng 2 đã đưa khung cụ thể (lời hứa 20 giây đầu, câu hỏi treo mỗi 90 giây, đảo chiều giữa tập, Ma Nó có quyền lợi riêng). Tôi không đồng ý toàn bộ khung đó (xem bên dưới), nhưng ít nhất nó chọn một hướng.

**3. "Tối đa 4 giờ cho pilot, không tính rig" — kỹ thuật kế toán.**
CLAUDE-B gọi đúng: rig là việc lớn nhất pilot, tách ra để con số đẹp là gian lận thời gian. Tôi đồng ý. Pilot đầu tiên: ghi giờ tổng, bao gồm rig.

**4. Pilot 1–2 clip Veo — quá ít để đánh giá.**
CODEX đề xuất "1–2 clip Veo Fast tối đa" trong pilot. Với 75 giây, 1–2 clip ≈ 8–16 giây. Nếu cả hai clip đều OK, user biết gì? Rằng Veo chạy được 2 lần. Nếu 1 clip fail, tỷ lệ thành công = 50%. Mẫu quá nhỏ để quyết có đưa Veo vào pipeline không. Nên dùng 3–4 clip trong pilot (kể cả clip sẽ bị bỏ nếu fail) để có tín hiệu tỷ lệ thành công thực tế. Credit cho 4 clip Fast: 4 × 20 × 2 = 160, vẫn trong trần 200.

**5. Chỗ CODEX đúng, giữ:**
- Rig cần prototype; nếu tách lớp xấu, giảm scope.
- Impression ít → chưa thay được chẩn đoán chất lượng. Thumbnail/tiêu đề làm song song.
- Mỗi con số đều là giả định — đúng, nhưng vẫn phải đưa con số kèm nhãn.

---

### CLAUDE-B (Vòng 2): Tiến bộ lớn nhất, nhưng đẻ thêm phức tạp

**1. Pilot tách biến thể (B1 vs B2) — ý tưởng hay nhất vòng này.**
Đúng: pilot gộp 4 biến (rig + keyframe + Veo + âm thanh) thì thắng cũng không biết Veo có đáng tiền. Tách B1 (không Veo) và B2 (có Veo) là cách duy nhất trả lời câu hỏi "Veo có đáng 200 credit/tập không?" mà không tốn thêm giờ sản xuất đáng kể — Remotion render B2 từ B1 chỉ bằng cách chèn clip vào timeline có sẵn.

**Tôi chấp nhận thiết kế 3 biến thể.**

**2. Pilot 0 trên short — thực tế hơn pilot long.**
Áp rig vào 1 short trước, đo ngay trên YouTube Studio (viewed vs swiped, % thời lượng xem), không tốn credit Veo, không cần dựng pipeline long. Short đang có baseline (4 short Ma Lai), nên có thứ để so. Pilot 0 là bước kiểm rẻ nhất, nhanh nhất.

**Tôi chấp nhận Pilot 0.**

**3. QC hue da bằng script — đòn bẩy kỹ thuật đúng chỗ.**
Mã hex trong prompt không hoạt động (tôi sai ở Vòng 1). Nhưng QC bằng script sau khi tạo ảnh thì hoạt động: crop vùng da, đo hue/saturation, so ngưỡng. Kết hợp với bỏ từ "pale/ghostly" trong prompt chung và dùng ảnh reference ấm. Ba lớp phòng thủ thay vì một.

**Tôi rút lại mã hex trong prompt. Chấp nhận QC script + reference ấm + cấm từ.**

**4. Nhưng: "Veo tự sinh audio" và "kéo style sang 3D" — đúng một nửa.**
Veo 3.1 mặc định sinh kèm audio — đúng, và cần tắt hoặc strip audio sau. Nhưng "kéo style sang 3D bóng bẩy" là **giả định chưa kiểm**: Veo image-to-video lấy ảnh đầu vào làm frame reference, nếu ảnh đầu vào là 2D flat thì output thường giữ style đó `[cần verify ở pilot]`. Đưa vào tiêu chí loại clip (giữ style 2D) là hợp lý, nhưng không nên coi là rủi ro đỏ trước khi thấy output thật.

**5. Khung kịch bản C.1 — cứng quá.**
"Lời hứa trong 20 giây đầu, câu hỏi treo mỗi 90 giây, đảo chiều ở giữa, rợn thật ở 70–80%." Đây là khung retention từ YouTube storytelling nói chung, nhưng Ma Nó Kể là kinh dị trào phúng **từ góc nhìn con ma** — tức đã có twist cấu trúc sẵn (ma kể, không phải nạn nhân kể). Ép "đảo chiều giữa tập" vào mọi tập sẽ thành khuôn mẫu — chính cái mà chính sách inauthentic content nhắm tới. Khung đúng hơn:

- **Có lời hứa rõ trong 20 giây đầu** — giữ, vì short và long đều cần hook.
- **Mỗi 60–120 giây phải có "sự kiện kể chuyện" (tiết lộ, đùa, beat rợn, chi tiết bất ngờ)** — linh hoạt hơn "mỗi 90 giây một câu hỏi treo."
- **Ma Nó phải có stake trong chuyện** — giữ, đây là điểm hay nhất. Ma Nó không chỉ "kể lại chuyện ngày xưa", mà phải có quyền lợi, ý kiến, hoặc bị ảnh hưởng. Đây là thứ làm 98 tập khác nhau.
- **Khoảnh khắc rợn thật đặt ở vị trí tối ưu cho câu chuyện đó**, không ép 70–80%. Có tập rợn ở mở đầu (cold open), có tập rợn ở kết.

**6. "Giờ user 4–5 giờ long + 1,5–2 giờ short" — CLAUDE-B sửa đúng hướng nhưng chưa đủ.**
Tổng = 5,5–7 giờ/tuần + 1 giờ thu giọng = 6,5–8 giờ. Cho dự án cá nhân một người, đây là **nửa ngày cuối tuần mỗi tuần**. Thực tế và cần nói rõ cho user: đây là cam kết thời gian lớn, không phải "tự động hóa." Nếu user chỉ có 3–4 giờ/tuần → giảm xuống 1 long + 3 short mỗi 2 tuần.

**7. "Nhầm gói Gemini với API" — CLAUDE-B bắt đúng lỗi tôi.**
Tôi viết "không tính credit riêng nếu dùng API Gemini Pro" — sai. Gói tiêu dùng (Gemini Advanced) và API (AI Studio / Vertex) là hai hệ thống tính phí khác nhau. Rút lại.

**8. "Token nghẽn ở khung 5 giờ, không phải tổng tháng" — đúng.**
Gói Claude Pro giới hạn theo usage window, không theo tổng token/tháng. Tôi viết "240–360k token/tháng, trong capacity" — sai mô hình. Chỗ nghẽn: một phiên viết + sửa kịch bản dài có thể cạn khung. Giải pháp: viết kịch bản trong phiên riêng, SPEC giao codex, không dồn tất cả vào một phiên.

---

### Chính tôi (AGY Vòng 1): Những chỗ tôi nói quá chắc

| Sai | Sửa |
|---|---|
| Mã hex da (#D4A574) trong prompt | Model ảnh không tuân theo hex. Chuyển sang: cấm từ + ảnh reference ấm + QC script hue da |
| "Không tính credit nếu dùng API Gemini Pro" | Gói tiêu dùng ≠ API. Rút lại |
| "240–360k token/tháng, trong capacity" | Sai mô hình gói. Nghẽn ở khung 5 giờ |
| "Short funnel sang long" nói như cơ chế | Là giả định. Cần đo click-through từ short sang long trong Studio |
| Phân phối = #1 tuyệt đối | Vẫn xếp cao, nhưng CODEX đúng: 14 impression chưa tách được lỗi gói hay lỗi nội dung. Điều chỉnh: **làm song song**, không xếp trước mọi thứ |
| 4–5 giờ user/tập chưa tính short | 6–8 giờ/tuần (long + 5 short + duyệt) |
| "Rig tự làm = original creative work" đối với YPP | Nói quá. Không ai bảo đảm quyết định xét duyệt |

---

## B. Chẩn đoán gốc rễ — bản chốt

| # | Gốc rễ | Bằng chứng cứng | Đòn bẩy |
|---|---|---|---|
| 1 | **Kịch bản 3–4 phút bị kéo; SPEC gắn hình theo câu, không theo beat** | 34 ảnh lặp; v4.3 rối mắt; v4.4 nhạt; builder SPEC gắn ảnh+framing+pop chữ+sfx+comment cho *từng câu thoại* | Viết lại theo beat; codex sinh timeline beat-based; bỏ comment livestream giả |
| 2 | **Host là ảnh tĩnh, AI vẽ lại mỗi cảnh → drift** | Muse thất bại 2 vòng; Ma Nó có mặt ~40% thời lượng × 98 tập | Rig một lần, không bao giờ AI vẽ lại |
| 3 | **Âm thanh không thiết kế** | 4 bài nhạc dùng chung; bible "rợn ở ý" nhưng tai không nghe gì ngoài TTS + nhạc nền | Room tone, foley, khoảng im; tiếng ọc điếu cày = audio logo. Rẻ nhất, không tốn credit |
| 4 | **Ảnh minh họa: prompt "ma mị" lan sang người sống** | Người sống da tái; Muse vòng 2 vẫn sai vài ảnh | Cấm từ ghostly/pale trong style chung + ảnh reference ấm + QC hue script |
| 5 | **Giọng TTS máy, chọn bằng cosine** | Score 0,68; Ma Nó cần châm biếm, ngắt nhịp, thì thào — TTS không diễn được | Test mù; người thật nếu user chịu thu |
| 6 | **Đóng gói yếu** | CTR 1,16%, P01-LONG 14 impression | **Làm song song** với pilot: sửa thumbnail + tiêu đề P01–P04. Chưa đủ dữ liệu để xếp #1, nhưng đủ để không bỏ qua |
| 7 | **Kỹ xảo phủ đều, không có động cơ** | v4.3 nhức mắt; v4.4 quay về slideshow | Chuyển động chỉ khi có lý do kể chuyện. Cảnh đứng yên có chủ đích = kỹ thuật kinh dị hợp lệ |

**Thay đổi so với AGY Vòng 1:** phân phối hạ từ #1 xuống #6 (làm song song, nhưng không phải gốc đã xác nhận). Thêm SPEC vào #1 thay vì tách riêng.

---

## C. Quy trình mới — bản chốt

### Dựng nền (một lần)

| Bước | Tool · ai làm | Đầu vào → đầu ra | Khóa nhất quán |
|---|---|---|---|
| **N1. Rig Ma Nó** | Agent tách lớp; **inpaint vùng bị che** (thân sau tay, dưới nón) bằng Gemini edit, 1 lần, user duyệt. 3 trạng thái miệng (đóng, mở nhỏ, mở rộng) đồng bộ amplitude envelope. Mắt ×3 trạng thái, chớp ngẫu nhiên. Khói điếu cày: sprite loop. | Ảnh master đã duyệt → 5–6 lớp PNG | Ma Nó **không bao giờ** được AI vẽ lại. Nếu tách lớp xấu (viền lộ, inpaint hỏng) → giảm scope: chỉ chớp mắt + khói + nghiêng nón, không tách tay. |
| **N2. Preset biểu cảm** | Remotion: 6–8 preset (kể bình thường, cười rung, cúi thì thào, giật mình, nhìn ngang, rít điếu) | Thư viện preset gọi bằng tên trong timeline | Biến thể = tổ hợp lớp + scale/rotate/opacity. Thêm preset khi cần. |
| **N3. Style tách biệt** | Agent lập template prompt + ảnh reference người sống chiếu sáng ấm. Script QC: crop vùng da, đo hue/saturation, ngưỡng loại ảnh tái. Cấm "pale/ghostly/ethereal" trong prompt người sống. | Template prompt + script QC + ảnh reference | 3 lớp phòng thủ: (1) cấm từ, (2) reference ấm, (3) QC tự động |
| **N4. Thư viện âm** | Freesound CC0 + thu thủ công nếu có mic; ACE-Step cho bed nhạc | ~30 âm nền: room tone nhà gỗ, tắc kè, dế, mưa mái ngói, gió luồn, cửa gỗ kẹt, bước chân, sàn gỗ kêu, chuông chùa xa, tiếng ọc điếu cày | License vào `LICENSES.csv`. Tiếng ọc điếu cày = audio logo mở mỗi tập. |
| **N5. Template Remotion mới** | Agent code; user duyệt preview | Layout: host rig cố định + vùng minh họa + sub. **Bỏ comment livestream giả.** Pop chữ chỉ cho từ khóa kinh dị, không phải mọi câu. | Mọi tập cùng "look". Timeline beat-based, không sentence-based. |

### Mỗi tập

| # | Bước | Tool · ai làm | Đầu ra | Ghi chú |
|---|---|---|---|---|
| 1 | **Biên tập kịch bản** | Claude viết/sửa; user duyệt | 6–9 phút (do chuyện quyết). Beat sheet 18–22 beat. **Khung:** hook có lời hứa rõ trong 20 giây đầu; sự kiện kể chuyện (tiết lộ, đùa, beat rợn, chi tiết bất ngờ) mỗi 60–120 giây; Ma Nó có stake trong chuyện; ≥2 chi tiết dân gian có nguồn; khoảnh khắc rợn thật đặt ở vị trí tối ưu cho câu chuyện đó (không ép 70–80%). | Viết trong phiên Claude riêng để tránh cạn khung 5 giờ. |
| 2 | **Timeline beat-based** | **codex** sinh SPEC/timeline mới | 18–22 beat: `host` / `still` / `host+still` / `i2v`. Mỗi beat = 1 đơn vị, không phải mỗi câu. Pop chữ chỉ ở beat cần nhấn. | Tiết kiệm token Claude. |
| 3 | **Giọng** | Ma Nó: phương án thắng test mù (người thật nếu user thu, hoặc Gemini TTS / VieNeu). Vai phụ: VieNeu nếu đạt. | WAV thoại tách theo vai | Cosine chỉ lọc lỗi rõ (<0,6). ElevenLabs = phương án B, chỉ thêm sau khi xác nhận giá + chất lượng tiếng Việt. |
| 4 | **Keyframe** | Gemini Image / Nano Banana + reference + bảng style N3. Muse = dự phòng. | 18–22 ảnh mới, 0 ảnh lặp. QC hue da tự động → user duyệt. | Duyệt ảnh TRƯỚC bước 5. Ảnh sai → vẽ lại, không chữa hậu kỳ. |
| 5 | **Image-to-video** | **Chỉ dùng nếu Pilot 1 B2 thắng B1.** Flow Veo 3.1 Fast, tắt audio. Kling = phương án B. | Nếu dùng: 4–6 clip/tập (~5–10% thời lượng). Hook, hành động then chốt, khoảnh khắc rợn, kết. | Mỗi clip render lại tối đa 1 lần. Drift hoặc style chuyển 3D → thay bằng still. Trần 200 credit/tập. |
| 6 | **Âm thanh** | Agent; ACE-Step nhạc theo hồi; thư viện N4 | 3 lớp: (1) room tone liên tục, (2) foley theo hành động, (3) nhạc bed chậm → căng → **im** → bùng. **Cắt nhạc hẳn trước khoảnh khắc rợn.** | -14 LUFS ±1, true peak ≤ -1 dBTP, kiểm sau mix. |
| 7 | **Dựng Remotion** | Agent render; user duyệt rough cut | Host rig nhép amplitude + preset biểu cảm. Ảnh tĩnh: Ken Burns **có động cơ** (đẩy vào = tiết lộ, kéo ra = kết beat). Cảnh đứng yên có chủ đích **được phép 6–8 giây** nếu có cue âm thanh. Clip i2v chèn tại beat đắt. Sub. | Ken Burns = minh họa. Rig = "người kể sống." |
| 8 | **Short** | Agent cắt + viết hook riêng; user duyệt | Trần 5 short/tập: tối đa 3 cắt từ long (beat đứng riêng, hook + kết viết lại), tối đa 2 micro-story riêng (rig + 1–2 ảnh). **Cổng chất lượng: short nào không có premise + payoff riêng thì không đăng.** | Nếu tập chỉ có 2 beat đáng cắt → 2 short + 2 hook = 4. Không ép. |
| 9 | **Đóng gói** | Agent: 3 thumbnail + 3 tiêu đề; user chọn | Test & Compare thumbnail trên YouTube nếu có. Tiêu đề: conflict cụ thể, không generic ("Ma Lai" ≠ "Chuyện ma kinh dị #1"). | CTR 1,16% = chết ở cửa. Đóng gói quan trọng ngang sản xuất. |
| 10 | **Đăng** | User duyệt và đăng | Short đăng trước. Long sau 2–3 ngày. | 19:00 Asia/Ho_Chi_Minh. Gắn Related video từ short → long, **đo click-through trong Studio** để kiểm giả định funnel. |

**Phân bổ thời lượng:** host rig ~35–40% · ảnh tĩnh + Ken Burns ~45–55% · clip i2v 0–10% (0 nếu B2 thua; ~5–10% nếu B2 thắng).

---

## D. Định dạng — bản chốt

**LONG:** "Ma Nó ngồi kể + minh họa" — podcast hoạt hình giới hạn. Không phải phim hoạt hình. 6–9 phút do chuyện quyết. 1 long/tuần khi pipeline ổn, bắt đầu chỉ sau pilot đạt.

**SHORT:** trần 5/tập, cổng chất lượng. 4 tuần đầu: short là sản phẩm chính vì đo được ngay trên YouTube Studio.

**98 kịch bản:**
- Chọn **12–15 tập Season 1**: premise độc, twist rõ, chi tiết dân gian thú vị, đa dạng kiểu kể (không phải 12 tập "vào nhà hoang → gặp ma → chạy").
- Phần còn lại = nguyên liệu thô. Biên tập lại từng tập khi cần, không render hàng loạt.
- Mỗi tập PHẢI khác ở: premise, cấu trúc beat, nhân vật phụ, địa danh, kiểu twist, và **vai trò của Ma Nó trong chuyện** (quan sát viên, nạn nhân cũ, thủ phạm, trọng tài giữa hai ma khác…).

---

## E. Chi phí và thời gian — bản chốt, 1 tuần sản xuất (1 long + ≤5 short)

| Hạng mục | Ước tính | Nhãn |
|---|---|---|
| Veo Fast/tập | **0 credit** nếu B2 thua B1. Nếu B2 thắng: 5 clip × 20 cr × 2 lần = **200 credit** | Giá brief; verify trên tài khoản |
| Veo/tháng | 0 hoặc ~800 credit (4 tập), gói Pro 1.000 cr đủ | `[cần verify]` |
| Thuê bao Google | $0 nếu user đã có gói; nếu chưa: ~$20/tháng AI Pro làm placeholder | `[cần verify]` |
| TTS trả phí | $0 nếu tự thu hoặc Gemini TTS / VieNeu. ElevenLabs = $5–22/tháng, **chỉ thêm sau test** | `[cần verify]` |
| ACE-Step, Remotion, ffmpeg, Freesound | $0 | Local / CC0 |
| **Tổng phát sinh thêm/tháng** | **$0–25** | Không cần Ultra |
| **Giờ user/tuần** | Dựng nền: **5–8 giờ** (1 lần, chủ yếu rig + inpaint + duyệt). Mỗi tuần sau: long **4–5 giờ** + short **1,5–2 giờ** + thu giọng (nếu tự thu) **1 giờ** = **6,5–8 giờ/tuần** | Nửa ngày cuối tuần. Nếu chỉ có 3–4 giờ/tuần → 1 long + 3 short mỗi 2 tuần. |
| Token Claude | Kịch bản + 2 vòng sửa ~60–100k/tập. SPEC giao codex. **Chỗ nghẽn: khung 5 giờ, không phải tổng tháng.** Viết kịch bản trong phiên riêng. | Đo thực tế ở pilot |

**Pilot đầu tiên:** 6–10 giờ bao gồm rig, không tách riêng.

---

## F. Pilot — bản chốt, 3 tầng

### Pilot 0: Rig áp vào short (0 credit, ~3 giờ)

| Việc | Chi tiết |
|---|---|
| Dựng rig Ma Nó prototype | Tách lớp, inpaint, 3 miệng amplitude, chớp mắt, khói. User duyệt. |
| Làm 1 short Ma Lai mới | Host rig + 2 ảnh keyframe (style mới, QC hue) + âm 3 lớp. |
| Đăng (cần user duyệt) | So YouTube Studio 48h: "Viewed vs swiped away" + % thời lượng xem trung bình vs 4 short Ma Lai cũ. |
| **Đạt khi** | Rig nhìn sống hơn ảnh tĩnh, không lộ viền/inpaint. User chấm "đạt." Nếu rig lộ → giảm scope (chỉ chớp mắt + khói). |

### Pilot 1: 75 giây đầu P01, 3 biến thể

| Bản | Nội dung |
|---|---|
| **A** | v4.4 hiện tại |
| **B1** | Rig + keyframe mới + âm 3 lớp, **không Veo** |
| **B2** | B1 + 3–4 clip Veo Fast (tắt audio, giữ style 2D) |

| Tiêu chí | Cách đo | Đạt khi |
|---|---|---|
| Nhân vật đúng | User chấm đạt/không từng shot; script QC hue da người sống | Ma Nó 100% đúng (rig = tự động). 0 người sống da tái. Ghi tỷ lệ clip Veo bị bỏ. Clip Veo phải giữ style 2D. |
| Hết slideshow vô cớ | Đếm giây đứng yên **không có lý do kể chuyện** | B: 0 giây đứng yên vô cớ. Cảnh đứng yên có chủ đích (cue rợn + foley) được phép ≤ 8 giây. |
| Dễ xem | User xem mù (file tên random), đánh dấu timestamp gây khó chịu hoặc muốn tua | B ít timestamp hơn A. |
| Âm thanh | ffmpeg loudnorm + user nghe tai nghe | -14 LUFS ±1, TP ≤ -1 dBTP. Có ≥1 khoảng im trước beat rợn. User thấy "rợn hơn A." |
| Giọng | Test mù 30 giây: (1) user tự thu (nếu chịu), (2) Gemini TTS, (3) VieNeu. ElevenLabs thêm sau nếu verify được. | Một phương án đạt ≥ 4/5 "hợp vai Ma Nó." |
| **Veo có đáng tiền?** | User xem mù B1 và B2 | B2 phải **thắng rõ**. Hòa hoặc B2 thua → bỏ Veo khỏi pipeline, pipeline chạy không credit Veo. |
| Tổng thể | "Muốn xem tiếp bản nào?" | B1 hoặc B2 thắng A. Nếu thua/hòa → dừng, chẩn đoán lại trước khi mở rộng. |
| Chi phí | Log credit, giờ (**bao gồm rig**), số lần render lại | ≤ 160 credit Veo cho B2. Ghi giờ tổng (không tách rig ra). |

### Pilot 2 (tùy chọn): Đăng short bản B

Nếu Pilot 1 đạt → cắt 1 short dọc từ 75 giây pilot, đăng (user duyệt), so 48h với short cũ. Chỉ là tín hiệu, không phải A/B retention hợp lệ.

---

## G. Rủi ro — bản chốt

| Mức | Rủi ro | Cách xử lý |
|---|---|---|
| 🔴 | **Inauthentic content** — 98 tập kể chuyện bằng ảnh AI, cùng template | Season 1: 12–15 tập, biên tập từng tập. Rig host tự làm, giọng có cá tính, chi tiết dân gian có nguồn, bỏ comment giả, Ma Nó có stake khác nhau mỗi tập. **Không gì bảo đảm YPP, chỉ giảm rủi ro.** |
| 🔴 | **Đầu tư LONG khi chưa ai thấy** | Pilot 0 trên short trước. Sửa thumbnail + tiêu đề P01–P04 song song. Gắn Related video short → long, đo click trong Studio. |
| 🟠 | **Rig tách lớp xấu** | Prototype 1 buổi. Viền/inpaint lộ → giảm scope (chỉ chớp mắt + khói). Không hứa trước rig hoàn chỉnh. |
| 🟠 | **Veo drift/cháy credit/đổi style** | Nằm sau cổng B1 vs B2. Tắt audio Veo. Trần 160 credit pilot, 200 credit/tập. Drift → still. |
| 🟡 | **Phụ thuộc tài khoản** | Rig, âm, ACE-Step, Remotion đều local. Mất Flow → mất 0–10% clip, pipeline vẫn chạy. |
| 🟡 | **Giá/tính năng thay đổi** | Kiểm credit + Ingredients trên tài khoản thật TRƯỚC Pilot 1. |
| 🟡 | **Thời gian user = nửa ngày/tuần** | Nói rõ: 6,5–8 giờ/tuần. Nếu user chỉ có 3–4 giờ → 1 long + 3 short mỗi 2 tuần. |
| 🟡 | **Short funnel sang long là giả định** | Đo Related video click-through trong Studio trước khi thiết kế cả lịch đăng quanh nó. |

---

## H. Bất đồng còn lại sau 2 vòng

| Điểm | CODEX | CLAUDE-B | AGY (chốt) | Trạng thái |
|---|---|---|---|---|
| **Ưu tiên phân phối** | Làm song song, chưa phải gốc | Song song; Pilot 0 kiểm | Song song; đủ quan trọng để có Pilot 0 riêng, nhưng không xếp #1 vì 14 impression chưa tách được lỗi | **Đồng thuận ở "song song"**; bất đồng ở mức ưu tiên |
| **Veo có vào pipeline không** | 1–2 clip, chưa chốt | Cổng B1 vs B2; nếu dùng: 4–6 clip | **Cổng B1 vs B2 (chấp nhận)**; nếu dùng: 4–6 clip; pilot 3–4 clip để có mẫu đủ | **Đồng thuận ở cổng**; bất đồng nhỏ ở số clip pilot |
| **Short/tập** | Trần 5, không quota | Trần 5 + cổng chất lượng | Trần 5 + cổng: short phải có premise + payoff riêng. Không ép. | **Đồng thuận** |
| **Giọng Ma Nó** | Chưa chốt | Ưu tiên người thật | Người thật nếu user chịu thu; nếu không: test mù Gemini TTS vs VieNeu. ElevenLabs = phương án B sau verify. | **Gần đồng thuận**; CODEX không chọn bên |
| **Chi phí** | Không đưa số | $0–20/tháng | $0–25/tháng, mọi số là giả định | **Đồng thuận** ở cần verify; bất đồng ở có nên đưa số hay không (tôi nói có) |
| **Khung kịch bản** | Không đưa | Hook 20s, treo 90s, đảo chiều giữa, rợn 70–80% | Hook 20s, sự kiện mỗi 60–120s, Ma Nó có stake, rợn ở vị trí tối ưu cho chuyện (không ép %) | **Bất đồng** ở mức cứng/linh hoạt |
| **QC màu da** | Prompt tách tông | Cấm từ + QC hue script | Cấm từ + reference ấm + QC hue script (3 lớp) | **Đồng thuận** (CLAUDE-B và AGY hội tụ) |
| **Giờ user** | 4–5h + rig riêng | 5,5–7h/tuần | 6,5–8h/tuần (bao gồm short + thu giọng nếu có) | **Bất đồng** ở con số; đồng thuận ở "ghi giờ thật" |
| **Token Claude** | Không định lượng | ~60–100k/tập, nghẽn ở khung 5h | Giữ; viết kịch bản phiên riêng, SPEC giao codex | **Đồng thuận** (trừ CODEX không đưa số) |

---

## Next steps — thứ tự thực thi

1. **User xác nhận gói Google** (Pro/Ultra/Free?) và số credit Flow thực tế.
2. **Chọn 12–15 tập Season 1** từ P01–P98: user đọc premise, chọn tập mạnh, loại tập trùng khuôn.
3. **Pilot 0**: dựng rig Ma Nó prototype + 1 short. User duyệt rig, duyệt short, đăng. So YouTube Studio 48h.
4. **Test mù giọng** 30 giây, 2–3 phương án. User quyết.
5. **Pilot 1**: A / B1 / B2, 75 giây P01. Quyết Veo bằng B1 vs B2.
6. **Song song**: 3 phương án thumbnail + tiêu đề cho P01–P04. User chọn, đổi trên kênh.
7. User duyệt kết quả → quyết có đi tiếp pipeline mới hay chẩn đoán lại.
