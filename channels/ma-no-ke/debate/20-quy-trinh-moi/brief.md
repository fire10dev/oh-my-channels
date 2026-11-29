# Brief: thay quy trình sản xuất kênh "Ma Nó Kể" để chất lượng đạt (28/11/2026)

## Câu user hỏi
"Chất lượng làm ra ở quy trình hiện tại làm tôi không hài lòng. Đổi quy trình ra sao cho ngon?" Yêu cầu research thị trường và tranh luận với các đồng nghiệp AI.

## Kênh
- **Ma Nó Kể** (@MaNoKeChuyen), tiếng Việt, mở từ 19/11/2026. Thể loại kinh dị trào phúng, kể từ góc nhìn con ma.
- MC là "Ma Nó": ma nhà 500 tuổi, tròn, trắng ngà, đội nón mê, ôm điếu cày, ngồi trên nóc tủ thờ.
- Bible: "Rợn ở ý, không ở hình". Khoảng 50% trào phúng, 40% rờn rợn, 10% một khoảnh khắc rợn thật. Không jump scare, không máu.
- Mỗi tập gồm 1 LONG và 7 SHORT. Kho kịch bản có 98 tập (P01–P98). Đã đăng P01–P04 bản 3–4 phút và các short.
- Số liệu 28/10–25/11: 4 short Ma Lai được 7.560/13.618 view và 14/27 sub. P01-LONG chỉ có 14 lượt hiển thị. P02 có CTR 1,16%.
- Đang làm: pilot LONG Ma Lai dài 8–10 phút (P01V4).

## Quy trình hiện tại
1. Claude viết kịch bản. Builder Python có SPEC gồm các câu thoại, mỗi câu gắn ảnh, framing, pop chữ, sfx và comment livestream.
2. Ảnh: AI image (Muse.ai, trước đây là ChatGPT/Gemini qua Chrome). Mỗi tập khoảng 34 ảnh tĩnh 16:9 kiểu hoạt hình 2D.
3. Giọng: VieNeu TTS chạy local, 4 giọng. Hiệu ứng ffmpeg riêng cho từng nhân vật, chọn bản tốt nhất bằng cosine similarity.
4. Remotion dựng video từ timeline JSON: Ken Burns pan/zoom trên ảnh tĩnh, cắt cảnh, pop chữ, sub, bình luận livestream giả, nhạc nền.
5. Nhạc nền: Flow Music, 4 bài dùng chung.
6. Loudnorm -14 LUFS, rồi đăng qua YouTube API.

## Vì sao user không hài lòng (các vòng v4 → v4.4)
- **Hình tĩnh và zoom nhiều.** Kéo lên 9 phút thì thành slideshow. Cùng khoảng 34 ảnh bị dùng đi dùng lại.
- **Nhân vật không nhất quán** giữa các ảnh. Người sống cũng có da tái nhợt giống ma, trông lạ.
  - Muse vòng 1 vẽ lại theo character sheet: đổi hẳn mặt và dáng nhân vật, user từ chối.
  - Muse vòng 2 chỉ tô lại màu da trên ảnh gốc (image-to-image): tạm được, nhưng vài ảnh vẽ thành cảnh khác, và có ảnh vẫn còn da tái.
- **Kỹ xảo:**
  - v4.1 thêm noise cầm máy, nghiêng 2.5D, bụi, grain. User: "không thấy kỹ xảo mới".
  - v4.3 thêm parallax depth (Depth Anything), whip-pan, glitch, nhấp nháy. User: "lóa hết cả mắt như ảo giác… nhức mắt".
  - v4.4 hạ kỹ xảo xuống gần như vô hình, lại quay về cảm giác slideshow.
  - Kết luận: kỹ xảo hậu kỳ đặt lên ảnh tĩnh không cứu được.
- Nhạc cũ chỉ hợp video 3 phút nhịp nhanh.
- TTS: vài câu lệch giọng (score 0.68). Giọng TTS tiếng Việt local nghe còn máy.
- Bản LONG 18:03 trước đó (EP01) cũng không đạt.

## Ràng buộc
- **Ngân sách token Claude**: user dùng gói Pro. Không dùng sub-agent. Công việc nặng nên giao cho tool ngoài (codex, script).
- **Không dùng LLM local** (Ollama…). Máy Mac 24 GB. Depth Anything Small chạy local đã được user cho phép riêng.
- Tài khoản Google (Flow/Veo, Gemini), Muse.ai, ChatGPT do user đăng nhập. Agent lái browser được, nhưng không nhập mật khẩu và không vượt CAPTCHA. Chưa rõ user có gói Google AI nào (Pro hay Ultra).
- Mọi bước đăng công khai đều cần user duyệt.
- Có sẵn: Remotion, ffmpeg, VieNeu TTS, ACE-Step (nhạc local), Flow Music, codex CLI, agy (Gemini CLI), claude-b.
- Chính sách YouTube 7/2026 về "inauthentic content": channel kiểu "narrated stories with superficial differences" hoặc slideshow lặp lại có thể bị loại khỏi YPP. 98 tập kể chuyện bằng slideshow ảnh AI là rủi ro trực tiếp.

