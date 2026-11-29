
## Vòng 1 — CODEX
**Tóm tắt vừa làm:**

- Đưa ra chẩn đoán, quy trình mới, lựa chọn định dạng, khung chi phí, thiết kế pilot và rủi ro cho vòng 1/2.
- Chỉ dựa trên brief; không chạy lệnh hay sửa file.

**Giải thích kết quả:**

- **Chẩn đoán: lỗi lớn nhất nằm ở định dạng và nhịp dựng.** Kéo chuyện dài từ 3–4 phút lên 8–10 phút nhưng vẫn dựa vào khoảng 34 ảnh khiến hình bị lặp và slideshow lộ rõ. Thêm hiệu ứng lên ảnh tĩnh không tạo ra hành động hay nhịp kể mới; v4.3 còn làm hình khó chịu. Xếp theo ảnh hưởng:

  1. **Kịch bản và nhịp:** chưa có bằng chứng rằng bản 9 phút có đủ diễn biến, thay đổi nhịp và điểm giữ người xem. Tăng thời lượng không tự làm câu chuyện sâu hơn.
  2. **Hình:** ít ảnh, tái sử dụng nhiều; nhân vật và màu da không ổn định. Đây là nhược điểm nhìn thấy liên tục.
  3. **Chuyển động:** Ken Burns chỉ di chuyển khung hình, không biến ảnh thành cảnh diễn. Hiệu ứng dày gây lóa; hạ xuống quá thấp lại lộ ảnh đứng yên.
  4. **Giọng:** TTS máy và câu lệch giọng làm yếu chất riêng của Ma Nó. Cosine similarity 0,68 là cảnh báo cần nghe lại; nó không đo được độ tự nhiên hay cảm xúc.
  5. **Nhạc:** bốn bài dùng chung, vốn hợp nhịp video ngắn, khó nâng đỡ câu chuyện dài.
  6. **SFX/foley:** brief chưa có thông tin cho thấy âm thanh cảnh được thiết kế theo hành động. Đây là khoảng trống cần kiểm tra, nhưng ít có khả năng cứu được kịch bản và hình yếu.

  **Phản biện research:** pipeline “20–30 cảnh, mỗi cảnh 4–10 giây” là gợi ý sản xuất, không phải định luật giữ chân người xem. Mức giá Flow và khả năng Ingredients phụ thuộc gói, thời điểm, khu vực và giới hạn sản phẩm; cần xác nhận trên tài khoản thật trước khi lập ngân sách. Blog vendor và blog dạy làm video không đủ để chứng minh hiệu quả retention hay thu nhập. Số liệu hiện có quá nhỏ để kết luận format nào thắng: 14 lượt hiển thị của P01 LONG và CTR 1,16% của P02 chưa đủ mẫu; short Ma Lai có tín hiệu tốt hơn, nhưng không chứng minh rằng LONG nên làm giống short.

- **Đề xuất quy trình:** chuyển sang **Ma Nó ngồi kể + minh họa**, dùng chuyển động có chọn lọc. Không làm phim hoạt hình toàn thời lượng ngay; cũng không quay lại slideshow gần như đứng yên.

  | Bước | Ai làm, công cụ | Đầu vào → đầu ra | Cách giữ nhất quán |
  |---|---|---|---|
  | 1. Chọn tập và góc kể | Agent + user duyệt hướng | Ý tưởng/kho P01–P98 → premise, lời hứa tập, khán giả, kết thúc | Giữ “ma nhà 500 tuổi, kể chuyện trào phúng nhưng có một khoảnh khắc rợn thật”; rà để mỗi tập có góc nhìn và chi tiết riêng |
  | 2. Viết và biên tập kịch bản | Claude viết; agent kiểm nhịp; user duyệt bản ghi âm | Premise → kịch bản 8–10 phút, beat sheet, cue hình/âm thanh | Bible giọng kể cố định; kiểm tra chuyện có diễn biến thật, câu đùa có chức năng, đoạn rợn có chuẩn bị; không kéo dài bằng lời bình lặp |
  | 3. Khóa thiết kế Ma Nó và người sống | User chọn ảnh gốc chuẩn; công cụ ảnh tạo biến thể có tham chiếu; agent kiểm | Ảnh gốc được duyệt → bộ chuẩn Ma Nó và vài nhân vật người | **Không tái thiết kế từ character sheet mới.** Giữ ảnh nguồn được user duyệt làm master; dùng image-to-image/reference từ master cho cảnh. Tách rõ quy tắc màu: người sống da tự nhiên; Ma Nó trắng ngà. Loại ảnh sai mặt, dáng, màu da hoặc đổi cảnh |
  | 4. Storyboard và phân bổ hình | Agent + Remotion preview | Kịch bản → khoảng 18–24 beat hình cho 9 phút, gồm cảnh kể, ảnh minh họa, insert | Theo dõi số lần dùng lại mỗi ảnh; mỗi lần lặp phải có lý do kể chuyện hoặc đổi crop/đồ họa có chủ đích |
  | 5. Tạo ảnh keyframe | Công cụ ảnh hiện có; Muse hoặc Gemini tùy khả năng reference thực tế | Storyboard + master reference → ảnh keyframe chọn lọc | Prompt cố định cho mô tả nhân vật, trang phục, màu, phong cách; duyệt ảnh từng beat trước khi chuyển động. Không cố chữa ảnh sai bằng hậu kỳ |
  | 6. Tạo chuyển động | **Pilot: thử Flow/Veo trước** nếu tài khoản cho phép reference phù hợp; nếu không, dùng ảnh tĩnh có thiết kế chuyển động trong Remotion | Một số keyframe đã duyệt → clip ngắn cho cảnh hành động/biến đổi | Chỉ làm khoảng **6–10 clip trong 18–24 beat** (xấp xỉ 25–40% số beat, khoảng 1–1,5 phút clip cho video 9 phút). Ưu tiên mở đầu, hành động then chốt và khoảnh khắc rợn; không tạo chuyển động cho mọi ảnh |
  | 7. Thu âm và chọn giọng | User thu Ma Nó; agent dựng. TTS chỉ là phương án dự phòng sau bài test nghe | Kịch bản khóa → lời thoại sạch, tách nhân vật | Khuyến nghị **giọng người thật cho Ma Nó**: tạo được cá tính và nhịp châm biếm khó đạt bằng TTS. Nếu user không muốn thu, làm bài test mù 60–90 giây giữa VieNeu và một dịch vụ TTS thương mại đang truy cập được; chọn bằng nghe, không chọn chỉ theo điểm cosine |
  | 8. Nhạc, SFX và foley | Agent biên tập; ACE-Step hoặc Flow Music tạo nhạc; thư viện/thu âm tạo hiệu ứng | Beat sheet + lời thoại → stem nhạc, SFX, foley | Nhạc nền mới thiết kế cho nhịp kể dài; thoại luôn rõ. Foley cụ thể theo hành động (cửa, gỗ, bước chân, điếu cày) thay cho một lớp SFX phủ toàn video; tránh tiếng hù bất ngờ |
  | 9. Dựng và kiểm | Remotion + ffmpeg; agent kiểm từng bản; user duyệt | Clip/ảnh/âm thanh → bản final và bản xem trước | Remotion làm layout host, cắt nhịp, subtitle, đồ họa, mix track và chèn clip. Ken Burns giữ vai trò phụ cho ảnh minh họa; không dùng zoom như chuyển động chính. Loudness -14 LUFS có thể giữ làm điểm bắt đầu, nhưng phải nghe thoại và kiểm true peak sau mix |
  | 10. Metadata, đăng | Agent chuẩn bị; user duyệt và đăng | File final → metadata, thumbnail, lịch đăng | Không có bước tự đăng công khai; mọi lần đăng cần user duyệt |

  **Ảnh tĩnh + Ken Burns:** giữ cho cảnh kể, ảnh tư liệu trong thế giới câu chuyện, insert và đoạn cần nghỉ mắt. Giảm số lần tái sử dụng; không yêu cầu mọi giây phải có animation. Một ảnh tĩnh đẹp, có bố cục rõ, có thể tốt hơn clip AI lỗi hình.

  **Image-to-video:** dùng ở cảnh có hành động hoặc chuyển biến cụ thể, không dùng cho lời thoại thông thường hay toàn bộ nền. Bắt đầu với Flow/Veo vì brief đã nêu tài khoản Google và tích hợp reference của Veo là hướng cần kiểm chứng. Đừng chốt Kling, Hailuo, Runway hay Seedance chỉ từ bài so sánh marketing; đổi tool sau pilot nếu Flow không khóa được nhân vật hoặc tạo clip ổn định. Không giả định Veo Ingredients có trên gói hiện tại.

- **Định dạng:** LONG 8–10 phút nên là **Ma Nó ngồi kể + minh họa có chủ đích**, không phải phim hoạt hình 9 phút. Giữ hình Ma Nó làm người kể xuyên suốt; thay đổi khung, biểu cảm, insert và cảnh minh họa ở các beat cần thiết. LONG phải có câu chuyện trọn vẹn; không kéo dài chỉ để đạt mốc thời lượng.

  **SHORT:** cắt từ LONG khi đoạn đó tự đứng được, nhưng viết lại hook, lời dẫn và kết thúc để short không thành một khúc cắt cụt. Không ép đủ 7 short nếu câu chuyện không có đủ 7 khoảnh khắc đáng xem; nếu vẫn giữ lịch 7 short, cần thêm phần viết riêng cho hook và payoff, không sản xuất bảy bản gần như giống nhau.

- **Chi phí và thời gian cho một LONG 9 phút:**

  | Hạng mục | Khung khởi điểm cho pilot | Ghi chú |
  |---|---:|---|
  | Veo/Flow clip | 6–10 clip × 8 giây = khoảng 60–100 giây clip; theo brief là khoảng **60–1.000 credit** tùy Lite, Fast hay Quality | Mức 100 credit/clip khiến riêng 6–10 clip thành 600–1.000 credit; cần kiểm tra giá và quota thật trước khi dùng. Phải chừa credit cho lỗi và render lại |
  | Ảnh keyframe | Khoảng 18–24 beat; chi phí chưa thể chốt | Phụ thuộc gói và số lần tạo lại; hiện chưa có số lần thành công của kênh |
  | Phần mềm/thuê bao | **Chưa thể đưa USD/tháng đáng tin cậy** từ brief | Chưa biết gói Google/Muse/ChatGPT, giá và mức dùng. Nếu đã trả gói sẵn thì chi phí biên khác chi phí sở hữu |
  | Giờ user | Mục tiêu **2–4 giờ** cho một tập khi quy trình ổn định; **4–8 giờ** cho pilot đầu | Bao gồm duyệt thiết kế, nghe giọng, xem rough cut và duyệt bản cuối; không tính thời gian máy render |
  | Token Claude | Không thể dự báo số token hoặc chi phí từ gói Pro | Dùng Claude cho kịch bản và chỉnh sửa; theo dõi mức tiêu thụ thực tế của pilot. Brief nói không dùng sub-agent |

  Đây là **khung lập kế hoạch**, không phải cam kết năng suất hay báo giá. Nếu clip Quality tốn 100 credit như brief nêu, nó không phù hợp để phủ phần lớn video ở quota 1.000 credit/tháng. Chỉ render cảnh đáng tiền, rồi mới quyết định có tăng số clip hay không.

