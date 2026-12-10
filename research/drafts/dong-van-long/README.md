# dong-van-long: Long 16:9 "Vì sao trên núi đá Đồng Văn có hóa thạch đáy biển?"

Bản Long (~4:38) của Short `82JUdIjf6M0`. CHƯA đăng. Fact + nguồn + nhịp: `plan.md`. Metadata: `metadata/long.md`.

## Dựng lại
```bash
cd /Users/luan/Projects/FIRE10.DEV/REPO/oh-my-channels/research/drafts/dong-van-long/remotion
# 1. Giọng (sửa lời trong script.json; thêm số cảnh để chỉ đọc lại cảnh đó)
/Users/luan/Projects/FIRE10.DEV/REPO/oh-my-channels/shared/tts-vi/.venv/bin/python narrate.py . [số cảnh…]
python3 speed.py                      # 1,1x → public/audio + src/narration.json
# 2. Render + master -14 LUFS
npx tsc --noEmit
npx remotion render src/index.ts Long out/dong-van-long-raw.mp4 --concurrency=6
ffmpeg -y -i out/dong-van-long-raw.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -ar 48000 out/dong-van-long-v1.mp4
# 3. Kiểm layout: 3 khung mỗi cảnh
python3 ../tools/frames16x9.py . out/dong-van-long-v1.mp4 out/sheet-v1
# 4. Thumbnail + metadata + SRT
npx remotion still src/index.ts ThumbA ../metadata/thumb-a.jpg --image-format=jpeg --jpeg-quality=92
npx remotion still src/index.ts ThumbB ../metadata/thumb-b.jpg --image-format=jpeg --jpeg-quality=92
python3 ../tools/make_meta.py
```

## Ghi chú
- `remotion/node_modules` là symlink sang `dong-van-fossil/remotion/node_modules`; `remotion/public/img` là symlink sang `img/`.
- Thời lượng cảnh = độ dài audio + `extra` trong `script.json`. Đổi lời đọc thì mốc chương trong mô tả tự tính lại khi chạy `make_meta.py`.
- Nhạc `music/bed.mp3` dài 276,46 s (hằng `BED` trong `src/engine.tsx`). Video dài hơn thì nhạc vào trễ, ngắn hơn thì cắt đầu nhạc, để nốt kết rơi đúng khung cuối. Nếu video vượt ~290 s nên ghép thêm một vòng lặp (cách ghép mô tả ở `plan.md` mục 3: đoạn 20,6–57,9 s của bài gốc, nối chéo 1,165 s).
- Ảnh thêm: `python3 ../tools/commons.py get dong-van-long key="File:…"` (tự ghi `CREDITS.tsv`).

## Đăng (chưa đăng được: 2026-12-08 11:33 kênh báo `uploadLimitExceeded`)
Chạy từ `/Users/luan/Projects/FIRE10.DEV/REPO/oh-my-channels`, ngoài sandbox:
```bash
D=research/drafts/dong-van-long
node shared/youtube/yt.mjs upload mindtoburn --file $D/remotion/out/dong-van-long-v1.mp4 --meta $D/metadata/meta.json --private --confirm
node shared/youtube/yt.mjs captions mindtoburn --video <ID> --file $D/metadata/subtitles.vi.srt --lang vi --confirm
node shared/youtube/yt.mjs captions mindtoburn --video <ID> --file $D/metadata/subtitles.en.srt --lang en --confirm
node shared/youtube/yt.mjs localize mindtoburn --video <ID> --lang en --meta $D/metadata/en.json --confirm
```
Thumbnail (`metadata/thumb-a.jpg` hoặc `thumb-b.jpg`): `yt.mjs` chưa có lệnh đặt thumbnail, đặt tay trong YouTube Studio.
