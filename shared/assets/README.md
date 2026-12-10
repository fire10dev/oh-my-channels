# Media ngoài git: thư mục ASSETS

Git chỉ giữ code, kịch bản và metadata. Media (nhạc, ảnh, giọng đọc wav, kit footage) nằm trong thư mục **ASSETS** riêng, có cùng cấu trúc đường dẫn với repo:

```
oh-my-channels-assets/
  research/drafts/<project>/img/…                 ảnh (nguồn: CREDITS.tsv)
  research/drafts/<project>/remotion/public/audio/ giọng VieNeu đã dựng (không sinh lại y hệt được)
  research/drafts/<project>/remotion/public/music/ nhạc của video
  shared/library/music/flow-music-mindtoburn/      nhạc Flow Music gốc (tự làm, không tải lại được)
```

- Bản gốc: `/Users/luan/Projects/FIRE10.DEV/oh-my-channels-assets` trên máy owner.
- Bản chung: thư mục `oh-my-channels-assets` trên Google Drive, owner upload tay. Agent **không** tự ghi lên Drive.

## Máy mới (agent checkout về)
1. Mount Google Drive, rồi trỏ biến môi trường vào thư mục assets:
```bash
export OMC_ASSETS="$HOME/Library/CloudStorage/GoogleDrive-<account>/My Drive/oh-my-channels-assets"
```
2. Tạo symlink từ repo sang ASSETS. Script không xoá gì, chạy lại nhiều lần vẫn an toàn:
```bash
python3 shared/assets/assets.py link
```
3. Cài môi trường:
   - Node 22 (chạy `npm ci` trong từng thư mục `remotion/`)
   - ffmpeg
   - Venv giọng đọc: xem `shared/tts-vi/requirements.txt`
   - Font BeVietnamPro tải qua mạng lúc render.

`link` tạo symlink ở cấp **thư mục** cao nhất mà repo chưa có (`img/`, `public/audio/`, `public/music/`…). Lý do: Remotion trả về 404 với file trong `public/` nếu bản thân file đó là symlink, nhưng vẫn đi theo symlink thư mục.

## Máy owner, sau khi dựng thêm media
```bash
python3 shared/assets/assets.py pack --assets /Users/luan/Projects/FIRE10.DEV/oh-my-channels-assets
```
- `pack` copy file media bị gitignore sang ASSETS (APFS clone, không tốn thêm dung lượng).
- Không đưa vào ASSETS:
  - `node_modules`, `out/` (bản render, video đã có trên YouTube)
  - Nhạc Scott Buckley (cấm dùng, dính Content ID)
  - `shared/library` sfx/map/artifact (tải lại bằng fetch script)
- Chạy xong thì owner upload phần thay đổi lên Drive.

## Đã kiểm
- 2026-12-10: clone sạch, chạy `link`, render được Short `ganh-da-dia` và Long `son-tinh-long` mà không cần file nào khác.
