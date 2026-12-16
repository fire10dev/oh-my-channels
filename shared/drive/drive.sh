#!/usr/bin/env bash
# Đồng bộ assets/ (nguyên liệu) và megabrain/ (ghi chú nội bộ) với Google Drive.
# Code đi qua GitHub. Output đã render (out/, render/, final/) không lên Drive.
#
#   shared/drive/drive.sh push [--go]   máy này -> Drive (mặc định dry-run)
#   shared/drive/drive.sh pull [--go]   Drive -> máy này (mặc định dry-run)
#   shared/drive/drive.sh status        so sánh hai bên, không ghi gì
#
# Cả hai chiều dùng `rclone copy --update`: file mới hơn thắng, KHÔNG xoá file bên kia.
# Biến môi trường: DRIVE_REMOTE (mặc định omc-drive), DRIVE_PATH (mặc định oh-my-channels-assets).
set -euo pipefail

ROOT="$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
HERE="$ROOT/shared/drive"
REMOTE="${DRIVE_REMOTE:-omc-drive}"
DEST="$REMOTE:${DRIVE_PATH:-oh-my-channels-assets}"
CMD="${1:-}"
DRY="--dry-run"; [[ "${2:-}" == "--go" ]] && DRY=""
DIRS="${DRIVE_DIRS:-assets megabrain}"

command -v rclone >/dev/null || { echo "Thiếu rclone: brew install rclone (macOS) hoặc https://rclone.org/install/" >&2; exit 2; }
rclone listremotes | grep -qx "$REMOTE:" || { echo "Chưa có remote '$REMOTE'. Chạy: rclone config (type drive). Xem shared/drive/README.md" >&2; exit 2; }

COMMON=(--filter-from "$HERE/filter.txt" --skip-links --update
        --transfers 8 --checkers 16 --drive-chunk-size 64M
        --stats 30s --stats-one-line)

case "$CMD" in
  push)
    for d in $DIRS; do
      [[ -d "$ROOT/$d" ]] || continue
      echo "push: $d/ -> $DEST/$d ${DRY:+(dry-run)}"
      rclone copy "$ROOT/$d" "$DEST/$d" $DRY "${COMMON[@]}"
    done
    if command -v ythub >/dev/null; then
      SNAP="$(mktemp -d)"
      ythub --json status > "$SNAP/ythub-status.json"
      DB="${YTHUB_DB:-$HOME/Library/Application Support/YTHub/ythub.db}"
      [[ -f "$DB" ]] && sqlite3 "$DB" ".backup '$SNAP/ythub.db'"
      date '+%Y-%m-%d %H:%M %z' > "$SNAP/synced-at.txt"
      rclone copy "$SNAP" "$DEST/_ythub" $DRY
      rm -rf "$SNAP"
    fi
    rclone copyto "$HERE/README.md" "$DEST/handoff.md" $DRY
    ;;
  pull)
    echo "pull: $DEST/{$DIRS} -> $ROOT ${DRY:+(dry-run)}"
    for d in $DIRS; do
      rclone copy "$DEST/$d" "$ROOT/$d" $DRY "${COMMON[@]}"
    done
    ;;
  status)
    for d in $DIRS; do
      echo "== $d"; rclone check "$ROOT/$d" "$DEST/$d" --one-way --size-only --filter-from "$HERE/filter.txt" 2>&1 | tail -3 || true
    done
    ;;
  *) sed -n 2,10p "$0"; exit 2 ;;
esac
