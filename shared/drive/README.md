# oh-my-channels: quy trình làm việc cho mọi máy và mọi agent

> **Ba nơi, ba vai:**
> - **GitHub** `fire10dev/oh-my-channels`: code, kịch bản, metadata. Nguồn sự thật cho mọi thứ dạng text.
> - **Google Drive** `oh-my-channels-assets/`: `assets/` (nguyên liệu: ảnh, nhạc, giọng đọc, footage) và `megabrain/` (ghi chú nội bộ: quyết định, nghiên cứu, bàn giao). Cùng đường dẫn với repo.
> - **YT Hub** (SQLite trên máy owner): trạng thái mọi video. Máy khác chỉ có bản chụp để đọc.
>
> Output đã render (`out/`, `render/`, `final/`) không lưu ở đâu cả: cần thì render lại từ code + assets.
> File này cũng nằm trên Drive dưới tên `handoff.md`.

## 1. Bắt đầu (máy mới / agent cloud)

```bash
git clone https://github.com/fire10dev/oh-my-channels.git && cd oh-my-channels
# rclone: macOS `brew install rclone`, Linux https://rclone.org/install/
rclone config                       # remote tên omc-drive, type drive, tài khoản Google owner cấp
shared/drive/drive.sh pull          # dry-run: xem sẽ tải gì
shared/drive/drive.sh pull --go     # tải assets/ (~13 GB) + megabrain/
```

Chỉ cần một video thì tải đúng thư mục đó, giữ nguyên đường dẫn:

```bash
rclone copy omc-drive:oh-my-channels-assets/assets/research/drafts/<video> assets/research/drafts/<video> --update
rclone copy omc-drive:oh-my-channels-assets/megabrain megabrain
```

Agent không chạy được rclone (chỉ có kết nối Google Drive): đọc thẳng thư mục `oh-my-channels-assets/` trên Drive, đường dẫn giống hệt repo.

Sau đó cài dependency của phần mình làm (`npm install`, `uv sync` hoặc `pip install -r …`).

## 2. Đọc trước khi làm

1. `AGENTS.md` ở gốc repo, rồi `channels/<kênh>/AGENTS.md`.
2. `megabrain/ai-video/_index.md`: mục lục ghi chú, tìm note của video/kênh mình làm.
3. Trạng thái video: `ythub status` trên máy owner; máy khác đọc `_ythub/ythub-status.json` trên Drive (nếu có).

## 3. Trong lúc làm

| Loại thay đổi | Để ở đâu |
|---|---|
| Code, kịch bản, metadata, symlink | Git, nhánh riêng `<kênh-ngắn>/<việc>` |
| Ảnh, nhạc, giọng đọc, footage mới | `assets/` (dự án mới: `python3 shared/assets/assets.py adopt`) |
| Quyết định, nghiên cứu, ghi chú bàn giao | `megabrain/ai-video/<file>.md` |
| File render (mp4…) | Ở local, không đẩy đi đâu |

## 4. Làm xong: đẩy lại

1. Code: commit lên nhánh riêng và push **chỉ khi owner yêu cầu**.
2. Assets + ghi chú: `shared/drive/drive.sh push` (dry-run), rồi `shared/drive/drive.sh push --go`.
3. Báo owner: tên nhánh, file mới trong `assets/` và `megabrain/`, việc YT Hub cần ghi (`ythub set/log/task`).

## 5. Quy tắc đồng bộ

- `push`/`pull`/`status` chỉ đụng `assets/` và `megabrain/` (đổi bằng biến `DRIVE_DIRS`).
- Dùng `rclone copy --update`: file mới hơn thắng, **không xoá** file ở phía bên kia. Muốn xoá trên Drive thì owner tự xoá.
- Không đồng bộ: `node_modules/`, `.venv/`, cache, `.env*` (trừ `.env.example`), khoá/cookie. Danh sách: `shared/drive/filter.txt`.
- Thư mục media trong code (`img/`, `public/…`) là symlink có trong git, trỏ vào `assets/`: pull xong là chạy được. Media còn nằm thẳng trong `channels/` (chưa adopt) thì không có trên Drive.
- Hai máy cùng sửa một file: bản mới hơn ghi đè. **Mỗi video chỉ một agent làm một lúc.**

## 6. Luật bắt buộc

- Thiếu media: dừng và báo owner. Không sinh lại giọng đọc hay nhạc thay cho file đã có.
- Nhạc chỉ dùng Flow Music (tự làm) hoặc YouTube Audio Library.
- Upload, hẹn giờ, publish video luôn do owner làm.
- `assets/shared/` và `shared/library/` có file license cấm phân phối lại: không chia sẻ thư mục Drive ra ngoài.
- `megabrain/` không bao giờ vào git (repo public).
