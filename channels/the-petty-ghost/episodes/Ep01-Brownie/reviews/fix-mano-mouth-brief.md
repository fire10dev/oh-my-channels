Bạn là claude-b. Việc: sửa The Petty Ghost E01 Brownie theo yêu cầu owner (28/11 23:17 +07).

Đọc trước:
- /Users/nino/Projects/MEGABRAIN/FIRE10/document/ai-video/the-petty-ghost-e01-brownie-san-xuat-2026-11-28.md (§6 là yêu cầu sửa)
- /Users/nino/Projects/FIRE10.DEV/REPO/oh-my-channels/channels/the-petty-ghost/AGENTS.md

Yêu cầu owner: "Không làm nhân vật Ma Nó mở miệng bằng code, để hình tự nhiên, trông tởm."
1. Bỏ overlay miệng (MOUTH, `open`) trong channels/ma-no-ke/video/src/petty/PettyEp.tsx. Mano giữ miệng như ảnh gốc B02.
2. Muốn Mano có biểu cảm thì dùng hình tự nhiên (ảnh Mano có sẵn biểu cảm), không ghép bộ phận bằng code. Xem lại mí mắt/khói/đèn bằng still render; giả thì bỏ.
3. Render still cận mặt Mano để kiểm, rồi render lại PG-E01-LONG + SH1–SH3 (đè file cũ ở đường dẫn trong `ythub show`).
4. Cập nhật: `YTHUB_ACTOR=agent:claude-b ythub log PG-E01-LONG "…" --kind render`, `ythub task done 239`, ghi kết quả vào §6 note MEGABRAIN trên.
Luật: không upload/public, không commit/push, không dùng sub-agent, không dùng model local.
