# MINDTOBURN — Production & Local TTS Plan

**Ngày cập nhật:** 30/11/2026  
**Dự án hiện tại:** *THE FALL OF A GIANT — Nokia*  
**Script baseline:** V3.1 Scratch VO Cut  
**Trạng thái:** Editorial approved — chờ kiểm thử voiceover thực tế

---

## 1. Mục tiêu

Xây dựng một workflow có thể tái sử dụng cho các video MINDTOBURN, trong đó:

- Kịch bản tiếng Anh được kiểm tra bằng AI và giải thích lỗi bằng tiếng Việt.
- Voiceover được tạo bằng Local TTS, ưu tiên kiểm soát dữ liệu và chi phí dài hạn.
- Có thể tạo lại từng chapter hoặc từng đoạn mà không phải render lại toàn bộ video.
- Audio được đối chiếu với script để phát hiện đọc thiếu, đọc sai hoặc tự ý biến đổi nội dung.
- Người sản xuất không cần tự đánh giá tiếng Anh như người bản xứ; hệ thống cung cấp báo cáo tiếng Việt, timestamp và đoạn cần xem lại.
- Không coi kết quả AI QA là bảo đảm tuyệt đối. Các lỗi phát âm, ngữ điệu và diễn đạt quan trọng vẫn cần được nghe kiểm tra; khi cần, nhờ người giỏi tiếng Anh/native reviewer kiểm tra các đoạn được gắn cờ.

## 2. Trạng thái dự án Nokia

| Hạng mục | Trạng thái |
|---|---|
| Central question và thesis | Đã khóa |
| Cấu trúc 9 chương | Đã khóa |
| Causal argument | Đã khóa |
| Script V3.1 | Editorial approved |
| Tổng số từ VO | Khoảng 1.140 từ theo lần đếm của Agent 2 |
| Runtime mục tiêu | 8:45–9:00, chưa được xác nhận bằng audio |
| Scratch VO | Chưa tạo |
| Pronunciation QA | Chưa thực hiện |
| Final VO | Chưa tạo |
| Subtitle EN / VI | Chưa tạo |
| Asset rights audit | Chưa hoàn tất |
| Picture lock | Chưa đạt |

**Lưu ý runtime:** 1.140 từ tương đương khoảng 8:46 ở 130 từ/phút hoặc 8:09 ở 140 từ/phút, nhưng đây chỉ là phép tính lý thuyết. Pause, title card, khoảng lặng và cách TTS xử lý câu có thể làm tổng thời lượng dài hơn. Chỉ audio render thực tế mới quyết định runtime.

## 3. Local TTS — hướng lựa chọn

Không chốt model chỉ dựa trên bảng thông số hoặc demo ngắn. Trước tiên benchmark trên chính máy sẽ dùng để sản xuất và bằng cùng một bộ đoạn script.

### 3.1 Ứng viên benchmark

| Ứng viên | Vai trò trong thử nghiệm | Ghi chú |
|---|---|---|
| **ZONOS3-Mini** | Ứng viên ưu tiên thử đầu tiên | Repository công bố runtime local qua CUDA, Apple Silicon/MLX, CPU/CUDA/Metal/Vulkan qua ggml và WebGPU trên trình duyệt. Có voice conditioning/cloning và các điều khiển giọng. Cần kiểm tra chất lượng tiếng Anh, độ ổn định và yêu cầu máy thực tế. |
| **Qwen3-TTS** | Đối chứng chất lượng | Dự án open-source, hỗ trợ voice design, voice cloning và speech generation. Cần benchmark cùng đoạn văn, cùng giọng tham chiếu và cùng tiêu chí. |
| **Kokoro 82M** | Baseline nhẹ | Dùng làm mốc so sánh tốc độ và mức tiêu thụ tài nguyên; không mặc định sẽ đạt biểu cảm documentary như model lớn. |
| **VoxCPM2** | Ứng viên bổ sung nếu xác minh được bản phát hành và môi trường cài đặt phù hợp | Không chọn làm nền tảng trước khi kiểm tra repository/model card, giấy phép, yêu cầu phần cứng và khả năng chạy ổn định tại thời điểm cài. |

Nguồn chính thức để kiểm tra trước khi cài:
- ZONOS3-Mini: https://github.com/Zyphra/ZONOS3-Mini
- Qwen3-TTS: https://github.com/QwenLM/Qwen3-TTS
- Kokoro: https://huggingface.co/hexgrad/Kokoro-82M

**Nguyên tắc:** kiểm tra README, model card, license, ngày cập nhật, yêu cầu phần cứng và điều kiện sử dụng thương mại ngay trước khi cài. Không mặc định thông tin từ một bài tổng hợp hoặc câu trả lời cũ vẫn còn đúng.

