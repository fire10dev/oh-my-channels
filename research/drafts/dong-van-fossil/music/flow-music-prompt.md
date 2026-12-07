# Nhạc nền Short Đồng Văn: prompt cho Google Flow Music (nháp 2026-12-07)

## Bài tham chiếu (chỉ dùng cho demo, không đăng lên YT)
"Memories Of Stone", Scott Buckley, CC BY 4.0, 5:30.
- Mô tả của tác giả: dây và kèn đồng, êm, man mác buồn; gợi "thời gian sâu" và tàn tích một nền văn minh đã mất; có đàn Hardanger fiddle tạo cảm giác hoài niệm, nuối tiếc.
- Đo bằng máy (🟡 chưa kiểm bằng tai): tempo khoảng 76 BPM (librosa báo 152, gấp đôi nhịp thật), giọng có lẽ Rê thứ (chroma nổi bật D, A, B♭, G). Âm lượng khá đều; đoạn 220–300 giây dâng mạnh nhất.
- Demo dùng đoạn từ giây 200 để chỗ nhạc dâng rơi đúng cảnh "huệ biển vẫn còn sống" (khoảng giây 43 của video).

## Lưu ý trước khi dùng nhạc AI
- Không đưa tên tác giả hay tên bài vào prompt. Chỉ mô tả thể loại, tempo, nhạc cụ, cấu trúc, để ra một bài mới, không phải bản sao.
- Dùng gói trả phí (Flow Music Starter/Plus) để có quyền thương mại. Google không nhận quyền sở hữu bài tạo ra, nhưng điều đó không bảo đảm được độc quyền Content ID.
- Bài có watermark SynthID. YouTube vẫn có thể claim nhầm. Lưu lại link và ngày tạo bài trong Flow Music để làm bằng chứng khi kháng nghị.

## v2 (owner 2026-12-07: Memories Of Stone nghe quá "drama" → cần nhạc vui, tò mò, kiểu kiến thức thú vị)
Nguyên tắc: giọng trưởng, 100–112 BPM, nhạc cụ gảy hoặc gõ nhẹ, không có cao trào epic, không kèn đồng hay trống lớn, không giai điệu buồn. Nhạc phải lùi lại phía sau giọng đọc.

### Prompt C: "tò mò vui" (nên thử trước)
```
Light, playful, curious instrumental background for a 60-second fun science explainer short. 108 BPM, C major, bright and friendly, no vocals, no drama, no epic build, no brass, no big drums.
Instrumentation: pizzicato strings, marimba, glockenspiel, plucked synth arpeggio, soft upright bass, light finger snaps and shaker.
Mood: "did you know?" curiosity, a wink of humour, wonder without seriousness.
Structure: 0-4s short playful pizzicato intro motif. 4-48s steady bouncy groove, small variations every 8 bars (add glockenspiel, swap marimba for synth pluck) so it never gets boring. 48-56s brief cheerful lift (add claps). 56-60s clean button ending on the tonic, no fade.
Mix: background music under a voiceover, keep 1-4 kHz sparse, no lead melody competing with speech, soft dynamics, consistent loudness.
```

### Prompt D: "khám phá thiên nhiên nhẹ nhàng" (ấm hơn, ít tính hài)
```
Warm, upbeat acoustic instrumental for a nature and geology explainer short, 60 seconds, 100 BPM, G major, optimistic and curious, no vocals, not dramatic, not cinematic.
Instrumentation: fingerpicked acoustic guitar, ukulele, felt piano, kalimba, light hand percussion (shaker, cajon brushes), soft bass.
Structure: 0-4s kalimba motif alone. 4-50s gentle steady groove, piano answers the kalimba motif, light variation every 8 bars. 50-60s small happy lift then a clean final chord.
Mix: sits under a male voiceover, sparse midrange, no instrument louder than the voice, no fade-out cut.
```

### Prompt E: "khoa học hiện đại" (synth, sạch, hợp hình vẽ chuyển động)
```
Clean, quirky electronic instrumental for an animated science explainer, 60 seconds, 112 BPM, F major, curious and positive, no vocals, no drama.
Instrumentation: soft synth plucks, bubbly arpeggiator, round sub bass, marimba accents, light electronic percussion (soft kick, rim clicks, hi-hat ticks), occasional playful "blip" effects.
Structure: 0-4s blip-and-pluck intro. 4-48s steady light groove, evolving arpeggio patterns. 48-56s slight lift with an extra counter-melody. 56-60s tidy ending on a single pluck chord.
Mix: background under voiceover, gentle, uncluttered midrange, steady loudness.
```

Nếu Flow Music vẫn trả về bản nghe "điện ảnh": thêm vào prompt `no orchestral swells, no strings pads, no minor key, no slow tempo`.

## (v1, bị loại vì quá drama) Prompt A: giữ không khí "thời gian sâu" (gần bài tham chiếu)
```
Instrumental cinematic underscore for a 60-second nature documentary short about ancient sea fossils found high in limestone mountains. 76 BPM, D minor, 4/4. No vocals, no drums kit.
Instrumentation: warm string orchestra (low cello ostinato as the spine, soft violas), a solo folk fiddle with sympathetic drone strings playing a slow, longing melody, distant French horns, light celesta sparkles, soft timpani roll.
Structure (timed): 0-8s mysterious opening, pizzicato low strings and celesta, sparse. 8-20s deep, slow string pad enters, feeling of deep time. 20-40s gradual build, layers added every 4 bars, fiddle melody enters. 40-48s emotional swell with horns and timpani, a moment of wonder and revelation. 48-60s resolve to D major, gentle and hopeful, end on a long sustained chord with natural reverb tail.
Mix: leave space for a male voiceover, keep the 1-4 kHz range sparse during 0-40s, wide stereo, warm hall reverb.
```

## (v1) Prompt B: tò mò, khám phá (vẫn còn swell, có thể vẫn drama)
```
Instrumental "sense of wonder" science documentary underscore, 60 seconds, 84 BPM, D major with modal minor colour, no vocals.
Instrumentation: plucked marimba and pizzicato strings ostinato, felt piano motif, warm string section, soft synth pad, light orchestral percussion (shaker, soft taiko hits), one French horn swell.
Structure (timed): 0-6s curious pizzicato + marimba question motif. 6-20s steady pulse, felt piano melody, discovery mood. 20-40s layers build, light percussion enters, sense of journey through millions of years. 40-48s big but gentle swell, strings and horn, awe. 48-60s pulse drops out, piano motif returns, warm ending chord with reverb tail.
Mix: sits under a voiceover, sparse midrange, no lead instrument louder than the voice, clean ending (no fade cut).
```

## Cách đưa bài mới vào video
- Tải bài WAV từ Flow Music về `remotion/public/music/`, đổi `src` và `MUSIC_FROM_SEC = 0` trong `src/DongVanShort.tsx`.
- Ducking hiện tại: 0,14 khi có giọng, 0,30 khi nghỉ, fade in 1 giây, fade out 1,5 giây. Sau đó chuẩn hóa toàn bài về -14 LUFS.