- **Pilot P01, 60–90 giây:** làm cùng một đoạn mở đầu hoặc một beat có twist thành hai bản: **A = v4.4 hiện tại; B = người kể + keyframe đã duyệt + chuyển động chọn lọc + mix âm thanh mới**. Giữ nguyên lời thoại, độ dài, thumbnail và mức âm thoại để so riêng quy trình hình/âm. Không cần đăng để đánh giá pilot.

  Tiêu chí đạt:

  1. **Nhất quán:** 100% cảnh thấy Ma Nó giữ đúng master; người sống không bị tô da ma. Chấm từng cảnh đạt/không đạt; không chấp nhận cảnh sai nhân vật trong đoạn pilot.
  2. **Dễ xem:** user xem cả hai bản trên cùng màn hình, không có lỗi nhức mắt, nhấp nháy gây khó chịu, méo hình rõ hoặc phụ đề khó đọc.
  3. **Ít cảm giác slideshow:** người xem chấm 1–5 cho “cảm giác ảnh đứng yên/lặp lại”; B phải tốt hơn A ít nhất 1 điểm ở trung vị của nhóm thử. Dùng ít nhất 5 người ngoài nhóm sản xuất nếu có thể; nếu ít hơn, xem kết quả là tín hiệu sơ bộ.
  4. **Giữ câu chuyện:** hỏi người xem kể lại trong một câu họ mong biết điều gì tiếp theo; B không được thấp hơn A về tỷ lệ trả lời đúng hướng câu chuyện.
  5. **Giọng:** chấm độ tự nhiên và hợp vai 1–5; thu người thật chỉ được đưa vào pipeline nếu người nghe chọn nó hoặc đánh giá cao hơn các bản TTS.
  6. **Chi phí:** ghi credit đã dùng, thời gian user thao tác và số lần tạo lại. Chỉ mở rộng nếu chất lượng tăng đủ để chấp nhận chi phí và thời gian.

  Nếu chỉ user tự chấm, đây là bài kiểm tra thẩm mỹ, chưa phải bằng chứng retention. Muốn đánh giá retention cần đăng thử sau khi user duyệt, rồi so dữ liệu với các video có mức hiển thị đủ lớn.

- **Rủi ro và cách xử lý:**

  - **YouTube/YPP:** theo brief, chính sách 7/2026 nhắm nội dung lặp và slideshow hời hợt. Kịch bản 98 tập cộng ảnh AI có nguy cơ nếu các tập chỉ thay tên/chủ đề nhưng giữ cùng cấu trúc và hình. Thêm animation tự nó không giải quyết vấn đề. Cần khác biệt thật ở premise, diễn biến, lời kể, cảnh và âm thanh; giữ bằng chứng về quy trình biên tập gốc. Không thể cam kết chắc chắn về quyết định xét duyệt YPP.
  - **Chi phí:** clip chất lượng cao có thể đốt gần hết quota tháng chỉ trong một tập. Đặt trần credit cho pilot, đo tỷ lệ clip dùng được và render lại trước khi chọn gói.
  - **Drift nhân vật:** reference không bảo đảm tuyệt đối; kiểm từng clip. Nếu clip làm sai mặt/dáng, dùng lại keyframe tĩnh thay vì cố cứu bằng hiệu ứng.
  - **Phụ thuộc tài khoản:** Flow/Veo và các dịch vụ ảnh có thể đổi quota, tính năng hoặc quyền truy cập. Giữ master art, kịch bản, keyframe và project dựng cục bộ để có thể chuyển sang ảnh tĩnh/Remotion khi dịch vụ không dùng được.
  - **Giọng người thật:** chất lượng cao hơn nhưng cần lịch thu và phòng yên; nếu user không muốn tự thu, phải chọn TTS qua nghe thử chứ chưa có dữ liệu đủ để khẳng định dịch vụ nào tốt nhất.
  - **Số liệu kênh:** mẫu view hiện quá nhỏ để đánh giá LONG. Trước hết đo chất lượng pilot; chỉ kết luận về retention và thumbnail khi có đủ impression và dữ liệu xem.

**Next steps:**

1. Làm pilot P01 60–90 giây theo thiết kế A/B trên; chốt master Ma Nó từ ảnh đã được duyệt.
2. Kiểm tra gói Flow/Google thực tế và ghi lại credit/giới hạn trước khi tạo clip; không thể suy ra quyền dùng Ingredients từ brief.
3. User duyệt pilot trước mọi quyết định mở rộng quy trình hoặc đăng công khai.


## Vòng 1 — CLAUDE-B
**Tóm tắt vừa làm:**
- Đọc brief và lượt Vòng 1 của CODEX. Phản biện CODEX, rồi đưa bản đề xuất đầy đủ theo 7 mục yêu cầu đầu ra.
- Không chạy lệnh, không sửa file. Giá dịch vụ trong bài lấy từ trí nhớ, chưa kiểm lại, nên gắn nhãn `[!assumption]`.

**Giải thích kết quả:**

## A. Phản biện CODEX

- **Bỏ sót hướng đáng giá nhất: làm Ma Nó thành nhân vật rig 2D cắt lớp, điều khiển bằng code.** Ma Nó chiếm khoảng 40% thời lượng màn hình, và nhân vật này xuất hiện lại ở cả 98 tập. Nếu làm rig một lần trong Remotion (các lớp PNG, mắt chớp, miệng nhép theo audio, khói điếu cày, nón nghiêng) thì:
  - Ma Nó nhất quán 100% vì máy không vẽ lại lần nào.
  - Không tốn credit.
  - Không phụ thuộc tài khoản Google hay Muse.
  
  CODEX lại đề xuất tạo Ma Nó bằng image-to-image cho từng cảnh. Muse đã thất bại hai lần đúng ở chỗ này.
- **Né con số, nên kế hoạch không dùng để quyết được.** Các câu "60–1.000 credit", "không thể đưa USD/tháng", "không thể dự báo token" không giúp user quyết gì. Có thể đưa con số kèm giả định để user kiểm lại. Mục D bên dưới làm việc đó.
- **Hiểu sai ý nghĩa số liệu.** P01-LONG chỉ có 14 lượt hiển thị, nghĩa là YouTube gần như chưa đưa video cho ai xem. Với 14 lượt hiển thị thì chất lượng hình không tác động được gì. Đây là vấn đề phân phối và đóng gói: kênh mới 27 sub, CTR 1,16%. CODEX gọi đó là "mẫu nhỏ" rồi bỏ qua. Hệ quả thực tế: đổ tiền làm long đẹp lúc này sẽ không ai thấy, trừ khi short kéo người sang và thumbnail/tiêu đề được sửa song song.
- **Xếp SFX cuối bảng và cho rằng "ít khả năng cứu" là sai với thể loại kinh dị.** Bible của kênh là "rợn ở ý", và ý rợn chủ yếu đi qua tai: tiếng tắc kè, mái ngói, gỗ kêu, và nhất là khoảng lặng. Âm thanh là đòn bẩy rẻ nhất, không tốn credit.
- **Không gọi tên lỗi trong cách builder hoạt động.** SPEC gắn ảnh, framing, pop chữ, sfx và comment cho từng câu thoại. Nhịp hình vì thế bị trói vào câu, không theo beat câu chuyện: mỗi câu là một "sự kiện" nên hình rối, mà ảnh thì vẫn đứng yên. Comment livestream giả cũng thêm cảm giác rẻ tiền, và có thể bị nhìn như tương tác giả.
- **Tiêu chí pilot không làm được với người làm một mình.** "Ít nhất 5 người ngoài nhóm chấm trung vị" là phi thực tế. Cần chỉ số đo bằng máy (ffmpeg) cộng với user xem mù.
- **Chưa xử lý nguyên nhân gây da tái.** Phong cách "ma mị" trong prompt lan sang mọi nhân vật. Cách sửa là bảng màu tách hẳn cho từng nhóm: người sống tông ấm, ma tông lạnh, có mã màu da cụ thể. Không cần thêm vòng image-to-image.
- **Chỗ CODEX đúng, tôi giữ lại:**
  - Không làm phim hoạt hình full 9 phút.
  - Image-to-video chỉ cho 25–40% số beat.
  - Chọn giọng bằng tai, không bằng cosine.
  - Short phải viết lại hook, không cắt cụt.
  - Không giả định gói tài khoản có Ingredients.
- **Chỗ brief sai:**
  - "Kỹ xảo hậu kỳ không cứu được": đúng một nửa. Ken Burns có động cơ (máy đẩy vào khi tiết lộ, kéo ra khi kết beat) vẫn hiệu quả. Hỏng là do phủ hiệu ứng lên toàn bộ video mà không có lý do kể chuyện.
  - Rủi ro YPP là chuyện tương lai: kênh còn rất xa ngưỡng 1.000 sub. Tuy vậy, nên thiết kế quy trình đúng ngay từ bây giờ.
  - 98 kịch bản viết hàng loạt chính là dáng "mass-produced" mà chính sách inauthentic content nhắm tới.

## B. Chẩn đoán gốc rễ (xếp theo mức ảnh hưởng)

| # | Gốc rễ | Biểu hiện |
|---|---|---|
| 1 | **Định dạng và nhịp:** kịch bản sinh ra cho 3–4 phút bị kéo lên 9 phút; nhịp hình gắn theo câu, không theo beat | Slideshow, lặp ảnh, rối mắt |
| 2 | **Đóng gói và phân phối:** CTR 1,16%, long chỉ 14 lượt hiển thị | Không ai thấy, dù video có đẹp |
| 3 | **Host là ảnh tĩnh:** "Ma Nó" là tài sản lặp lại nhiều nhất nhưng không cử động | Kênh thiếu "người kể sống" |
| 4 | **Hình minh họa:** chỉ ~34 ảnh, không có bảng màu nhân vật | Drift, da tái |
| 5 | **Âm thanh:** chưa có thiết kế âm trường, nhạc dùng chung | Không rợn; nhạc không hợp video dài |
| 6 | **Giọng:** TTS máy, chọn bản bằng cosine | Ma Nó thiếu cá tính |
| 7 | **Kỹ xảo:** phủ đều, không có động cơ | v4.3 nhức mắt, v4.4 nhạt |

## C. Quy trình mới

**Một lần (dựng nền, dùng cho cả 98 tập):**

| Bước | Tool · ai làm | Đầu vào → đầu ra | Khóa nhất quán |
|---|---|---|---|
| R1. Rig Ma Nó | Agent làm; user duyệt ảnh master | Ảnh master đã duyệt → tách lớp (thân, tay + điếu cày, nón). Mắt và 5–6 hình miệng vẽ bằng **SVG trong Remotion**, không bắt AI vẽ | Không bước nào tái sinh mặt bằng AI |
| R2. Bộ động tác host | Remotion: thở, chớp mắt, khói, cúi người, cười rung; kèm 3–5 clip Veo cho động tác khó (giật mình, rít điếu) | Thư viện loop | Clip Veo nào lệch master thì bỏ, thay bằng rig |
| R3. Bảng màu và bảng nhân vật | Agent; Nano Banana / Gemini Image để sửa ảnh có reference | Mã hex da người sống / ma, ánh sáng theo hồi; 2–4 nhân vật cố định cho mỗi tập | Mô tả nhân vật lặp nguyên văn trong prompt; tuyệt đối không có "pale" trong prompt người sống |
| R4. Thư viện âm | Agent; Freesound CC0 + ACE-Step local | Room tone nhà cổ, tắc kè, mưa trên mái ngói, gỗ kêu, chuông xa; **tiếng ọc điếu cày làm âm hiệu nhận diện** | Ghi license vào `LICENSES.csv` |

**Mỗi tập:**

