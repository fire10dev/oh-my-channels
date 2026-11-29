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
