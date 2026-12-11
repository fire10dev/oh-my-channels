# Media ngoài git: thư mục ASSETS

Git chỉ giữ code, kịch bản và metadata. Media (nhạc, ảnh, giọng đọc wav, kit footage) nằm thật ở **một** thư mục **ASSETS** `oh-my-channels-assets`, thư mục này được share qua Google Drive. Repo chỉ chứa con trỏ tới ASSETS:

```
repo/.assets  ->  <ASSETS>                     symlink tuyệt đối, gitignore, mỗi máy một cái
repo/research/drafts/<p>/img  ->  ../../../.assets/research/drafts/<p>/img      symlink tương đối
repo/research/drafts/<p>/remotion/public/audio  ->  …/.assets/…/public/audio
```

Mọi symlink media đều đi qua `.assets`. Khi ASSETS dời chỗ (ví dụ vào Google Drive, hay sang máy khác), chỉ cần sửa **một** symlink: `assets.py point DIR`.

Cấu trúc ASSETS giống y repo:
```
oh-my-channels-assets/
  research/drafts/<project>/img/…                 ảnh (nguồn: CREDITS.tsv)
  research/drafts/<project>/remotion/public/audio/ giọng VieNeu đã dựng (không sinh lại y hệt được)
  research/drafts/<project>/remotion/public/music/ nhạc của video
  shared/library/music/flow-music-mindtoburn/      nhạc Flow Music gốc (tự làm, không tải lại được)
```

## Máy mới (agent checkout về)
1. Mở Google Drive for desktop. Nên chọn chế độ **Mirror files**, hoặc bấm "Available offline" cho thư mục, vì Remotion đọc file rất nhiều lần.
2. Trỏ repo vào ASSETS, rồi tạo symlink. Script không xoá gì, chạy lại nhiều lần vẫn an toàn:
```bash
python3 shared/assets/assets.py point "$HOME/Library/CloudStorage/GoogleDrive-<account>/My Drive/oh-my-channels-assets"
python3 shared/assets/assets.py link
```
3. Cài môi trường:
   - Node 22: chạy `npm ci` trong từng thư mục `remotion/`
   - ffmpeg
   - Venv giọng đọc: xem `shared/tts-vi/requirements.txt`
   - Font BeVietnamPro được tải qua mạng lúc render

`link` tạo symlink ở cấp **thư mục** cao nhất mà repo chưa có (`img/`, `public/audio/`, `public/music/`…). Lý do: Remotion trả 404 với file trong `public/` nếu bản thân file là symlink, nhưng vẫn đi theo symlink thư mục. `link` cũng làm lại các symlink hỏng và symlink kiểu cũ (trỏ thẳng tới đường dẫn tuyệt đối).

## Dựng thêm media
- Khi ghi vào thư mục đã là symlink (`img/`, `public/audio/`…), file mới **nằm thẳng trong ASSETS**, không cần làm thêm gì.
- Project mới, chưa có symlink: media nằm thật trong repo. Dựng xong thì chạy hai lệnh sau. `adopt` dời các thư mục chỉ chứa media sang ASSETS rồi thay bằng symlink, bản gốc được giữ trong `../.oh-my-channels-media-backup/`. `pack` chép các file media lẻ (nằm chung thư mục với code) sang ASSETS.
```bash
python3 shared/assets/assets.py pack
python3 shared/assets/assets.py adopt
```
- Không đưa vào ASSETS:
  - `node_modules`, `out/` (bản render; video đã có trên YouTube)
  - Nhạc Scott Buckley (cấm dùng, dính Content ID)
  - `shared/library` sfx/map/artifact (tải lại được bằng fetch script)
- Agent **không** tự ghi lên Drive bằng tay. Owner quyết định ASSETS nằm ở đâu và share cho ai.

## Đã kiểm
- 2026-12-10: clone sạch, chạy `link`, render được Short `ganh-da-dia` và Long `son-tinh-long` mà không cần file nào khác.
- 2026-12-11: máy owner chuyển sang mô hình `.assets`. `adopt` dời 74 thư mục (1.525 file); không còn symlink hỏng. Render thử 12 giây `rua-hoan-kiem-long` (symlink `img/`, `audio/`) và `trang-an-tbh1` (symlink cả `public/`): có hình, có tiếng (khoảng -23 dB).
- Còn 341 file media nằm lẫn với code, ví dụ `kit/wiki-images/`, `metadata/thumb-*.jpg`. Các file này vẫn để thật trong repo và đã có bản sao trong ASSETS. Ở máy mới, `link` sẽ symlink từng file.