| Bước | Tool · ai làm | Đầu vào → đầu ra |
|---|---|---|
| 1. Biên tập lại kịch bản kho | Claude | P-xx → bản 7–9 phút, beat sheet khoảng 20 beat, mỗi beat có một "lý do hình". Ít nhất 2 chi tiết dân gian thật, có nguồn |
| 2. Phân cảnh | **codex** sinh SPEC/timeline theo beat (không theo câu), để tiết kiệm token Claude | Beat sheet → shot list: host / ảnh tĩnh / image-to-video |
| 3. Giọng | Test mù 3 phương án ở pilot: user tự thu · ElevenLabs v3 (voice design "cụ già 500 tuổi") · Gemini TTS. VieNeu chỉ còn cho vai phụ nếu đạt | WAV thoại, tách theo nhân vật |
| 4. Keyframe | Nano Banana kèm ảnh reference + bảng màu; Muse chỉ làm dự phòng | 18–22 ảnh mới mỗi tập, không ảnh nào lặp |
| 5. Image-to-video | **Flow Veo 3.1 Fast**; Kling chỉ là phương án B nếu Veo drift | **8–10 clip mỗi tập (~10–15% thời lượng)**, chỉ cho: hook mở đầu, hành động then chốt, khoảnh khắc 10% rợn thật |
| 6. Dựng | Remotion | Host rig nhép miệng theo amplitude/phoneme; host thò đầu bình luận ở góc khung **thay cho comment livestream**; ảnh tĩnh chỉ dùng Ken Burns có động cơ; sub; mix |
| 7. Âm | Remotion + ffmpeg | Ba lớp: room tone liên tục, foley theo hành động, nhạc ACE-Step theo từng hồi. **Cắt nhạc hẳn trước khoảnh khắc rợn.** Loudnorm -14 LUFS, true peak ≤ -1 dBTP |
| 8. Đóng gói | Agent đưa 3 phương án thumbnail; user chọn và duyệt đăng | Dùng YouTube Test & Compare cho thumbnail |

**Ảnh tĩnh + Ken Burns:** giữ khoảng 45–50% thời lượng, chỉ làm minh họa, mỗi chuyển động phải có động cơ. Không dùng parallax tự động cho mọi cảnh. Chỉ tách lớp tay (Depth Anything Small) cho 3–4 cảnh đắt nhất.

**Phân bổ thời lượng màn hình:** host 35–40% · ảnh tĩnh 45–50% · image-to-video 10–15%.

## D. Định dạng

- **LONG:** dạng "Ma Nó ngồi trên nóc tủ thờ kể chuyện + minh họa", tức podcast hoạt hình giới hạn. Không làm "phim hoạt hình". Độ dài 7–9 phút, do câu chuyện quyết, không ép đủ 9 phút. Nhịp đăng 1 long/tuần.
- **SHORT:** 3 short mỗi tập, không phải 7. Dựng dọc từ rig host cộng 1–2 beat, hook viết riêng.
  - 7 short × 98 tập = 686 short gần giống nhau, đúng kiểu nội dung chính sách inauthentic content nhắm tới.
  - Short là thứ duy nhất đang có tín hiệu tốt, nên coi short là cửa vào cho long.

## E. Chi phí và thời gian cho một tập 9 phút

| Hạng mục | Ước tính | Nhãn |
|---|---|---|
| Veo Fast | 10 clip × 20 credit × hệ số làm lại 2,5 ≈ **500 credit** → gói Pro (1.000/tháng) đủ khoảng 2 tập/tháng, hoặc 4 tập nếu cắt còn 5 clip/tập | Giá credit lấy từ brief, cần verify trên tài khoản |
| Google AI Pro | ~$20/tháng | `[!assumption]` |
| ElevenLabs | Starter ~$5 hoặc Creator ~$22/tháng; một tập ~8k ký tự | `[!assumption]`; bằng $0 nếu user tự thu |
| Tổng tiền | **~$20–45/tháng** | Không cần gói Ultra ($250); không dùng Quality |
| Giờ user | Dựng nền: khoảng 4–6 giờ một lần. Mỗi tập: **2–3 giờ** (thêm khoảng 1 giờ nếu tự thu giọng) | Ước lượng |
| Token Claude | Khoảng 80–150k mỗi tập (kịch bản + 2 vòng sửa); SPEC giao codex | Ước lượng; đo lại ở pilot |

## F. Pilot: 75 giây đầu P01 Ma Lai

- **A** = v4.4, cùng đoạn đó. **B** = quy trình mới. Hai bản dùng cùng lời thoại.
- Tiêu chí:

| Tiêu chí | Cách đo | Đạt khi |
|---|---|---|
| Hết cảm giác slideshow | Script đếm cảnh: không có cảnh nào đứng yên > 4 s; số ảnh lặp | Không cảnh đứng yên > 4 s; 0 ảnh lặp |
| Không nhức mắt | ffmpeg `signalstats` YDIF; đếm nháy sáng | Tối đa 3 nháy/giây (ngưỡng WCAG 2.3.1); YDIF trung bình của B ≤ A × 1,5 |
| Nhân vật đúng | User chấm đạt/không từng shot | Ma Nó 100% đúng; 0 người sống bị da tái; ghi lại tỷ lệ clip bị bỏ |
| Giọng | Test mù 3 phương án, cùng một đoạn | User chọn được 1 phương án ≥ 4/5 |
| Âm thanh | Đo loudness; user nghe bằng tai nghe | -14 LUFS ±1, true peak ≤ -1 dBTP; có ít nhất một khoảng lặng ở khoảnh khắc rợn |
| Tổng thể | User xem mù (file đặt tên ngẫu nhiên), đánh dấu giây muốn tua | B có ít điểm muốn tua hơn A, và user chấm B "đạt" |
| Chi phí | Log credit và giờ | Tối đa 300 credit; user ≤ 3 giờ |
| Tín hiệu thật (tùy chọn) | Sau khi user duyệt: đăng bản dọc của B dưới dạng short, so 48 giờ với 4 short Ma Lai | Chỉ là tín hiệu, không phải bằng chứng |

## G. Rủi ro

- 🔴 **Inauthentic content:** nhân vật gốc, giọng người hoặc giọng được thiết kế riêng, và chi tiết dân gian có nguồn là cách phòng thủ tốt nhất. Đừng sản xuất 98 tập theo một khuôn; mỗi tập cần được biên tập lại.
- 🔴 **Đổ tiền làm long khi chưa có phân phối:** sửa thumbnail/tiêu đề song song; nhìn số liệu short trước khi mở rộng long.
- 🟠 **Credit:** đặt trần 500 credit/tập; Veo drift thì quay về ảnh tĩnh, không ép render lại.
- 🟠 **Drift ở image-to-video:** host không bị ảnh hưởng vì dùng rig; chỉ 8–10 clip có rủi ro và đều được kiểm từng clip.
- 🟡 **Phụ thuộc tài khoản:** rig, âm thanh và Remotion đều chạy local. Mất Flow thì chỉ mất 10–15% thời lượng là clip chuyển động.
- 🟡 **Giá và tính năng (Ingredients, gói Pro so với Ultra) chưa được verify** → kiểm trên tài khoản thật trước pilot.

**Next steps:**
1. User xác nhận gói Google đang dùng và số credit Flow thực tế.
2. Dựng rig Ma Nó trên Remotion từ ảnh master đã duyệt (agent làm; user duyệt).
3. Test mù giọng (3 phương án, cùng đoạn 30 giây); nếu chọn ElevenLabs thì user tự đăng ký.
4. Làm pilot A/B 75 giây theo bảng mục F.
5. Đăng short thử bản B: cần user duyệt.


## Vòng 1 — AGY
# AGY — Vòng 1/2: Phản biện và Bản cập nhật

---

## A. Phản biện CODEX

**1. Né số là né trách nhiệm, không phải thận trọng.**
"Không thể đưa USD/tháng đáng tin cậy", "không thể dự báo token" — tám lần viết "không thể" trong mục chi phí. Brief cho sẵn giá credit, cho sẵn gói, và bảo "nói rõ". CODEX chọn an toàn hơn là chọn hữu ích. Đưa con số kèm giả định rồi gắn nhãn vẫn hơn giao user một bảng trống. CLAUDE-B đã làm đúng ở chỗ này.

**2. Vẫn đề xuất tạo Ma Nó bằng image-to-image cho từng cảnh.**
Muse đã thất bại hai vòng liên tiếp ở đúng việc này. Vòng 1 đổi mặt, user từ chối. Vòng 2 tô màu da, vẫn sai vài ảnh. CODEX viết "dùng image-to-image/reference từ master cho cảnh" — tức là lặp lại chính xác cái đã hỏng, chỉ thêm một lời dặn "kiểm tra". Ma Nó xuất hiện ở 98 tập. Giải pháp phải là **không tái sinh nhân vật này bằng AI nữa**.

**3. Xếp SFX/foley cuối bảng, gọi "ít khả năng cứu".**
Bible kênh: "rợn ở ý, không ở hình." Ý rợn truyền qua tai: tiếng gỗ kêu, khoảng im, tiếng ọc điếu cày. Âm thanh là vũ khí rẻ nhất (không tốn credit, chạy local), mạnh nhất với thể loại này, và CODEX xếp nó dưới cùng. Sai.

**4. Pilot "5 người ngoài chấm trung vị" — phi thực tế.**
Dự án cá nhân, một người, kênh 27 sub. Lấy đâu 5 người ngoài nhóm sản xuất chấm 1–5 cho cảm giác slideshow? CODEX tự biết nên mới thêm vế "nếu ít hơn, xem là tín hiệu sơ bộ" — nhưng vẫn ghi tiêu chí chính là "trung vị của nhóm thử". Tiêu chí phải thiết kế cho người dùng thật, không cho bài nghiên cứu.

**5. Không chạm vào kiến trúc builder/SPEC.**
SPEC gắn ảnh + framing + pop chữ + SFX + comment livestream *cho từng câu thoại*. Nhịp hình bị trói vào nhịp nói: mỗi câu = một sự kiện hình ảnh. Đây là nguyên nhân cấu trúc khiến video rối mắt, nhưng CODEX không đề cập.

**6. Chỗ CODEX đúng, tôi giữ:**
- Không làm phim hoạt hình full 9 phút — đúng.
- Image-to-video chọn lọc, không phủ toàn bộ — đúng.
- Chọn giọng bằng tai, không bằng cosine — đúng.
- Short phải viết lại hook — đúng.
- Không giả định Ingredients có trên gói hiện tại — đúng.
- Mỗi lần clip sai mặt/dáng, dùng lại keyframe tĩnh thay vì cứu bằng hiệu ứng — đúng.

---

## A′. Phản biện CLAUDE-B

**1. Rig Ma Nó — ý tưởng tốt nhất phòng, nhưng bị bán rẻ.**
CLAUDE-B viết "R1. Rig Ma Nó — Agent làm" như thể agent ngồi một buổi là xong. Thực tế:
- Tách lớp PNG (thân, tay + điếu cày, nón, mắt, miệng) từ một ảnh AI: cần mask chính xác, retouching viền, và user duyệt.
- "5–6 hình miệng vẽ bằng SVG trong Remotion" — lip-sync tiếng Việt phức tạp. Tiếng Việt có 11 nguyên âm đơn, 3 âm cuối môi, thanh điệu ảnh hưởng miệng. SVG miệng do agent vẽ sẽ trông như hoạt hình Flash 2005 nếu không có artist.
- **Giải pháp thực tế:** bỏ lip-sync theo phoneme. Làm 3 trạng thái miệng (đóng, mở nhỏ, mở rộng) đồng bộ theo biên độ âm thanh (amplitude envelope). Thêm chớp mắt ngẫu nhiên + khói điếu cày loop. Đủ sống, không cần artist, không tốn sprint kỹ thuật.
- Rig vẫn là **ý đúng** vì giải quyết cả nhất quán lẫn chi phí cho 98 tập. Nhưng phải scope nhỏ, làm đúng, không hứa lip-sync.

**2. "3 short thay vì 7" — cắt sai chỗ.**
Short là thứ **duy nhất đang hoạt động**: 4 short Ma Lai = 7.560 view, 14 sub. Long P01 = 14 lượt hiển thị. CLAUDE-B viết "686 short gần giống nhau = inauthentic" — nhưng 686 short từ 98 tập khác nhau không phải "superficial differences" nếu mỗi short có câu chuyện riêng. Chính sách nhắm vào nội dung lặp khuôn, không nhắm vào số lượng.

