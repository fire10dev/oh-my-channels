#!/usr/bin/env python3
"""assets.py: media ngoài git (ảnh, nhạc, giọng đọc, kit) nằm thật ở repo/assets/, có cùng cấu trúc đường dẫn với repo.

  repo/assets/research/drafts/<p>/img/…           file thật (gitignore)
  repo/research/drafts/<p>/img -> ../../../assets/research/drafts/<p>/img   symlink tương đối (có trong git)

  assets.py adopt [--dry]   dựng xong project mới: dời thư mục chỉ chứa media vào assets/, để lại symlink
  assets.py link  [--dry]   tạo lại symlink cho thư mục nào trong assets/ mà repo chưa có (vd symlink bị mất)

Bàn giao sang máy khác: zip cả thư mục repo (giữ symlink: `zip -ry`).
Bỏ qua: node_modules, .venv, cache, *.log, .DS_Store, remotion/out (bản render dựng lại được).
"""
import argparse, os, shutil, subprocess
from pathlib import Path

REPO = Path(subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True, check=True,
                           cwd=Path(__file__).parent).stdout.strip())
ASSETS = REPO / 'assets'
SKIP_DIRS = {'node_modules', '.venv', '__pycache__', '.remotion', '.cache', '.build', '.buildtmp', 'out', '.git', 'assets'}
SKIP_NAMES = {'.DS_Store'}


def media_files():
    """File thật (không phải symlink) bị gitignore, ngoài assets/."""
    tracked = set(subprocess.run(['git', 'ls-files', '-z'], capture_output=True, cwd=REPO, check=True).stdout.decode().split('\0'))
    cand = []
    for d, dirs, files in os.walk(REPO):  # không đi vào symlink thư mục
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for name in files:
            f = Path(d) / name
            rel = f.relative_to(REPO).as_posix()
            if name not in SKIP_NAMES and not name.endswith('.log') and rel not in tracked and not f.is_symlink():
                cand.append(rel)
    out = subprocess.run(['git', 'check-ignore', '-z', '--stdin'], input='\0'.join(cand).encode(),
                         capture_output=True, cwd=REPO).stdout.decode().split('\0')
    return set(filter(None, out))


def media_dirs(media):
    """Thư mục cao nhất chỉ chứa media (không file tracked, không code, không thứ bị bỏ qua như out/)."""
    pure = {}
    for d, dirs, files in os.walk(REPO, topdown=False):
        p = Path(d)
        if p == REPO or p.relative_to(REPO).parts[0] in ('.git', 'assets'):
            continue
        rel = p.relative_to(REPO).as_posix()
        ok = bool(files or dirs) and not p.is_symlink() and all(pure.get(f'{rel}/{x}', False) for x in dirs)
        ok = ok and all(n in SKIP_NAMES or f'{rel}/{n}' in media for n in files)
        pure[rel] = ok
    return sorted(r for r, ok in pure.items() if ok and not pure.get(r.rsplit('/', 1)[0] if '/' in r else '', False))


def relink(dst: Path, rel: str):
    dst.symlink_to(os.path.relpath(ASSETS / rel, dst.parent), target_is_directory=True)


def adopt(dry: bool):
    media = media_files()
    tops = media_dirs(media)
    n = 0
    for rel in tops:
        cnt = sum(1 for m in media if m.startswith(rel + '/'))
        n += cnt
        if dry:
            print(f'adopt {rel}  ({cnt} file)'); continue
        if (ASSETS / rel).exists():
            print(f'BỎ QUA {rel}: assets/{rel} đã có'); continue
        (ASSETS / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(REPO / rel), str(ASSETS / rel))
        relink(REPO / rel, rel)
    loose = sorted(m for m in media if not any(m.startswith(t + '/') for t in tops))
    print(f'{"(dry) " if dry else ""}adopt: {len(tops)} thư mục, {n} file -> assets/')
    if loose:
        print(f'{len(loose)} file media nằm lẫn với code, để nguyên tại chỗ (vẫn theo zip), vd: {loose[0]}')
    if not dry and tops:
        print('Nhớ commit các symlink mới: git add -f <thư mục>')


def link(dry: bool):
    """Symlink cho thư mục trong assets/ mà repo chưa có (đi từ trên xuống, dừng ở thư mục đầu tiên repo thiếu)."""
    n = 0

    def walk(src_dir: Path):
        nonlocal n
        for src in sorted(x for x in src_dir.iterdir() if x.is_dir()):
            rel = src.relative_to(ASSETS).as_posix()
            dst = REPO / rel
            if dst.is_symlink() and not dst.exists() and not dry:
                dst.unlink()
            if not dst.exists():
                n += 1
                print(f'link {rel}')
                if not dry:
                    dst.parent.mkdir(parents=True, exist_ok=True)
                    relink(dst, rel)
            elif dst.is_dir() and not dst.is_symlink():
                walk(src)

    walk(ASSETS)
    print(f'{"(dry) " if dry else ""}link: {n} symlink mới')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('cmd', choices=['adopt', 'link'])
    ap.add_argument('--dry', action='store_true')
    a = ap.parse_args()
    ASSETS.mkdir(exist_ok=True)
    {'adopt': adopt, 'link': link}[a.cmd](a.dry)


if __name__ == '__main__':
    main()