### 3.2 Thông tin cần có trước khi chọn model

Ghi lại cấu hình máy:

- Hệ điều hành và phiên bản.
- CPU.
- GPU và VRAM.
- RAM.
- Dung lượng SSD còn trống.
- Nếu dùng Apple Silicon: chip và unified memory.

Không cài đồng thời nhiều môi trường nặng trước khi xác định model phù hợp. Bắt đầu bằng một model, benchmark, sau đó mới mở rộng.

## 4. Benchmark giọng đọc

Dùng cùng một bộ đoạn trong script Nokia cho mọi model:

1. **Prologue:** kiểm tra hook, độ tự nhiên và khả năng tạo tò mò.
2. **Chapter 5:** kiểm tra câu dài, thuật ngữ, tên riêng và nhịp giải thích.
3. **Epilogue:** kiểm tra tiết chế cảm xúc, khoảng nghỉ và dư âm.

Nếu model hỗ trợ voice design, thử một mô tả giọng thống nhất:

> Mature, clear English documentary narrator. Calm, confident and restrained. Warm but authoritative. Natural conversational phrasing, deliberate pacing, subtle emotional variation. No exaggerated trailer voice, no theatrical overacting, no artificial whispering.

Không yêu cầu model “cinematic” một cách chung chung rồi mặc định kết quả sẽ phù hợp. Đánh giá bằng audio thực tế.

### 4.1 Scorecard

Chấm mỗi tiêu chí từ 1–5; lưu file audio gốc để có thể so sánh lại.

| Tiêu chí | Trọng số |
|---|---:|
| Tự nhiên, giống người thật | 25% |
| Chất giọng phù hợp documentary MINDTOBURN | 25% |
| Ngữ điệu và biểu cảm có kiểm soát | 20% |
| Phát âm tiếng Anh và tên riêng | 15% |
| Nhất quán giữa các chapter | 10% |
| Tốc độ tạo audio / tài nguyên | 5% |

Không chọn model chỉ vì một câu demo nghe hay. Cần kiểm tra một đoạn dài, nhiều câu, dấu câu và các tên riêng.

## 5. Quy trình sản xuất Voiceover

### Giai đoạn A — Script QA

**Input:** `MINDTOBURN_Nokia_V3_Final_Script.md`

Dùng hai lượt kiểm tra độc lập:

**AI Reviewer 1 — English Editor**
- Ngữ pháp và cách dùng từ.
- Cách diễn đạt có tự nhiên khi nói thành lời không.
- Câu nào quá dài, khó nghe hoặc mơ hồ.
- Từ/cụm từ có thể gây hiểu nhầm với người xem phổ thông.
- Đề xuất sửa theo từng câu, giải thích bằng tiếng Việt.

**AI Reviewer 2 — Documentary / Fact Reviewer**
- Kiểm tra câu chữ có làm mạnh hơn bằng chứng lịch sử không.
- Kiểm tra causal guardrails: không đổ toàn bộ thất bại cho Elop, announcement hoặc một sản phẩm.
- Không tự thay đổi thesis hoặc viết lại script khi chưa được duyệt.
- Gắn nhãn riêng cho vấn đề factual và vấn đề stylistic.

**Output:** danh sách lỗi theo mức độ `Critical / Major / Minor`, có chapter, câu gốc, lý do và phương án đề xuất. Chỉ sửa script sau khi duyệt.

### Giai đoạn B — Tạo Scratch VO

1. Chọn model và giọng sau benchmark.
2. Tách script theo chapter và đoạn ngắn hợp lý.
3. Tạo audio từng chapter; giữ lại text input và thông số generation.
4. Dùng cùng một voice profile, pronunciation rules và cấu hình xuyên suốt.
5. Ghép audio theo thứ tự để nghe toàn bộ.
6. Ghi thời lượng thực tế từng chapter và tổng runtime.

**Không tạo cả phim hoặc dựng hình trước khi scratch VO được duyệt.**

### Giai đoạn C — Audio QA

Dùng nhiều phép kiểm tra khác nhau; không trông chờ một AI duy nhất làm tất cả.

**1. Script-to-audio transcription**
- Chạy speech-to-text trên audio.
- So sánh transcript nhận dạng với script gốc.
- Tìm từ bị bỏ, lặp, thay thế, tên riêng bị nhận dạng sai và câu bị cắt.
- Lưu timestamp cho các vùng nghi vấn.