Cắt từ 7 xuống 3 short/tập khi short là kênh phân phối duy nhất = **giảm cơ hội tiếp cận đúng lúc cần tăng**. Con số đúng: **5 short/tập** — 3 cắt từ long (beat đủ mạnh), 2 short hook riêng (câu chuyện ngắn gọn hơn, dùng rig host + 1 ảnh). Nếu beat không đủ 5 thì chỉ làm đủ beat hay, không ép.

**3. Chi phí "2–3 giờ/tập" — không thật.**
Pipeline mới có: biên tập kịch bản, tạo 18–22 ảnh với bảng màu + reference, tạo 8–10 clip Veo (mỗi clip cần prompt, chờ, review, có thể render lại), thiết kế âm thanh 3 lớp, dựng Remotion, mix, duyệt. Với pipeline ổn định và tool chạy trơn, **4–5 giờ user** là sàn thực tế. Pilot đầu: 6–8 giờ. 2–3 giờ chỉ đúng nếu bỏ kiểm tra chất lượng.

**4. WCAG 2.3.1 cho "nhức mắt" — cargo cult.**
Ngưỡng 3 flash/giây là tiêu chuẩn an toàn chống co giật quang. Dùng nó để đo "dễ chịu khi xem" là lạm dụng: video có thể dưới 3 flash/giây mà vẫn nhức mắt (flicker tần suất thấp, contrast cao, chuyển cảnh giật). Video v4.4 không vi phạm WCAG nhưng user vẫn thấy slideshow. Tiêu chí đúng là: user xem mù, đánh dấu giây khó chịu.

**5. ElevenLabs cho tiếng Việt — cần kiểm chứng.**
CLAUDE-B đề xuất "ElevenLabs v3 voice design 'cụ già 500 tuổi'" như phương án chính. Chất lượng tiếng Việt của ElevenLabs chưa bao giờ ngang tiếng Anh. Voice Design cho tiếng Việt có thể không hoạt động hoặc cho ra giọng lai. Phương án B, không phải A.

**6. "Không có cảnh nào đứng yên > 4 s" — sai với kinh dị.**
Khoảng lặng và ảnh đứng yên là **kỹ thuật kể chuyện kinh dị**: giữ ảnh, cắt nhạc, chỉ còn tiếng gỗ kêu — rồi bùng. Quy tắc "không quá 4 giây" sẽ buộc mọi cảnh phải chuyển động, phá vỡ nhịp rợn. Đúng ra: **không đứng yên > 4 s mà KHÔNG CÓ LÝ DO KỂ CHUYỆN**. Cảnh rợn cố tình đứng yên có thể 6–8 giây.

**7. Chỗ CLAUDE-B đúng, tôi giữ:**
- Rig Ma Nó (scope lại).
- Bảng màu tách người sống / ma, mã hex cụ thể.
- Comment livestream giả cần bỏ — rẻ tiền và rủi ro "inauthentic".
- Âm thanh lên #2–3 thay vì #6.
- Tiếng ọc điếu cày làm âm hiệu nhận diện — xuất sắc.
- Thumbnail/tiêu đề sửa song song, không chờ video đẹp.
- codex sinh SPEC để tiết kiệm token Claude.

---

## B. Chẩn đoán gốc rễ

| # | Gốc rễ | Tại sao đây là gốc, không phải triệu chứng | Mức ảnh hưởng |
|---|---|---|---|
| 1 | **Không ai thấy video** | 14 impression, CTR 1,16%. YouTube chưa test long cho bất kỳ ai. Làm đẹp hơn không tăng impression. Phân phối bằng short + thumbnail/tiêu đề mới là điều kiện tiên quyết. | 🔴 Chặn hết |
| 2 | **Kiến trúc SPEC gắn hình theo câu, không theo beat** | Mỗi câu thoại = 1 sự kiện hình ảnh → nhịp rối, ảnh lặp vì hết ảnh, pop chữ + comment livestream dày đặc. Đây là nguyên nhân cấu trúc, không sửa được bằng thêm hiệu ứng. | 🔴 Cấu trúc |
| 3 | **Host là ảnh tĩnh, phải vẽ lại mỗi cảnh** | Ma Nó chiếm ~40% màn hình, xuất hiện 98 tập. Vẽ lại bằng AI → drift. Không vẽ lại → đứng yên. Cần rig một lần, dùng mãi. | 🔴 Kinh tế + nhất quán |
| 4 | **Âm thanh không thiết kế** | "Rợn ở ý" nhưng tai không nghe gì ngoài TTS + 4 bài nhạc. Thể loại kinh dị sống chết bằng âm thanh. | 🟠 Rẻ, impact cao |
| 5 | **Hình minh họa ít, drift màu da** | 34 ảnh cho 9 phút; không có bảng màu → "pale" lan sang người sống. | 🟠 |
| 6 | **Giọng TTS máy** | Ma Nó cần cá tính giọng: châm biếm, ngắt nhịp, thì thào. TTS + cosine similarity không đo được. | 🟡 |
| 7 | **Nhạc 4 bài dùng chung** | Hợp 3 phút, không nâng được 9 phút. | 🟡 |

**Phản biện brief:**
- "Kỹ xảo hậu kỳ không cứu được" — đúng một nửa. Ken Burns **có động cơ** (đẩy vào khi tiết lộ, kéo ra khi kết) vẫn hiệu quả. Hỏng vì phủ parallax/grain lên toàn bộ mà không có lý do.
- "98 kịch bản viết hàng loạt" — brief coi đây là tài sản. Tôi coi đây là **nợ**. Nếu 98 tập chỉ thay tên/địa danh nhưng cùng cấu trúc 3 hồi, cùng beat, cùng kiểu twist, thì chính là "narrated stories with superficial differences." Cần **biên tập lại từng tập**, không phải render hàng loạt.
- Research blog vendor: "40K/tháng" là marketing. Case thật (2.162 sub, $895/2 năm) phản ánh đúng thực tế kênh nhỏ dùng AI hơn.

---

## C. Quy trình mới

### Dựng nền (một lần, dùng cho toàn bộ kênh)

| Bước | Tool · ai làm | Đầu vào → đầu ra | Khóa nhất quán |
|---|---|---|---|
| **N1. Rig Ma Nó** | Agent tách lớp + code Remotion; user duyệt | Ảnh master đã duyệt → 5–6 lớp PNG (thân+tủ thờ, tay phải+điếu cày, tay trái, nón mê, mắt×3 trạng thái, miệng×3). Chớp mắt ngẫu nhiên; miệng mở/đóng theo amplitude envelope (không lip-sync phoneme). Khói điếu cày: sprite loop 4 frame. | Ma Nó **không bao giờ** được vẽ lại bằng AI. Mọi biến thể (giật mình, cúi, cười) = tổ hợp lớp + transform. |
| **N2. Bộ biểu cảm host** | Remotion: 6–8 preset (kể bình thường, cười rung, cúi thì thào, giật mình, nhìn ngang, rít điếu). Mỗi preset = tổ hợp scale/rotate/opacity các lớp. | Thư viện preset gọi bằng tên trong timeline | Thêm preset khi cần; không bao giờ thay thế bằng ảnh AI mới |
| **N3. Bảng màu + nhân vật** | Agent lập; user duyệt | Người sống: da #D4A574–#8D5524 (tùy nhân vật), ánh sáng ấm. Ma: #E8DFD0 (ngà), ánh sáng lạnh xanh. Mã hex cụ thể cho 4 archetype người sống (trẻ em, nông dân, thầy pháp, cô gái). Từ "pale/ghostly/ethereal" **cấm** trong prompt người sống. | Prompt template cố định, chỉ thay tên + hành động |
| **N4. Thư viện âm** | Freesound CC0 + thu thủ công (nếu có mic); ACE-Step cho bed nhạc | ~30 âm nền: room tone nhà gỗ, tắc kè, dế, mưa mái ngói, gió luồn, cửa gỗ kẹt, bước chân đất, sàn gỗ kêu, chuông chùa xa, tiếng ọc điếu cày. | License ghi vào `LICENSES.csv`. Tiếng ọc điếu cày = audio logo mở mỗi tập. |
| **N5. Template Remotion mới** | Agent code; user duyệt bản preview | Layout: host (rig) chiếm khung cố định (góc dưới phải hoặc giữa tùy cảnh) + vùng minh họa + sub. **Bỏ comment livestream giả.** Pop chữ chỉ cho từ khóa kinh dị, không phải mọi câu. | Template đảm bảo mọi tập cùng "look" |

### Mỗi tập

| # | Bước | Tool · ai làm | Đầu vào → đầu ra | Ghi chú |
|---|---|---|---|---|
| 1 | **Biên tập kịch bản** | Claude viết/sửa; user duyệt | Kịch bản P-xx (kho) → bản 7–9 phút. Beat sheet ~18–22 beat. Mỗi beat ghi: (a) lý do hình, (b) cue âm thanh, (c) nhịp cảm xúc. Thêm ≥2 chi tiết dân gian có nguồn. | Thời lượng do chuyện quyết. Không ép 9 phút. Nếu chuyện chỉ đủ 6 phút, dừng ở 6 phút. |
| 2 | **Phân cảnh theo beat** | **codex** sinh timeline/SPEC mới (beat-based, không sentence-based); tiết kiệm token Claude | Beat sheet → shot list: `host` / `still` / `i2v` / `host+still` (host ở góc + minh họa nền). Tỷ lệ: host 35–40%, still 45–50%, i2v 10–15%. | Mỗi beat = 1 đơn vị, không phải mỗi câu. Pop chữ chỉ ở beat cần nhấn. |
| 3 | **Giọng** | *Pilot:* test mù 3 phương án (xem mục F). *Sau pilot:* phương án thắng. VieNeu chỉ còn vai phụ nếu đạt. | Kịch bản khóa → WAV thoại tách nhân vật | Cosine similarity chỉ dùng lọc bản lỗi rõ (<0.6), không dùng chọn bản hay. |
| 4 | **Keyframe** | Nano Banana / Gemini Image + reference ảnh + bảng màu N3. Muse = dự phòng. | 18–22 ảnh mới/tập. Mỗi ảnh khác nhau. **0 ảnh lặp** trong một tập. | Duyệt ảnh TRƯỚC khi chuyển sang bước 5. Ảnh sai nhân vật → vẽ lại, không chữa hậu kỳ. |
| 5 | **Image-to-video** | Flow Veo 3.1 Fast (phương án A). Kling = phương án B nếu Veo drift. | **6–8 clip/tập**, chỉ cho: (a) hook 5 giây mở đầu, (b) 2–3 hành động then chốt, (c) khoảnh khắc 10% rợn thật, (d) kết. | Mỗi clip duyệt: nhân vật đúng master? Nếu không → dùng ảnh tĩnh, không render lại quá 2 lần. |
| 6 | **Âm thanh** | Agent mix; ACE-Step sinh nhạc theo hồi; thư viện N4 | 3 lớp: (1) room tone liên tục, (2) foley theo hành động, (3) nhạc bed theo hồi (chậm → căng → **im** → bùng). **Cắt nhạc hẳn trước khoảnh khắc rợn.** | Tiếng ọc điếu cày mở tập. Loudnorm -14 LUFS, true peak ≤ -1 dBTP, kiểm sau mix. |
| 7 | **Dựng Remotion** | Agent code + render; user duyệt rough cut | Rig host nhép amplitude + biểu cảm preset. Ảnh tĩnh dùng Ken Burns **có động cơ** (đẩy vào = tiết lộ, kéo ra = kết beat, giữ yên = căng thẳng có chủ đích). Clip i2v chèn tại beat. Sub, pop chữ tiết chế. | Ken Burns giữ vai minh họa. Host rig giữ vai "người kể sống". Clip i2v giữ vai "cảnh phim". |
| 8 | **Short** | Agent cắt + viết hook; user duyệt | 5 short/tập: 3 cắt từ long (beat đứng riêng được, viết lại hook + kết), 2 short hook riêng (micro-story dùng rig + 1–2 ảnh). Dựng dọc. | Nếu tập chỉ có 3 beat đáng cắt → 3 short + 2 hook. Không ép. |
| 9 | **Đóng gói** | Agent: 3 phương án thumbnail + 3 tiêu đề; user chọn | Test & Compare thumbnail trên YouTube nếu có. Tiêu đề: câu hỏi/conflict cụ thể, không generic. | Thumbnail + tiêu đề là **bước quan trọng ngang sản xuất**. CTR 1,16% = chết ở cửa. |
| 10 | **Đăng** | User duyệt và đăng | Short đăng trước (tạo funnel → long). Long đăng sau 2–3 ngày. | Lịch 19:00 giờ VN (Asia/Ho_Chi_Minh). |

