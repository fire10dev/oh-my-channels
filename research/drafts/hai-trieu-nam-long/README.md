# hai-trieu-nam-long: Long 16:9 "Hai triệu năm là bao lâu?" (MINDTOBURN)

Long ~6:33, 55 cảnh lời / 11 chương, dựng từ footage kit `kit/` (README S01–S17). CHƯA đăng. Fact + nguồn + nhịp: `plan.md`. Metadata: `metadata/long.md`.

## Dựng lại
```bash
cd /Users/luan/Projects/FIRE10.DEV/REPO/oh-my-channels/research/drafts/hai-trieu-nam-long/remotion
# 1. Giọng (sửa lời trong script.json; thêm số cảnh để chỉ đọc lại cảnh đó)
/Users/luan/Projects/FIRE10.DEV/REPO/oh-my-channels/shared/tts-vi/.venv/bin/python narrate.py . [số cảnh…]
python3 speed.py                      # 1,1x → public/audio + src/narration.json
# 2. Render + master -14 LUFS
npx tsc --noEmit
npx remotion render src/index.ts Long out/hai-trieu-nam-raw.mp4 --concurrency=6
ffmpeg -y -i out/hai-trieu-nam-raw.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -ar 48000 out/hai-trieu-nam-v1.mp4
# 3. Kiểm layout: 3 khung mỗi cảnh
python3 ../tools/frames16x9.py . out/hai-trieu-nam-v1.mp4 out/sheet-v1
# 4. Thumbnail + metadata + SRT
npx remotion still src/index.ts ThumbA ../metadata/thumb-a.jpg --image-format=jpeg --jpeg-quality=92
npx remotion still src/index.ts ThumbB ../metadata/thumb-b.jpg --image-format=jpeg --jpeg-quality=92
python3 ../tools/make_meta.py
```

## Ghi chú
- `remotion/node_modules` là symlink sang `dong-van-fossil/remotion/node_modules`; `remotion/public/img` là symlink sang `img/`.
- Thời lượng cảnh = độ dài audio + `extra` trong `script.json`. Đổi lời đọc thì mốc chương trong mô tả tự tính lại khi chạy `make_meta.py`.
- Nhạc `remotion/public/music/bed.mp3` dài 396,67 s (hằng `BED` trong `src/engine.tsx`), ghép bằng `python3 tools/make_bed.py 10` từ `music/did-you-know-flow.mp3` (đoạn 20,6–57,9 s lặp 10 lần, nối chéo 1,165 s). Video dài hơn ~400 s thì tăng số vòng.
- Ảnh AI (`img/*.webp`) chỉ là minh họa: cảnh dùng chúng phải có `Credit text="Ảnh tạo bằng AI" note="Minh họa"`. Không dùng audio/lời bài "Hai Triệu Năm".
- Ảnh thêm: `python3 ../tools/commons.py get hai-trieu-nam-long key="File:…"` (tự ghi `CREDITS.tsv`).

## Đăng (KHÔNG tự đăng; chỉ khi owner yêu cầu)
Chạy từ `/Users/luan/Projects/FIRE10.DEV/REPO/oh-my-channels`, ngoài sandbox:
```bash
D=research/drafts/hai-trieu-nam-long
node shared/youtube/yt.mjs upload mindtoburn --file $D/remotion/out/hai-trieu-nam-v1.mp4 --meta $D/metadata/meta.json --private --confirm
node shared/youtube/yt.mjs captions mindtoburn --video <ID> --file $D/metadata/subtitles.vi.srt --lang vi --confirm
node shared/youtube/yt.mjs captions mindtoburn --video <ID> --file $D/metadata/subtitles.en.srt --lang en --confirm
node shared/youtube/yt.mjs localize mindtoburn --video <ID> --lang en --meta $D/metadata/en.json --confirm
```
Thumbnail (`metadata/thumb-a.jpg` hoặc `thumb-b.jpg`): `yt.mjs` chưa có lệnh đặt thumbnail, đặt tay trong YouTube Studio.

## Đã đăng (v2.3)
- 2026-12-09 PRIVATE: https://youtu.be/aB0dvTkjUa0 (MINDTOBURN). Phụ đề vi+en, bản dịch en đã gắn. Thumbnail (thumb-a/thumb-b) chưa gắn: yt.mjs chưa có lệnh thumbnail → đặt trong YouTube Studio (Test & Compare A/B).

- Short (cắt từ Long) 2026-12-09 PRIVATE: https://youtu.be/Z8KXNesoYWc — folder short/, video short/remotion/out/hai-trieu-nam-long/short-v2.mp4.