## Research thị trường (tóm tắt, phần lớn nguồn là blog vendor, cần phản biện)
- Pipeline phổ biến năm 2026: kịch bản → bảng nhân vật (character sheet nhiều góc) → ảnh keyframe theo từng cảnh → **image-to-video** 4–10 s mỗi cảnh (Kling 2.5/3.0, Hailuo, Runway Gen-4, Veo 3.1, Seedance) → dựng.
  - Một video 10 phút cần khoảng 20–30 cảnh.
  - Nhiều nguồn nhấn mạnh "ảnh nguồn yếu thì motion không cứu được".
- Giữ nhân vật nhất quán:
  - ít nhân vật (2–4);
  - character sheet gồm chân dung, góc nghiêng, toàn thân; dùng làm reference cho mọi cảnh;
  - mô tả nhân vật cố định, lặp nguyên văn trong mọi prompt;
  - cứ khoảng 10 video lại đối chiếu với bản gốc.
  - Google gợi ý tạo "ingredients" bằng Nano Banana Pro (Gemini 3 Pro Image), rồi đưa tối đa 3 ảnh reference vào Veo 3.1 Ingredients-to-Video. Có nguồn nói tính năng này chỉ có ở gói Ultra.
  - Kling có Elements và Motion Control.
- Giá Flow (theo help Google và blog): clip 8 s 720p tốn
  - Veo 3.1 Lite: 10 credit;
  - Fast: 20 credit (Ultra 10);
  - Quality: 100 credit.
  - Gói Pro có 1.000 credit/tháng, Ultra 10.000. Free có 50 credit/ngày.
- Retention: một số nguồn cho rằng kể chuyện và âm thanh quan trọng hơn hoạt hình mượt. Hình miễn ổn định, dễ đọc, phong cách nhất quán là retention vẫn tốt.
  - "Limited animation" (hoạt hình giới hạn) là hướng hợp lý cho kênh kể chuyện.
  - Không tìm được số liệu thật về lip-sync hay nhân vật AI biết nói.
- Thực tế kinh tế: các con số "40K/tháng" toàn từ blog bán khoá học. Có một case nhỏ: 2.162 sub, 12 video, thu 895 USD trong 2 năm.
- Nguồn:
  - blog.google/innovation-and-ai/technology/ai/veo-3-1-ingredients-to-video/
  - support.google.com/flow/answer/16526234
  - techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/
  - tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/
  - longstories.ai/blog/retention-benchmarks-animated-youtube-videos
  - github.com/sasharun/awesome-faceless
  - makeaivideo.ai/blog/kling-vs-hailuo-comparison

## Yêu cầu đầu ra (mỗi bên)
1. **Chẩn đoán gốc rễ**: vì sao quy trình hiện tại cho ra sản phẩm kém. Xếp theo mức độ ảnh hưởng (kịch bản/nhịp, hình, chuyển động, giọng, nhạc, âm thanh).
2. **Quy trình mới**: đi từng bước từ ý tưởng đến file final. Mỗi bước ghi rõ tool, ai làm (agent, user, tool ngoài), đầu vào/đầu ra, và cách khóa nhân vật nhất quán. Phải nói rõ:
   - Ảnh tĩnh + Ken Burns còn đóng vai trò gì, hay bỏ hẳn.
   - Image-to-video dùng tool nào, cho những cảnh nào (không cần mọi cảnh), tỷ lệ bao nhiêu.
   - Giọng: giữ VieNeu, chuyển sang ElevenLabs/Gemini TTS, hay dùng giọng người thật cho Ma Nó.
   - Nhạc, SFX, foley.
   - Remotion còn làm gì.
3. **Định dạng có nên đổi không**: LONG 8–10 phút kiểu "phim hoạt hình" hay kiểu "Ma Nó ngồi kể + minh họa" (podcast hoạt hình). Short cắt từ long hay làm riêng.
4. **Chi phí và thời gian** cho một tập 9 phút: credit, USD/tháng, số giờ user phải bỏ ra, token Claude.
5. **Pilot**: làm thử 60–90 giây của P01 theo quy trình mới. Tiêu chí đạt hay không đạt phải đo được hoặc xem được, và có so sánh A/B với v4.4.
6. **Rủi ro**: chính sách YouTube về inauthentic content, chi phí, nhân vật bị drift, phụ thuộc tài khoản.
7. Không xã giao. Chỗ nào brief sai hoặc research có vẻ là marketing thì nói thẳng.