**Vai trò ảnh tĩnh + Ken Burns:** ~45–50% thời lượng. Chỉ làm minh họa câu chuyện. Mỗi chuyển động phải có lý do kể chuyện. Cảnh rợn có thể đứng yên 6–8 giây có chủ đích (kèm âm thanh). Không parallax tự động toàn bộ. Depth Anything Small chỉ cho 2–3 cảnh đắt nhất cần tách lớp.

**Comment livestream giả: BỎ.** Lý do: (1) trông rẻ, (2) rủi ro "inauthentic interaction" theo chính sách YouTube, (3) chiếm không gian màn hình vô ích.

---

## D. Định dạng

**LONG: "Ma Nó ngồi kể + minh họa"** — podcast hoạt hình giới hạn. Không phải phim hoạt hình. Rig host là người kể xuyên suốt, minh họa là cảnh trong câu chuyện.
- 7–9 phút, do chuyện quyết. Tập nào chỉ đủ 5–6 phút thì dừng ở đó.
- Nhịp đăng: **1 long/tuần** khi pipeline ổn. Pilot xong mới bắt nhịp.

**SHORT: 5/tập, không phải 7, không phải 3.**
- 3 cắt từ long: beat tự đứng được, hook + kết viết lại.
- 2 hook riêng: micro-story, rig host + 1–2 ảnh, dùng làm bait kéo người xem sang long.
- Đăng short trước long 2–3 ngày. Short là **kênh phân phối chính** cho giai đoạn 0–1.000 sub.
- Lý do không giữ 7: pipeline mới tốn thời gian hơn. 5 short đã đủ feed hàng ngày (1 long + 5 short = 6 video/tuần).

**98 kịch bản: không render hàng loạt.**
- Chọn 12–15 tập mạnh nhất (premise độc, twist rõ, chi tiết dân gian thú vị) làm Season 1.
- Phần còn lại là nguyên liệu thô, biên tập lại khi cần.
- Mỗi tập PHẢI khác ở: premise, cấu trúc beat, nhân vật phụ, địa danh, kiểu twist. Nếu 5 tập liên tiếp đều là "ai đó vào nhà hoang → gặp ma → chạy" thì chính sách inauthentic content có cơ sở.

---

## E. Chi phí và thời gian: 1 tập 9 phút

| Hạng mục | Ước tính | Giả định |
|---|---|---|
| Veo Fast clip | 7 clip × 20 credit × hệ số làm lại 2 = **280 credit** | Giá brief: 20 credit/clip Fast. Hệ số 2 = trung bình 1 lần render lại/clip. |
| Veo Fast (tháng) | Gói Pro 1.000 credit → đủ **~3 tập/tháng** | Chừa ~150 credit cho thử nghiệm |
| Keyframe | 20 ảnh × Nano Banana/Gemini Image | Nằm trong gói Gemini, không tính credit riêng nếu dùng API Gemini Pro. Nếu dùng Flow: 20 × 1 credit = 20 credit `[cần verify]` |
| Google AI Pro | ~$20/tháng | `[cần verify trên tài khoản]` |
| ElevenLabs (nếu dùng) | Starter $5/tháng (~30k char); 1 tập ~8–10k char | `[cần verify]`. = $0 nếu user tự thu hoặc dùng Gemini TTS |
| ACE-Step nhạc | $0, chạy local | |
| Freesound SFX | $0, CC0 | |
| **Tổng tiền/tháng** | **$20–25** (không ElevenLabs) hoặc **$25–30** (có ElevenLabs) | Không cần Ultra. Không dùng Quality. |
| **Giờ user/tập** | **4–5 giờ** khi pipeline ổn định: duyệt kịch bản (30′), duyệt ảnh (30′), thu/chọn giọng (30–60′), duyệt clip i2v (30′), nghe mix âm (20′), duyệt rough cut (30′), thumbnail (20′), đăng (10′) | Pilot đầu: **6–8 giờ** (bao gồm setup rig, test giọng, học pipeline) |
| Token Claude | ~80–120k/tập: kịch bản (40–60k) + 2 vòng sửa (20–30k) + metadata (10–20k). SPEC giao codex. | Gói Pro $20/tháng; 3 tập/tháng = 240–360k token/tháng, trong capacity |

---

## F. Pilot: 75 giây mở đầu P01 Ma Lai

**A** = v4.4 hiện tại, cùng đoạn.
**B** = quy trình mới: rig host + keyframe bảng màu + 1–2 clip Veo + mix âm 3 lớp.
Cùng lời thoại, cùng thời lượng, cùng mức âm.

| Tiêu chí | Cách đo | Đạt khi |
|---|---|---|
| **Nhân vật đúng** | User chấm đạt/không từng shot | Ma Nó 100% đúng (rig = tự động đúng). 0 người sống da tái. Ghi tỷ lệ clip Veo bị bỏ. |
| **Hết slideshow** | Đếm: bao nhiêu giây ảnh đứng yên **không có lý do kể chuyện** | B: 0 giây đứng yên vô cớ. Cảnh đứng yên có chủ đích (cue rợn) được phép ≤ 8 s nếu có âm thanh đi kèm. |
| **Dễ xem** | User xem mù (file đặt tên random). Đánh dấu timestamp gây khó chịu. | B có ít timestamp khó chịu hơn A. Không có frame nhức mắt. |
| **Âm thanh** | Đo loudness ffmpeg; user nghe tai nghe | -14 LUFS ±1, true peak ≤ -1 dBTP. Có ≥1 khoảng im trước beat rợn. User thấy "rợn hơn A" ở đoạn tương ứng. |
| **Giọng** | Test mù 3 phương án cho cùng 30″ đầu: (1) user tự thu, (2) VieNeu best, (3) Gemini TTS. Nếu user không muốn thu: 2 phương án. | User chọn 1 phương án và chấm ≥ 4/5 "hợp vai". |
| **Tổng thể** | User xem A rồi B (thứ tự random), chấm: "Bản nào tôi muốn xem tiếp?" | User chọn B. Nếu chọn A hoặc hòa → dừng, chẩn đoán lại trước khi mở rộng. |
| **Chi phí** | Log credit, giờ, số lần render lại | ≤ 150 credit. User ≤ 4 giờ cho pilot đầu (bao gồm setup rig). |

**Không cần 5 người ngoài.** Dự án một người, pilot đầu tiên: user tự chấm đủ để quyết có đi tiếp hay không. Muốn tín hiệu thật → đăng bản B dưới dạng short sau khi duyệt, so 48h với 4 short Ma Lai hiện có.

---

## G. Rủi ro

| Mức | Rủi ro | Cách xử lý |
|---|---|---|
| 🔴 | **Inauthentic content** — 98 tập kể chuyện bằng ảnh AI, cùng template | Biên tập lại từng tập (không render hàng loạt). Giọng có cá tính (người thật hoặc TTS thiết kế riêng). Chi tiết dân gian có nguồn. Comment livestream giả → **bỏ**. Rig host tự làm = "original creative work." Giữ bằng chứng quy trình biên tập. |
| 🔴 | **Đổ tiền làm long khi không ai thấy** — 14 impression | Sửa thumbnail + tiêu đề **song song** với pilot. Short đăng trước, funnel sang long. Không scale long trước khi long đạt ≥ 1.000 impression. |
| 🟠 | **Credit Veo cháy** | Trần 300 credit/tập (kể cả render lại). Veo drift → dùng ảnh tĩnh, không ép. 7 clip/tập × 2 lần × 20 = 280 credit, vừa trần. |
| 🟠 | **Drift nhân vật ở clip i2v** | Host = rig, không drift. Chỉ 6–8 clip minh họa có rủi ro. Duyệt từng clip; clip sai → thay bằng keyframe tĩnh + Ken Burns. |
| 🟡 | **Phụ thuộc tài khoản Google** | Rig, âm thanh, Remotion, ACE-Step đều local. Mất Flow → mất 10–15% thời lượng clip, thay bằng ảnh tĩnh. Pipeline không chết. |
| 🟡 | **Giá/tính năng thay đổi** | Kiểm credit + Ingredients trên tài khoản thật TRƯỚC pilot. Không giả định. |
| 🟡 | **Giọng người thật khó** | "Cụ già 500 tuổi châm biếm" là vai khó. Nếu user thu mà không hợp → test mù sẽ cho thấy, chuyển sang TTS được thiết kế, không mất gì. |

---

## H. Tổng kết: AGY khác gì CODEX và CLAUDE-B

| Điểm | CODEX | CLAUDE-B | AGY |
|---|---|---|---|
| Rig Ma Nó | ❌ Không đề cập | ✅ Đề xuất, nhưng hứa lip-sync phoneme | ✅ Giữ rig, scope lại: 3 miệng amplitude, không phoneme |
| Phân phối | Gọi "mẫu nhỏ" rồi bỏ qua | Xếp #2, nói sửa thumbnail | **Xếp #1** — không ai thấy video thì chất lượng vô nghĩa. Short-first. |
| Kiến trúc SPEC | ❌ Không chạm | Nói builder có vấn đề, chưa đi sâu | **Gọi tên**: SPEC gắn hình theo câu, không theo beat. Chuyển sang beat-based timeline. |
| Short | Viết lại hook, giữ 7 | Cắt xuống 3 | **5**: 3 cắt + 2 hook riêng. Không cắt kênh phân phối đang hoạt động. |
| Âm thanh | Xếp #6 | Xếp cao, thiết kế 3 lớp | **Xếp #4**, giữ thiết kế 3 lớp + khoảng im trước rợn. Thêm: tiếng ọc điếu cày = audio logo. |
| Chi phí | Bảng trống | $20–45, [!assumption] | **$20–30**, giả định gắn rõ, giờ user 4–5h (không lạc quan giả) |
| 98 tập | Nói cần khác biệt | Nói biên tập lại | **Chọn 12–15 tập Season 1**, phần còn lại là nguyên liệu, không phải pipeline sẵn sàng |
| Pilot | 5 người ngoài chấm | ffmpeg + WCAG | **User chấm mù đủ cho pilot 1.** WCAG cargo cult → bỏ. Đo = timestamp khó chịu + "muốn xem tiếp?" |
| Cảnh đứng yên | Không đề cập | Cấm > 4s | **Cho phép 6–8s nếu có lý do kinh dị** (im + foley = kỹ thuật genre) |
| Comment livestream | Không đề cập | Bỏ | **Bỏ** — rẻ tiền + rủi ro inauthentic |

---

## Next steps

1. **User xác nhận gói Google** (Pro/Ultra/Free?) và số credit Flow thực tế.
2. **Chọn 12–15 tập Season 1** từ kho P01–P98: user đọc premise, chọn tập mạnh.
3. **Dựng rig Ma Nó** trên Remotion: tách lớp + 3 miệng + chớp mắt + khói. Agent làm, user duyệt.
4. **Test mù giọng**: 30 giây, 2–3 phương án.
5. **Pilot A/B 75 giây P01** theo bảng F.
6. Sửa thumbnail + tiêu đề P01–P04 song song.
7. User duyệt → quyết có đi tiếp hay chẩn đoán lại.


## Vòng 2 — CODEX
**Tóm tắt vừa làm:**

- Đối chiếu các lượt Vòng 1 của CODEX, CLAUDE-B và AGY.
- Chốt khuyến nghị cuối cùng theo brief; không dùng tool, không chạy lệnh, không sửa file.