Có thể dùng Whisper/faster-whisper hoặc speech-recognition model tương thích với máy. Transcript là công cụ phát hiện sai lệch, không phải bằng chứng chắc chắn rằng TTS đã phát âm đúng: ASR cũng có thể nhận dạng sai.

**2. Pronunciation review**
Ưu tiên kiểm tra:
- Nokia
- Symbian
- MeeGo
- Lumia
- Stephen Elop / Elop
- Microsoft
- Ecosystem
- Các năm, số liệu và tên sản phẩm

Tạo pronunciation dictionary/phoneme override nếu model hỗ trợ. Không sửa bằng cách viết sai chính tả trong script chính; lưu quy tắc phát âm riêng.

**3. Prosody / pacing review**
Đánh dấu:
- Câu dài bị đọc liền không có nhịp.
- Ngắt nghỉ sai ở dấu phẩy hoặc giữa cụm ý.
- Nhấn sai từ khóa.
- Ngữ điệu quá phẳng hoặc quá kịch.
- Chapter chuyển giọng hoặc âm lượng không nhất quán.

AI audio reviewer nên trả về bảng: `timestamp | câu/đoạn | loại vấn đề | mức độ | giải thích tiếng Việt | cách sửa`.

**4. Human spot-check**
Người sản xuất nghe cùng English subtitle và bản dịch tiếng Việt. Nếu không chắc phát âm hoặc sắc thái, gửi đúng đoạn được gắn cờ cho người có năng lực tiếng Anh kiểm tra. Không cần thuê reviewer nghe toàn bộ nếu chỉ có vài điểm nghi vấn.

### Giai đoạn D — Sửa và render lại

- Sửa text hoặc pronunciation rule tại đúng đoạn.
- Render lại chapter/segment liên quan.
- Kiểm tra đoạn nối trước và sau để tránh khác biệt về giọng, âm lượng hoặc ambience.
- Không render lại toàn bộ nếu chỉ một câu bị lỗi, trừ khi model không giữ được voice consistency.

### Giai đoạn E — Final VO

Chỉ chốt khi:
- Không còn lỗi nội dung nghiêm trọng.
- Không còn lỗi đọc thiếu hoặc đọc sai.
- Tên riêng và số liệu được kiểm tra.
- Nhịp đọc phù hợp phong cách kênh.
- Tổng thời lượng phù hợp với cấu trúc dựng.
- Các chapter có voice consistency.

Lưu master WAV chất lượng cao; tạo MP3/AAC chỉ cho preview hoặc bản phân phối cần thiết.

## 6. Subtitle và hỗ trợ người sản xuất không giỏi tiếng Anh

Tạo hai track riêng:

- **English subtitles:** bám sát lời thoại thực tế, đã sửa lỗi ASR.
- **Vietnamese subtitles:** dịch theo nghĩa, giữ đúng lập luận và sắc thái; không dịch máy móc từng chữ.

Cách kiểm tra:
1. Phát audio.
2. Hiển thị English subtitle.
3. Hiển thị Vietnamese subtitle để nắm nội dung.
4. Đối chiếu đoạn có timestamp cảnh báo.
5. Nếu giọng đọc có vẻ không khớp câu hoặc nhịp bất thường, đánh dấu để AI/reviewer kiểm tra.

Không nên chỉ dùng phụ đề song ngữ để kết luận phát âm đúng. Phụ đề giúp hiểu nội dung; pronunciation QA vẫn phải kiểm tra âm thanh.

## 7. Công cụ và vai trò

| Công cụ | Vai trò | Ghi chú |
|---|---|---|
| Local TTS model (chọn sau benchmark) | Sinh voiceover | Ưu tiên chạy local; model cụ thể phụ thuộc cấu hình máy và chất lượng nghe thử. |
| Python | Điều phối pipeline | Đọc Markdown, tách chapter, gọi TTS, đặt tên file và lưu metadata. |
| FFmpeg | Ghép, chuyển đổi và đo audio | Công cụ nền tảng cho xử lý âm thanh. |
| Whisper / faster-whisper hoặc ASR tương thích | Tạo transcript và timestamp | Dùng để so sánh script với audio, không thay thế kiểm tra phát âm. |
| ChatGPT / Claude | English QA, giải thích tiếng Việt, phân tích đoạn nghi vấn | Dùng hai lượt độc lập; không tự động chấp nhận mọi đề xuất sửa. |
| Subtitle Edit hoặc công cụ subtitle trong editor | Sửa và xuất SRT/VTT | Kiểm tra đồng bộ với audio cuối. |
| CapCut / Premiere | Dựng hình và âm thanh | Chỉ đưa vào sau khi VO đã được duyệt. |

## 8. Cấu trúc thư mục đề xuất

