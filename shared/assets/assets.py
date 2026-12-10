#!/usr/bin/env python3
"""assets.py — media ngoài git (nhạc, ảnh, giọng đọc, kit) nằm trong một thư mục ASSETS riêng, cùng cấu trúc đường dẫn với repo.

ASSETS = thư mục "oh-my-channels-assets" (bản trên Google Drive do owner upload tay). Lấy từ --assets hoặc biến môi trường OMC_ASSETS.

  assets.py pack  --assets DIR [--dry]   máy có media: copy file media bị gitignore sang DIR/<đường dẫn trong repo> (APFS clone, không tốn chỗ)
  assets.py link  --assets DIR [--dry]   máy mới checkout: tạo symlink repo/<path> -> DIR/<path> cho mọi file trong DIR mà repo chưa có

Bỏ qua: node_modules, .venv, cache, *.log, .DS_Store, và remotion/out (bản render: dựng lại được, video đã nằm trên YouTube).
Chạy từ bất kỳ đâu trong repo. Không xoá gì; `pack` ghi đè file trong DIR chỉ khi khác kích thước hoặc mtime.
"""
import argparse, os, shutil, subprocess, sys
from pathlib import Path

REPO = Path(subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True, check=True,
                           cwd=Path(__file__).parent).stdout.strip())
SKIP_DIRS = {'node_modules', '.venv', '__pycache__', '.remotion', '.cache', '.build', '.buildtmp', 'out', '.git'}
SKIP_NAMES = {'.DS_Store'}
SKIP_SUFFIX = {'.log'}
# Nhạc cấm dùng (Content ID, AGENTS.md §Media) và thư viện tải lại được bằng fetch script: không đưa vào ASSETS
SKIP_PREFIX = ('shared/library/music/scott-buckley/', 'shared/library/sfx/', 'shared/library/map/', 'shared/library/artifact/')
SKIP_FILES = {'memories-of-stone.mp3'}


def keep(rel: str) -> bool:
    parts = rel.split('/')
    if any(p in SKIP_DIRS for p in parts[:-1]):
        return False
    if rel.startswith(SKIP_PREFIX) or parts[-1] in SKIP_FILES:
        return False
    return parts[-1] not in SKIP_NAMES and Path(rel).suffix not in SKIP_SUFFIX


def ignored_files():
    """Media trong repo: file thật (không phải symlink) bị gitignore."""
    # Duyệt đĩa thay vì `git ls-files --directory`: git không liệt kê file ignored nằm trong thư mục untracked.
    tracked = set(subprocess.run(['git', 'ls-files', '-z'], capture_output=True, cwd=REPO, check=True).stdout.decode().split('\0'))
    cand = []
    for d, dirs, files in os.walk(REPO):  # os.walk không đi vào symlink thư mục
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for name in files:
            f = Path(d) / name
            rel = f.relative_to(REPO).as_posix()
            if rel not in tracked and not f.is_symlink() and keep(rel):
                cand.append(rel)
    if not cand:
        return
    out = subprocess.run(['git', 'check-ignore', '-z', '--stdin'], input='\0'.join(cand).encode(),
                         capture_output=True, cwd=REPO).stdout.decode().split('\0')
    yield from sorted(filter(None, out))


def pack(assets: Path, dry: bool):
    n = size = 0
    for rel in ignored_files():
        src, dst = REPO / rel, assets / rel
        st = src.stat()
        if dst.exists() and dst.stat().st_size == st.st_size and int(dst.stat().st_mtime) == int(st.st_mtime):
            continue
        n += 1; size += st.st_size
        if dry:
            print('pack', rel); continue
        dst.parent.mkdir(parents=True, exist_ok=True)
        if dst.exists():
            dst.unlink()
        if subprocess.run(['cp', '-c', '-p', str(src), str(dst)], capture_output=True).returncode != 0:
            shutil.copy2(src, dst)  # không phải APFS: copy thường
    print(f'{"(dry) " if dry else ""}pack: {n} file, {size/1e6:.0f} MB -> {assets}')


def link(assets: Path, dry: bool):
    """Symlink ở cấp THƯ MỤC cao nhất mà repo chưa có (img/, music/, public/audio/…), chỉ symlink từng file khi thư mục đã có
    file trong git. Lý do: Remotion không phục vụ file trong public/ nếu bản thân file là symlink (404), nhưng đi theo symlink thư mục."""
    stats = {'dir': 0, 'file': 0, 'skip': 0}

    def make(src: Path, dst: Path, kind: str):
        stats[kind] += 1
        rel = dst.relative_to(REPO).as_posix()
        if dry:
            print(f'link {kind:4} {rel}'); return
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.symlink_to(src, target_is_directory=src.is_dir())

    def walk(src_dir: Path):
        for src in sorted(src_dir.iterdir()):
            if src.name in SKIP_NAMES or src.name == 'README-ASSETS.md':
                continue
            dst = REPO / src.relative_to(assets)
            if dst.is_symlink() and not dst.exists():
                dst.unlink()  # symlink hỏng (ASSETS đổi chỗ): làm lại
            if src.is_dir():
                if not dst.exists():
                    make(src, dst, 'dir')
                elif dst.is_dir() and not dst.is_symlink():
                    walk(src)
                else:
                    stats['skip'] += 1
            elif dst.exists() or dst.is_symlink():
                stats['skip'] += 1
            else:
                make(src, dst, 'file')

    walk(assets)
    print(f'{"(dry) " if dry else ""}link: {stats["dir"]} thư mục, {stats["file"]} file được symlink; {stats["skip"]} đã có sẵn')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('cmd', choices=['pack', 'link'])
    ap.add_argument('--assets', default=os.environ.get('OMC_ASSETS'))
    ap.add_argument('--dry', action='store_true')
    a = ap.parse_args()
    if not a.assets:
        sys.exit('cần --assets DIR hoặc OMC_ASSETS')
    assets = Path(a.assets).expanduser().resolve()
    if a.cmd != 'pack' and not assets.is_dir():
        sys.exit(f'không thấy thư mục {assets}')
    {'pack': lambda: pack(assets, a.dry), 'link': lambda: link(assets, a.dry)}[a.cmd]()


if __name__ == '__main__':
    main()