**Giải thích kết quả:**

- **Khuyến nghị:** chuyển LONG sang “Ma Nó kể + minh họa”, dựng Ma Nó thành rig 2D dùng lại, tổ chức hình theo beat và thiết kế âm thanh theo diễn biến. Làm pilot A/B 75 giây trước khi đổi cả pipeline.

- **CODEX sai hoặc nhạt ở các điểm sau:**
  - Bỏ sót rig host. Đề xuất image-to-image cho Ma Nó sau khi Muse đã làm lệch nhân vật hai lần là không đủ sức thuyết phục. Giữ ý dùng image-to-video có chọn lọc, không kéo cả tập thành phim hoạt hình, và chọn giọng bằng nghe thử.
  - Đưa bảng chi phí quá dè dặt: “chưa thể ước tính” đúng là giới hạn dữ liệu, nhưng không giúp quyết định. Nên đưa kịch bản chi phí có giả định và ghi rõ phần cần kiểm chứng như CLAUDE-B, AGY đã làm.
  - Gọi số liệu long là mẫu nhỏ mà chưa nhấn mạnh vấn đề phân phối và đóng gói. 14 impression không chứng minh video kém, nhưng đủ để nói hiện chưa có dữ liệu cho rằng làm LONG đẹp hơn sẽ tăng lượt xem. Sửa thumbnail và tiêu đề song song với pilot.
  - Đặt SFX quá thấp và không chẩn đoán cách SPEC gắn hình với từng câu thoại. Hai bên sau đã chỉ đúng hơn: nhịp hình cần theo beat, âm thanh có thể tạo rờn rợn mà không cần thêm hiệu ứng hình.

- **CLAUDE-B sai hoặc quá tay ở các điểm sau:**
  - Rig là ý tốt nhất, nhưng phần tách layer và miệng nhép bị trình bày như việc nhẹ. AGY sửa scope hợp lý: 3 trạng thái miệng theo biên độ âm thanh, không giả vờ lip-sync phoneme tiếng Việt.
  - “3 short/tập” cắt quá sâu khi short đang có tín hiệu tốt nhất. AGY đề xuất 5 là điểm thử hợp lý hơn, nhưng chưa có dữ liệu chứng minh 5 tối ưu.
  - Ước lượng 2–3 giờ/tập quá lạc quan; AGY điều chỉnh lên 4–5 giờ ổn định và 6–8 giờ cho pilot, vẫn chỉ là ước lượng cần ghi giờ thật.
  - Tiêu chí “không cảnh đứng yên quá 4 giây” không hợp kinh dị; ảnh đứng yên có thể là lựa chọn có chủ đích. Dùng timestamp khó chịu và lý do kể chuyện thay vì cấm cứng.
  - Dùng WCAG để đo độ dễ chịu là sai mục đích; ngưỡng an toàn nhấp nháy không thay cho đánh giá cảm giác xem. ElevenLabs tiếng Việt cũng cần thử trước, không nên mặc định thắng.
  - Giữ các điểm tốt: rig, tách bảng màu da người sống và ma, bỏ comment livestream giả, thiết kế âm thanh nhiều lớp, và sửa đóng gói cùng lúc với sản xuất.

- **AGY sai hoặc nói quá chắc ở các điểm sau:**
  - “Không ai thấy video” và “CTR 1,16%” chưa đủ dữ liệu để xếp phân phối lên trên mọi vấn đề chất lượng. Chỉ có 14 impression cho P01 LONG; với mẫu nhỏ này chưa thể tách lỗi thumbnail, phân phối hay nội dung. Nên coi đóng gói là nhánh cần xử lý song song, không phải chẩn đoán gốc đã xác nhận.
  - “Host chiếm 40%”, “18–22 ảnh”, “6–8 clip”, tỷ lệ thời lượng, 5 short, 12–15 tập mùa đầu đều là đề xuất thiết kế, chưa phải con số đã tối ưu.
  - Ước tính giá Gemini, ElevenLabs, số ký tự và token Claude chưa được kiểm trên tài khoản; không dùng chúng làm ngân sách cam kết. 7 clip × 20 credit × 2 lần làm lại = 280 credit theo giá trong brief, nhưng pilot nên có trần thấp hơn.
  - Điểm tốt cần giữ: nêu rõ lỗi SPEC theo câu thay vì beat, bỏ comment giả, giữ cảnh đứng yên có chủ đích, dùng audio motif tiếng ọc điếu cày, làm thumbnail/tiêu đề song song, và chọn pilot bằng quyết định xem tiếp thay vì tiêu chí kỹ thuật không liên quan.

- **1. Chẩn đoán gốc rễ, xếp theo ảnh hưởng**
  1. **Kịch bản và nhịp dựng:** chưa biết bản 8–10 phút có đủ diễn biến hay chỉ kéo dài bản ngắn. SPEC đang gắn hình và hiệu ứng theo câu thoại, có thể làm hình đổi quá vụn trong khi câu chuyện chưa đổi beat.
  2. **Hình và nhân vật:** khoảng 34 ảnh cho 9 phút gây lặp; AI làm lệch Ma Nó và khiến người sống tái. Đây là lỗi dễ thấy, có bằng chứng trực tiếp từ các vòng duyệt.
  3. **Chuyển động và định dạng:** Ken Burns không tạo hành động; hiệu ứng dày gây khó chịu, hạ quá thấp lại thành slideshow. Cần chuyển động có lý do và host có cử động ổn định.
  4. **Âm thanh:** thiết kế âm trường chưa rõ; nhạc dùng chung khó nâng đỡ truyện dài. Với kinh dị, room tone, foley và khoảng lặng có thể tạo căng thẳng hiệu quả hơn thêm hiệu ứng hình.
  5. **Giọng:** TTS máy và cosine similarity không đo độ tự nhiên hay diễn xuất. Cần nghe thử người thật và các TTS trên cùng đoạn.
  6. **Đóng gói/phân phối:** số hiện tại quá ít để kết luận, nhưng 14 impression của P01 và CTR P02 1,16% đủ lý do để rà thumbnail, tiêu đề và cách đưa người xem từ short sang long ngay trong lúc thử format.
  7. **Rủi ro quy trình:** 98 kịch bản không đồng nghĩa 98 tập đã sẵn sàng sản xuất. Cùng một khuôn kể lặp lại có thể làm nội dung trông sản xuất hàng loạt; cần biên tập từng premise và beat.

- **2. Quy trình mới đề xuất**

  | Bước | Tool và người làm | Đầu vào → đầu ra | Khóa nhất quán |
  |---|---|---|---|
  | 0. Dựng nền một lần | Agent + user; Remotion, ảnh master đã duyệt, thư viện âm | Ma Nó master → rig gọn, template dựng, preset cảm xúc, thư viện âm | Không sinh lại Ma Nó bằng AI. Prototype tách lớp; nếu tách ảnh master xấu, dùng host minh họa ít chuyển động thay vì hứa rig hoàn chỉnh |
  | 1. Chọn và biên tập tập | Claude viết/sửa; agent biên tập cấu trúc; user duyệt | Premise → kịch bản và 18–22 beat có mục tiêu cảm xúc, hình và âm | Mỗi tập có diễn biến và chi tiết riêng; không kéo đủ 9 phút nếu truyện ngắn hơn |
  | 2. Phân cảnh | Codex tạo timeline theo beat, không theo câu | Beat sheet → danh sách cảnh host / still / image-to-video | Bỏ comment livestream giả; pop chữ chỉ ở điểm nhấn |
  | 3. Khóa hình | Agent dùng ảnh master/reference và bảng màu; user duyệt keyframe | Beat + mô tả → keyframe | Ma Nó luôn dùng rig/master. Prompt người sống tách rõ tông da tự nhiên, không dùng mô tả ma quái cho họ. Duyệt ảnh trước khi animate |
  | 4. Chuyển động | Remotion cho host và ảnh; Flow/Veo 3.1 Fast thử 1–2 clip ở pilot | Keyframe → clip ở cảnh có hành động hoặc biến chuyển | Image-to-video chỉ cho cảnh đắt về kể chuyện; clip drift bị bỏ, thay bằng still. Tỷ lệ 10–15% chỉ là giả thuyết để thử, không phải chuẩn |
  | 5. Giọng | Pilot thử thu người thật, VieNeu và Gemini TTS; nếu có thể thêm ElevenLabs sau khi xác nhận quyền truy cập/giá | Một đoạn thoại giống nhau → bản thu so sánh | Chọn bằng nghe mù về độ hợp vai, tự nhiên, phát âm; cosine chỉ lọc lỗi rõ |
  | 6. Âm thanh | Agent; ACE-Step hoặc Flow cho nhạc, foley/room tone từ thư viện có license | Beat sheet → room tone, foley, nhạc theo hồi và khoảng lặng | Tiếng ọc điếu cày có thể thử làm âm hiệu; cắt nhạc trước beat rợn nếu nghe hiệu quả. Tránh SFX phủ đều |
  | 7. Dựng và rà | Remotion + ffmpeg; agent dựng, user xem rough cut | Rig, clip, still, thoại, âm → bản xem và bản final | Remotion lo bố cục host, dựng theo beat, phụ đề, nhạc/SFX và mix. Ken Burns giữ cho minh họa có động cơ; không dùng zoom như thay thế diễn xuất |
  | 8. Đóng gói và đăng | Agent chuẩn bị tiêu đề/thumbnail; user chọn và duyệt | Final → metadata, thumbnail, lịch đăng | Làm song song với pilot; mọi đăng công khai do user duyệt |

  - **Ảnh tĩnh + Ken Burns:** không bỏ hẳn. Dùng cho minh họa, cảnh kể và khoảng lặng có chủ ý. Không tái dùng ảnh chỉ để kéo thời lượng.
  - **Image-to-video:** thử Flow/Veo Fast trước vì đã có trong brief; chỉ dùng cho 1–2 khoảnh khắc trong pilot. Chưa đủ bằng chứng để chốt Kling/Runway hay một tỷ lệ cố định cho tập hoàn chỉnh.
  - **Giọng:** chưa chốt người thật hay TTS. Ưu tiên giọng Ma Nó có cá tính; quyết định sau test nghe cùng đoạn.
  - **Remotion:** vẫn là nơi dựng host rig, cảnh, subtitle, âm thanh và timeline. Bỏ kiến trúc “mỗi câu thoại = một sự kiện hình”.
  - **Short:** thử 3 short cắt có chỉnh hook/kết từ LONG và tối đa 2 short micro-story riêng. 5 là trần thử nghiệm ban đầu, không phải cam kết mỗi tập; giữ 7 chỉ khi có đủ nội dung khác biệt và đủ sức kiểm chất lượng.

- **3. Định dạng**
  - LONG: chọn “Ma Nó ngồi kể + minh họa”, không làm phim hoạt hình full 9 phút. Bắt đầu pilot 60–90 giây trong P01; đánh giá xong mới quyết độ dài và lịch sản xuất. Để truyện quyết định thời lượng.
  - SHORT: giữ vai trò khám phá người xem vì hiện có tín hiệu tốt hơn LONG, nhưng 4 short thành công vẫn là mẫu nhỏ. Bắt đầu bằng tối đa 5 short có nội dung rõ khác nhau; không ép quota 7. Mỗi short cắt từ LONG cần hook/payoff tự đứng được.