```text
MINDTOBURN/
└── projects/
    └── nokia_fall_of_a_giant/
        ├── 01_script/
        │   ├── script_v3_final.md
        │   ├── script_qa_report.md
        │   └── pronunciation_guide.md
        ├── 02_tts_tests/
        │   ├── zonos3/
        │   ├── qwen3_tts/
        │   └── kokoro/
        ├── 03_scratch_vo/
        │   ├── chapter_00_prologue.wav
        │   ├── chapter_01.wav
        │   ├── ...
        │   └── scratch_vo_full.wav
        ├── 04_audio_qa/
        │   ├── asr_transcript.srt
        │   ├── script_audio_diff.md
        │   └── audio_qa_report_vi.md
        ├── 05_final_vo/
        │   ├── final_vo_master.wav
        │   ├── final_vo.mp3
        │   ├── subtitles_en.srt
        │   └── subtitles_vi.srt
        ├── 06_storyboard/
        ├── 07_assets/
        │   ├── archive/
        │   ├── licensed/
        │   ├── original/
        │   └── ai_illustrations/
        └── 08_edit/
```

## 9. Các cổng kiểm soát trước khi dựng

| Gate | Điều kiện đạt |
|---|---|
| Gate 1 — Script | English QA và factual review hoàn tất; nội dung được duyệt |
| Gate 2 — TTS benchmark | Chọn được model/voice bằng audio test, không chỉ bằng thông số |
| Gate 3 — Scratch VO | Nghe toàn bộ, đo runtime, xác nhận pacing và chapter transitions |
| Gate 4 — Audio QA | Đối chiếu transcript, pronunciation, số liệu và các đoạn được gắn cờ |
| Gate 5 — Final VO | Master audio được duyệt và lưu |
| Gate 6 — Subtitles | English subtitle khớp audio; Vietnamese subtitle khớp nghĩa |
| Gate 7 — Assets & rights | Có nguồn và quyền sử dụng phù hợp cho từng asset |
| Gate 8 — Picture lock | Hình, lời thoại, subtitle, sound design và rights được kiểm tra cuối |

## 10. Việc cần làm ngay — thứ tự thực hiện

### Bước 1 — Thu thập cấu hình máy
Cần xác định:
- Windows/macOS/Linux.
- CPU.
- GPU và VRAM.
- RAM.
- SSD trống.
- Nếu là Mac: chip và unified memory.

### Bước 2 — Chọn hai model đầu tiên để benchmark
- Bắt đầu với ZONOS3-Mini và Qwen3-TTS nếu cấu hình tương thích.
- Dùng Kokoro làm baseline nhẹ nếu cần.
- Chưa xây giao diện riêng, chưa cài nhiều model cùng lúc.

### Bước 3 — Tạo voice test
Dùng Prologue, một đoạn Chapter 5 và Epilogue. So sánh chất giọng, phát âm, pacing, cảm xúc và tính nhất quán.

### Bước 4 — Tạo scratch VO toàn bộ
Chỉ sau khi chọn được voice. Render từng chapter và đo runtime thực tế.

### Bước 5 — Audio QA và sửa
Tạo transcript, so sánh với script, kiểm tra pronunciation và các timestamp bị gắn cờ. Xuất báo cáo bằng tiếng Việt.

### Bước 6 — Final VO và subtitle
Chốt master audio, English subtitle và Vietnamese subtitle.

### Bước 7 — Storyboard và production
Dựa trên timing audio cuối để xác định shot duration, visual holds, transitions và sound design. Hoàn tất asset rights audit trước picture lock.

---

## 11. Nguyên tắc không được phá vỡ

1. Không để TTS tự ý viết lại hoặc thêm bớt nội dung.
2. Không đánh đồng transcript đúng với phát âm đúng.
3. Không chọn model chỉ dựa vào thông số, benchmark công bố hoặc một câu demo.
4. Không hy sinh nhịp kể để ép runtime vào đúng 9 phút.
5. Không để AI tự thay đổi central thesis hoặc causal guardrails của phim Nokia.
6. Không dùng AI-generated visuals như bằng chứng lịch sử.
7. Giữ lại script, model/version, voice settings, seed (nếu có), audio và QA report để có thể tái tạo kết quả.
8. Kiểm tra giấy phép model và quyền sử dụng thương mại trước khi đưa vào sản phẩm kiếm tiền.

**Next action:** xác nhận cấu hình máy, sau đó benchmark ZONOS3-Mini và Qwen3-TTS bằng ba đoạn script Nokia. Chưa cần xây Local TTS Studio/UI cho đến khi có model thắng benchmark.
