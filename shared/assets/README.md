# Media: thư mục `assets/` trong repo

```
oh-my-channels/
  assets/        ← mọi media thật (ảnh, nhạc, giọng đọc wav, kit footage); gitignore, KHÔNG lên GitHub
  channels/ research/ shared/ …   code, kịch bản, metadata (git)
```

- `assets/` có cùng cấu trúc đường dẫn với repo, ví dụ `assets/research/drafts/<project>/img/`.
- Thư mục media trong code là **symlink tương đối** trỏ vào `assets/`, ví dụ `research/drafts/<p>/img -> ../../../assets/research/drafts/<p>/img`. Các symlink này có trong git.
- **Bàn giao sang máy khác:** owner zip cả thư mục `oh-my-channels` (lệnh `zip -ry`, giữ nguyên symlink). Giải nén xong là dựng được, không cần làm thêm bước nào.

## Dựng project mới
Media mới sinh ra nằm thật trong thư mục project. Dựng xong thì gom vào `assets/` bằng lệnh:
```bash
python3 shared/assets/assets.py adopt --dry   # xem trước
python3 shared/assets/assets.py adopt
```
Lệnh này dời các thư mục chỉ chứa media (`img/`, `public/audio/`, `public/music/`…) sang `assets/` và để lại symlink. Thư mục nào đã là symlink thì file ghi vào sẽ nằm thẳng trong `assets/`, không cần chạy lại.

- Symlink được đặt ở cấp **thư mục**, không đặt ở cấp file. Lý do: Remotion trả 404 với file trong `public/` nếu bản thân file là symlink, nhưng vẫn đi theo symlink thư mục.
- File media nằm chung thư mục với code (ví dụ `kit/wiki-images/`, `metadata/thumb-*.jpg`) được để nguyên tại chỗ, vẫn đi theo bản zip.
- Thiếu symlink (ví dụ git checkout làm mất): chạy `python3 shared/assets/assets.py link`.
- Không sinh lại giọng đọc và không tải lại nhạc thay cho file có sẵn trong `assets/`: giọng VieNeu mỗi lần sinh ra một khác, còn nhạc Flow Music không có nguồn tải lại.

## Cài môi trường ở máy mới
- Node 22: chạy `npm ci` trong từng thư mục `remotion/`.
- ffmpeg.
- Venv giọng đọc: xem `shared/tts-vi/requirements.txt`.
- Font BeVietnamPro được tải qua mạng lúc render.

## Đã kiểm
- 2026-12-11: chuyển 74 thư mục (1.525 file, 1,3 GB) vào `assets/`, không còn symlink nào hỏng. Render thử `rua-hoan-kiem-long` có hình và tiếng.