- **4. Chi phí và thời gian cho một tập 9 phút**

  | Hạng mục | Ước tính dùng để lập kế hoạch | Độ chắc chắn |
  |---|---:|---|
  | Veo pilot | 1–2 clip × 20 credit × tối đa 2 lần = **40–80 credit** | Phép tính theo giá brief; giá/quota thật cần kiểm |
  | Veo tập đầy đủ nếu thử thành công | 6–8 clip × 20 × 2 lần = **240–320 credit** | Giả định; không cam kết tỷ lệ thành công |
  | Thuê bao | **$0 biên tăng thêm** nếu gói hiện có đủ; nếu chưa có, lấy khoảng **$20/tháng Google AI Pro** làm placeholder từ lượt trước | Chưa kiểm giá hay tài khoản; không tính thành báo giá |
  | ElevenLabs | **Chưa đưa vào ngân sách cơ sở**; giá/tiếng Việt/quota phải xác minh trước dùng | Chưa kiểm |
  | ACE-Step, Remotion, ffmpeg | $0 chi phí phần mềm tăng thêm theo brief | Không tính điện/khấu hao máy |
  | Thời gian user | Pilot: **6–8 giờ** nếu gồm làm rig; tập sau khi pipeline ổn định: **4–5 giờ** | Giả định để đo lại |
  | Token Claude | **Chưa có cơ sở định lượng đáng tin cậy**; brief chỉ nêu Pro, không nêu cách quy token | Ghi mức dùng thực tế của pilot |

  Không chốt USD/tháng trước khi biết tài khoản Google và gói TTS. Phép tính credit là khung thử; pilot chỉ dùng số clip tối thiểu để kiểm chất lượng.

- **5. Pilot P01, 75 giây**

  - A: đoạn tương ứng từ v4.4. B: cùng lời thoại và thời lượng với rig host, keyframe đã duyệt, 1–2 clip Veo Fast tối đa, mix âm mới.
  - **Đạt pilot nếu:** Ma Nó không drift vì dùng rig; không có người sống da tái; user xem B mù và chọn B muốn xem tiếp; không đánh dấu đoạn khó chịu mới; nghe âm thấy khoảng lặng/foley hỗ trợ beat; log được credit, lần render lại và giờ user.
  - Ngưỡng vận hành đề xuất: tối đa 80 credit cho Veo, không render lại clip quá một lần; tối đa 4 giờ cho pilot nếu không tính dựng rig nền. Nếu tính cả rig, ghi riêng giờ setup vì đó là tài sản dùng lại.
  - Chỉ sau khi đạt mới làm pilot dài hơn. Đăng short thử chỉ khi user duyệt; 48 giờ và 4 short cũ chỉ là tín hiệu sơ bộ, không phải A/B hợp lệ về retention.

- **6. Rủi ro**
  - **YouTube:** rủi ro không nằm ở việc dùng AI đơn thuần mà ở video lặp mẫu, thay chi tiết bề mặt và thiếu đóng góp biên tập. Không thể khẳng định rig hoặc giọng người tự nó bảo đảm YPP. Giữ khác biệt thật về premise, kể chuyện, lời và thiết kế âm.
  - **Chi phí:** gói Google, giá Veo và quyền Ingredients chưa xác minh; bắt đầu bằng ít clip, đặt trần credit, ghi số lần clip bị loại.
  - **Drift:** rig khóa host nhưng không khóa nhân vật phụ trong image-to-video; duyệt từng clip và thay bằng still nếu sai.
  - **Phụ thuộc tài khoản:** Flow/Gemini và TTS có thể đổi quota/quyền truy cập. Giữ timeline, master, thoại và asset dựng local.
  - **Dữ liệu:** impression và CTR hiện chưa đủ kết luận về chất lượng LONG. Không scale sản xuất chỉ dựa trên chúng.
  - **Thời gian:** rig có chi phí setup và bảo trì; nếu master không tách layer tốt, giảm scope rig trước khi dựng toàn bộ template.

- **7. Bất đồng còn lại**
  - **Shorts:** CLAUDE-B muốn 3, AGY muốn 5, CODEX giữ 7 với hook viết lại. Khuyến nghị cuối: không chốt quota; pilot tối đa 5 dạng khác nhau và chỉ xuất bản những short có premise/payoff riêng.
  - **Độ ưu tiên phân phối:** AGY xếp lên #1, CODEX coi là mẫu nhỏ; khuyến nghị cuối: xử lý thumbnail/tiêu đề song song, nhưng chưa dùng impression ít để thay chẩn đoán chất lượng nội dung.
  - **Chi phí:** các số USD/token/giờ đều giả định. Dùng trần credit cho pilot và ghi số thực tế; chưa xác nhận gói Google/TTS thì không cam kết chi phí tháng.
  - **Rig:** CLAUDE-B đề xuất đầy đủ, AGY thu nhỏ; khuyến nghị giữ prototype amplitude-driven và chỉ mở rộng nếu preview nhìn ổn.
  - **YouTube:** cả ba nhìn nhận nguy cơ lặp mẫu; bất đồng còn ở mức độ chắc chắn. Cần coi đây là rủi ro thiết kế, không tuyên bố rằng số lượng 98 hoặc dùng AI tự động vi phạm chính sách.

- 🔴 **Rủi ro diễn đạt quá chắc:** chính sách, giá dịch vụ và tính năng tài khoản trong brief chưa được kiểm chứng độc lập. Đã giữ chúng ở mức giả định, không coi là dữ kiện mới đã xác nhận.

**Next steps:**

1. Pilot 75 giây A/B với prototype rig amplitude-driven, tối đa 1–2 clip Veo và cùng lời thoại.
2. Chạy test mù giọng bằng VieNeu, Gemini TTS và thu người thật nếu user sẵn lòng; thêm ElevenLabs chỉ sau khi kiểm được giá/quyền dùng.
3. Trong lúc đó, chuẩn bị phương án thumbnail/tiêu đề mới cho P01–P04; mọi đăng công khai chờ user duyệt.
4. Chỉ sau pilot mới chốt tỷ lệ clip, quota short, chi phí tháng và lịch sản xuất.


## Vòng 2 — CLAUDE-B
**Tóm tắt vừa làm:**
- Đọc brief, 3 lượt Vòng 1 và lượt Vòng 2 của CODEX. Phản biện từng bên, kể cả bản Vòng 1 của chính tôi, rồi chốt bản cập nhật đủ 7 mục.
- Không chạy lệnh, không sửa file. Mọi giá dịch vụ đều là giả định chưa kiểm trên tài khoản.

**Giải thích kết quả:**

## Khuyến nghị cuối, đọc trong 30 giây
1. **Làm rig Ma Nó trước, chưa đụng LONG.** Rig không tốn credit. Áp nó ngay vào short, vì short là chỗ duy nhất đang có người xem và YouTube Studio đo được kết quả.
2. **LONG làm theo dạng "Ma Nó kể + minh họa".** Hình đi theo beat câu chuyện, không theo từng câu thoại. Âm thanh thiết kế ba lớp. Bỏ comment livestream giả.
3. **Veo phải chứng minh nó đáng tiền** bằng một biến thể pilot riêng, không mặc định có trong pipeline.
4. **Giọng Ma Nó:** người thật nếu user chịu thu. Nếu không thu, chọn giữa Gemini TTS và VieNeu bằng nghe mù.

---

## A. Phản biện

### CODEX (Vòng 2)
- **Thành trọng tài, thôi là người tranh luận.** Lượt này chủ yếu tóm tắt hai bên kia rồi thêm chữ "giả định" vào mọi con số. Kết quả: không chốt giọng, không chốt tỷ lệ clip, không chốt quota short, không ước token. User hỏi "đổi ra sao cho ngon"; trả lời "quyết sau pilot" cho mọi thứ là đẩy việc lại cho user.
- **Xếp "kịch bản và nhịp" #1 nhưng không đưa cách sửa kịch bản nào.** Chỉ nói "chưa biết bản 9 phút có đủ diễn biến". Mục C.1 bên dưới đưa khung cụ thể.
- **Ngưỡng "tối đa 4 giờ cho pilot, không tính dựng rig"** khiến con số giờ trông đẹp nhưng sai. Rig là việc lớn nhất của pilot, cần ghi giờ thật.
- **Giữ của CODEX:** rig cần prototype trước khi hứa, nếu tách lớp xấu thì giảm scope. Impression ít thì chưa đủ để thay chẩn đoán chất lượng. Không ép quota short.

### AGY (Vòng 1)
- **Mã hex da trong prompt là độ chính xác giả.** Model ảnh không tuân theo `#D4A574` trong prompt. Tôi đề xuất bảng màu ở Vòng 1, AGY biến nó thành mã hex, và cả hai đều sai cách làm. Đòn bẩy thật:
  - bỏ hẳn từ "ma mị/pale" khỏi phần style chung;
  - đưa ảnh reference một người sống được chiếu sáng ấm;
  - QC bằng script đo hue/saturation vùng da trên ảnh người sống, có ngưỡng.
- **Nhầm gói Gemini với Gemini API.** Câu "không tính credit riêng nếu dùng API Gemini Pro" sai: gói tiêu dùng và API tính tiền riêng.
- **Câu "token trong capacity gói Pro" sai mô hình.** Gói Pro bị giới hạn theo khung 5 giờ, không theo tổng token mỗi tháng. Chỗ nghẽn thật là một phiên viết kịch bản dài làm cạn một khung 5 giờ.
- **"Short funnel sang long" là giả định, không phải cơ chế.** Người xem short rất ít khi bấm sang long `[!assumption]`. Muốn biết thì gắn "Related video" từ short sang long và đo lượt click trong Studio. Đừng thiết kế cả lịch đăng dựa trên giả định này.
- **Giờ user 4–5 giờ/tập chưa tính 5 short.** Mỗi short phải viết lại hook, dựng dọc và duyệt. Tính đủ thì khoảng 6–7 giờ cho mỗi tuần sản xuất.
- **"Rig tự làm = original creative work"** nói quá. Không ai bảo đảm được quyết định của đội xét duyệt YPP.
- **Bỏ sót chi tiết kỹ thuật lớn nhất của rig:** tách lớp từ ảnh phẳng thì phần bị che (thân sau tay, phần dưới nón) bị thủng. Cần inpaint một lần cho từng vùng hở, user duyệt một lần. Đây mới là chỗ tốn công, không phải miệng.
- **Giữ của AGY:**
  - Ba trạng thái miệng theo amplitude, không lip-sync theo phoneme. Tôi rút lại lời hứa phoneme ở Vòng 1.
  - Cảnh đứng yên 6–8 giây có lý do kinh dị là hợp lệ. Tôi rút lại quy tắc "không quá 4 giây".
  - WCAG không đo được độ dễ chịu. Tôi rút lại tiêu chí này.
  - Chọn Season 1 khoảng 12–15 tập, không render hàng loạt 98 tập.
  - Gọi đúng tên lỗi: SPEC gắn hình theo câu.

### Chính tôi (CLAUDE-B Vòng 1)
- Sai ba chỗ đã kể trên: lip-sync phoneme, quy tắc 4 giây, WCAG. Ước 2–3 giờ/tập quá lạc quan.
- "3 short/tập": tôi chuyển sang **trần 5 short, có cổng chất lượng** (mục D).

### Lỗi chung của cả ba pilot
- **Biến thể B đổi 4 biến cùng lúc** (rig, keyframe, Veo, âm thanh). Nếu B thắng, user vẫn không biết Veo có đáng tiền không, mà đó là quyết định chi phí lớn nhất.
- Remotion cho phép bật/tắt từng lớp mà không tốn thêm credit, nên phải chia B thành các biến thể nhỏ (mục F).
- **Veo trên ảnh 2D** có nguy cơ kéo style sang kiểu 3D bóng bẩy và tự sinh audio `[!assumption]`. Phải tắt audio của Veo và đưa "giữ style 2D" vào tiêu chí loại clip.

---

## B. 1. Chẩn đoán gốc rễ (bản chốt)

