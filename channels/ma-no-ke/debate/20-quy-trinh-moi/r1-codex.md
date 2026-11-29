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