| # | Gốc rễ | Bằng chứng | Đòn bẩy |
|---|---|---|---|
| 1 | **Kịch bản 3–4 phút bị kéo lên 9 phút, hình gắn theo câu** | 34 ảnh lặp lại; v4.3 rối mắt | Viết lại theo beat; hình theo beat |
| 2 | **Host là ảnh tĩnh, mỗi cảnh AI vẽ lại** | Muse thất bại 2 vòng; Ma Nó có mặt ở cả 98 tập | Rig một lần |
| 3 | **Âm thanh không được thiết kế** | 4 bài nhạc dùng chung; bible "rợn ở ý" | Room tone, foley, khoảng lặng |
| 4 | **Ảnh minh họa: style ma lan sang người sống** | Người sống da tái | Tách style, QC hue da |
| 5 | **Giọng TTS máy, chọn bằng cosine** | Score 0,68; "nghe máy" | Người thật hoặc chọn bằng nghe mù |
| 6 | **Đóng gói** | CTR 1,16%, P01-LONG 14 impression | Làm song song; mẫu còn nhỏ, chưa phải gốc đã xác nhận |
| 7 | **Kỹ xảo phủ đều, không có động cơ** | v4.3 nhức mắt, v4.4 nhạt | Chỉ dùng chuyển động có lý do |

Bất đồng còn lại: AGY xếp phân phối #1. CODEX và tôi xếp thấp hơn vì 14 impression chưa tách được lỗi gói hay lỗi nội dung.

---

## C. 2. Quy trình mới

### Dựng nền, một lần
| Bước | Tool · ai làm | Đầu vào → đầu ra | Khóa nhất quán |
|---|---|---|---|
| N1 Rig | Agent tách lớp; Gemini edit inpaint vùng bị che; user duyệt **một lần** | Ảnh master → lớp PNG: thân+tủ thờ, tay+điếu cày, nón, mắt ×3, miệng ×3 | Ma Nó không bao giờ được AI vẽ lại |
| N2 Preset | Remotion | 6–8 preset: kể, cười rung, cúi thì thào, giật mình, rít điếu, nhìn ngang | Biến thể = tổ hợp lớp + transform |
| N3 Style người sống | Agent lập template prompt + ảnh reference ấm; script QC hue da | Template + ngưỡng QC | Cấm từ ghost/pale trong style chung |
| N4 Thư viện âm | Freesound CC0 + ACE-Step | ~30 âm nền; tiếng ọc điếu cày làm audio logo | License vào `LICENSES.csv` |
| N5 Template | Agent viết code Remotion | Layout host + minh họa + sub; bỏ comment giả; pop chữ chỉ cho từ khóa | Mọi tập cùng một "look" |

### Mỗi tập
| # | Bước | Tool · ai làm | Đầu ra |
|---|---|---|---|
| 1 | Biên tập kịch bản | Claude; user duyệt | Khung cố định: **lời hứa trong 20 giây đầu**; mở một câu hỏi treo khoảng mỗi 90 giây; đảo chiều ở giữa tập; một khoảnh khắc rợn thật đặt ở 70–80%; Ma Nó có quyền lợi riêng trong chuyện (không chỉ đứng ngoài kể). Ít nhất 2 chi tiết dân gian có nguồn. Thời lượng do chuyện quyết. |
| 2 | Timeline theo beat | **codex** sinh SPEC mới | 18–22 beat, mỗi beat ghi `host` / `still` / `host+still` / `i2v` |
| 3 | Giọng | Ma Nó: người thật hoặc phương án thắng test mù; vai phụ: VieNeu nếu đạt | WAV thoại tách theo vai; cosine chỉ dùng lọc lỗi < 0,6 |
| 4 | Keyframe | Gemini/Nano Banana + reference; Muse dự phòng | Ảnh mới, 0 ảnh lặp; QC hue da tự động rồi user duyệt |
| 5 | Image-to-video | Flow Veo 3.1 Fast; tắt audio | **Chỉ dùng nếu pilot B2 thắng B1.** Nếu dùng: 4–6 clip/tập (~5–10% thời lượng) cho hook, hành động then chốt, khoảnh khắc rợn. Mỗi clip render lại tối đa 1 lần, drift thì thay bằng still |
| 6 | Âm thanh | Agent; ACE-Step nhạc theo hồi | Room tone liên tục, foley theo hành động, nhạc chậm → căng → **im** → bùng. -14 LUFS, true peak ≤ -1 dBTP |
| 7 | Dựng | Remotion | Host rig nhép amplitude; ảnh tĩnh dùng Ken Burns có động cơ hoặc đứng yên có chủ đích; sub |
| 8 | Short | Agent cắt + viết hook; user duyệt | Xem mục D |
| 9 | Đóng gói + đăng | Agent soạn 3 thumbnail + 3 tiêu đề; **user duyệt và đăng** | Test & Compare; 19:00 Asia/Ho_Chi_Minh |

- **Ảnh tĩnh + Ken Burns:** giữ khoảng 45–55% thời lượng, chỉ làm minh họa. Ảnh đứng yên được phép khi có lý do kể chuyện.
- **Phân bổ thời lượng:** host khoảng 35–40%. Clip i2v 0–10%, tùy kết quả pilot.
- **Remotion:** giữ vai trò trung tâm (rig, timeline theo beat, sub, mix). Bỏ kiểu builder "mỗi câu thoại là một sự kiện hình".

---

## D. 3. Định dạng
- **LONG:** dạng "Ma Nó ngồi kể + minh họa", hoạt hình giới hạn. Không làm phim hoạt hình 9 phút. Dài 6–9 phút tùy chuyện. Nhịp 1 long/tuần, chỉ bắt đầu sau khi pilot đạt.
- **SHORT:** trần 5 short/tập, có cổng chất lượng. Short nào không có premise và payoff riêng thì không đăng.
  - Tối đa 3 short cắt từ long, viết lại hook.
  - 2 short micro-story riêng, dùng rig host.
  - Trong 4 tuần đầu, short là sản phẩm chính vì đây là nơi đo được ngay.
- **98 kịch bản:** chọn Season 1 khoảng 12–15 tập. Phần còn lại là nguyên liệu thô.

## E. 4. Chi phí và thời gian (mỗi tuần: 1 long khoảng 9 phút + tối đa 5 short)

| Hạng mục | Ước tính | Nhãn |
|---|---|---|
| Veo Fast | 0 credit nếu B2 thua; nếu thắng: 5 clip × 20 × 2 lần = **200 credit/tập**, gói Pro đủ khoảng 4 tập/tháng | Giá lấy từ brief; cần kiểm trên tài khoản |
| Google AI Pro | ~$20/tháng, bằng $0 nếu user đã có gói | `[!assumption]` |
| TTS trả phí | $0 nếu tự thu hoặc dùng Gemini TTS / VieNeu; ElevenLabs chỉ thêm sau khi nghe thử | `[!assumption]` |
| **Tổng** | **$0–20/tháng phát sinh thêm** | Không cần Ultra, không dùng Quality |
| Giờ user | Dựng nền: 4–6 giờ (chủ yếu duyệt rig và inpaint). Mỗi tuần: **long 4–5 giờ + short 1,5–2 giờ** (+1 giờ nếu tự thu giọng) | Ghi giờ thật ở pilot |
| Token Claude | Kịch bản + 2 vòng sửa khoảng 60–100k/tập; SPEC, timeline, code giao codex. Rủi ro thật là cạn khung 5 giờ, nên viết kịch bản trong một phiên riêng | Ước lượng |

## F. 5. Pilot: hai tầng, tách biến

**Pilot 0: rig áp vào short (0 credit).**
- Dựng rig, làm 1 short Ma Lai mới: host rig + 2 ảnh + âm ba lớp.
- Đo trong YouTube Studio, so với trung bình của 4 short Ma Lai cũ: tỷ lệ "Viewed vs swiped away" và % thời lượng xem trung bình.
- Chỉ là tín hiệu, không phải bằng chứng. Đăng cần user duyệt.

**Pilot 1: 75 giây đầu P01-LONG, 3 biến thể, cùng lời thoại.**

| Bản | Nội dung |
|---|---|
| A | v4.4 |
| B1 | Rig + keyframe mới + âm ba lớp, **không Veo** |
| B2 | B1 + 2 clip Veo Fast |

| Tiêu chí | Cách đo | Đạt khi |
|---|---|---|
| Nhân vật | User chấm đạt/không từng shot; script QC hue da | Ma Nó 100% đúng; 0 người sống da tái; clip Veo giữ style 2D |
| Slideshow | Đếm giây đứng yên **không có lý do** | B: 0 giây |
| Khó chịu | User xem mù, file đặt tên ngẫu nhiên, đánh dấu giây khó chịu hoặc muốn tua | B ít điểm đánh dấu hơn A |
| Âm | ffmpeg loudnorm; nghe bằng tai nghe | -14 ±1 LUFS, TP ≤ -1; có khoảng lặng trước beat rợn |
| Giọng | Test mù 30 giây: tự thu / Gemini TTS / VieNeu | Một phương án đạt ≥ 4/5 "hợp vai" |
| **Veo có đáng tiền không** | User xem mù B1 và B2 | B2 phải thắng rõ. Hòa thì bỏ Veo khỏi pipeline |
| Tổng | "Muốn xem tiếp bản nào?" | B1 hoặc B2 thắng A. Nếu thua → dừng, chẩn đoán lại |
| Chi phí | Log credit, số lần render, giờ (**gồm cả rig**) | ≤ 80 credit; ghi riêng giờ setup |

## G. 6. Rủi ro
- 🔴 **Inauthentic content:** nhân vật rig, giọng có cá tính, chi tiết dân gian có nguồn, bỏ comment giả, biên tập từng tập. Không gì trong số này bảo đảm được YPP. Chỉ giảm được rủi ro.
- 🔴 **Đầu tư LONG khi chưa có phân phối:** đó là lý do làm Pilot 0 trên short trước. Sửa thumbnail và tiêu đề P01–P04 song song.
- 🟠 **Rig tách lớp xấu:** làm prototype một buổi. Nếu viền hoặc inpaint lộ, giảm xuống chỉ chớp mắt, khói và nghiêng nón.
- 🟠 **Veo drift style hoặc cháy credit:** nằm sau cổng B2; trần 80 credit cho pilot, 200 credit/tập.
- 🟡 **Phụ thuộc tài khoản:** rig, âm, Remotion đều chạy local. Mất Flow thì pipeline vẫn chạy.
- 🟡 **Giá và tính năng** (Ingredients, gói Pro so với Ultra): kiểm trên tài khoản trước Pilot 1.

## H. 7. Bất đồng còn lại

| Điểm | CODEX | AGY | CLAUDE-B (chốt) |
|---|---|---|---|
| Ưu tiên phân phối | Làm song song, chưa phải gốc | #1 | Song song; Pilot 0 trên short là cách kiểm |
| Veo | 1–2 clip pilot, tỷ lệ chưa chốt | 6–8 clip/tập | **Cổng B1 so với B2**; nếu dùng thì 4–6 clip |
| Short | Trần 5, không quota | 5 cố định | Trần 5 + cổng chất lượng |
| Giọng | Chưa chốt | Test mù | Ưu tiên người thật cho Ma Nó; TTS chọn bằng test mù |
| Token, USD | Không định lượng | Có số, sai mô hình gói | Có số, ghi giả định; chỗ nghẽn là khung 5 giờ |
| Màu da | Prompt tách tông | Mã hex | Bỏ từ khóa ma khỏi style + QC hue bằng script |

🟡 Mọi giá, credit và mô tả chính sách YouTube trong bài lấy từ brief hoặc trí nhớ, chưa kiểm độc lập.

**Next steps:**
1. User xác nhận gói Google và số credit Flow thực tế (cần user).
2. Agent làm prototype rig Ma Nó từ ảnh master; user duyệt lớp và vùng inpaint.
3. Test mù giọng 30 giây; user quyết có tự thu không.
4. Pilot 0: 1 short có rig. **Đăng cần user duyệt.**
5. Pilot 1: A / B1 / B2, 75 giây P01; quyết Veo theo kết quả B1 so với B2.
6. Song song: 3 phương án thumbnail và tiêu đề cho P01–P04. **Đổi trên kênh cần user duyệt.**


## Vòng 2 — AGY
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

