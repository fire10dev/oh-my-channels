#!/usr/bin/env python3
"""assets.py — media ngoài git (nhạc, ảnh, giọng đọc, kit) nằm trong một thư mục ASSETS riêng, cùng cấu trúc đường dẫn với repo.

Mô hình: MỘT thư mục ASSETS "oh-my-channels-assets" (share qua Google Drive) là nơi media nằm thật. Repo chỉ trỏ tới nó:
  repo/.assets                      -> ASSETS (symlink tuyệt đối, gitignore, riêng từng máy; đổi chỗ ASSETS = chạy lại `point`)
  repo/<thư mục media>              -> <tương đối>/.assets/<thư mục media>  (img/, music/, public/audio/…)

  assets.py point DIR               đặt repo/.assets -> DIR (máy mới, hoặc ASSETS dời vào Drive)
  assets.py link  [--dry]           tạo symlink cho mọi thư mục/file trong ASSETS mà repo chưa có; sửa symlink hỏng / kiểu cũ
  assets.py adopt [--dry]           máy đang giữ media thật trong repo: dời thư mục media thuần vào ASSETS rồi thay bằng symlink
                                    (bản gốc chuyển sang thư mục backup cạnh repo, không xoá)
  assets.py pack  [--dry]           copy file media còn nằm thật trong repo sang ASSETS (file lẻ trong thư mục có code)
ASSETS lấy từ --assets, OMC_ASSETS, hoặc repo/.assets.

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


POINTER = REPO / '.assets'


def target(dst: Path, rel: str) -> str:
    """Đích symlink tương đối đi qua repo/.assets, để dời ASSETS chỉ cần sửa một symlink."""
    return os.path.relpath(POINTER / rel, dst.parent)


def point(assets: Path):
    if POINTER.is_symlink():
        POINTER.unlink()
    elif POINTER.exists():
        sys.exit(f'{POINTER} tồn tại và không phải symlink')
    POINTER.symlink_to(assets, target_is_directory=True)
    print(f'.assets -> {assets}')


def media_dirs():
    """Thư mục cao nhất chỉ chứa media bị gitignore (không file tracked, không code chưa track, không thứ bị bỏ qua như out/)."""
    media = set(ignored_files())
    pure = {}
    for d, dirs, files in os.walk(REPO, topdown=False):
        p = Path(d)
        if p == REPO or '.git' in p.parts:
            continue
        rel = p.relative_to(REPO).as_posix()
        ok = all(pure.get(f'{rel}/{x}', False) for x in dirs) and bool(files or dirs)
        for name in files:
            if name in SKIP_NAMES:
                continue
            f = p / name
            ok = ok and not f.is_symlink() and f'{rel}/{name}' in media
        if p.is_symlink():
            ok = False
        pure[rel] = ok
    tops = [r for r, ok in pure.items() if ok and not pure.get(r.rsplit('/', 1)[0] if '/' in r else '', False)]
    return sorted(tops), media


def adopt(assets: Path, dry: bool):
    tops, media = media_dirs()
    backup = REPO.parent / f'.{REPO.name}-media-backup'
    covered = set()
    n_files = 0
    for rel in tops:
        files = [m for m in media if m.startswith(rel + '/')]
        covered.update(files)
        missing = [m for m in files if not (assets / m).exists() or (assets / m).stat().st_size != (REPO / m).stat().st_size]
        if missing:
            print(f'BỎ QUA {rel}: {len(missing)} file chưa có/khác trong ASSETS (chạy pack trước), vd {missing[0]}'); continue
        n_files += len(files)
        if dry:
            print(f'adopt {rel}  ({len(files)} file)'); continue
        (backup / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(REPO / rel), str(backup / rel))
        (REPO / rel).symlink_to(target(REPO / rel, rel), target_is_directory=True)
    loose = sorted(media - covered)
    print(f'{"(dry) " if dry else ""}adopt: {len(tops)} thư mục, {n_files} file -> symlink; backup bản gốc: {backup}')
    if loose:
        print(f'{len(loose)} file media nằm lẫn với code, giữ nguyên trong repo (đã có bản trong ASSETS qua pack), vd:')
        for m in loose[:10]:
            print('   ', m)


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
        dst.symlink_to(target(dst, src.relative_to(assets).as_posix()), target_is_directory=src.is_dir())

    def walk(src_dir: Path):
        for src in sorted(src_dir.iterdir()):
            if src.name in SKIP_NAMES or src.name == 'README-ASSETS.md':
                continue
            dst = REPO / src.relative_to(assets)
            if dst.is_symlink() and (not dst.exists() or os.path.isabs(os.readlink(dst))):
                if dry:
                    print(f'relink {dst.relative_to(REPO).as_posix()}')
                else:
                    dst.unlink()  # symlink hỏng, hoặc kiểu cũ trỏ tuyệt đối vào ASSETS: làm lại qua .assets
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
    ap.add_argument('cmd', choices=['pack', 'link', 'adopt', 'point'])
    ap.add_argument('dir', nargs='?', help='cho `point`: thư mục ASSETS')
    ap.add_argument('--assets', default=os.environ.get('OMC_ASSETS'))
    ap.add_argument('--dry', action='store_true')
    a = ap.parse_args()
    if a.cmd == 'point':
        d = a.dir or a.assets
        if not d or not Path(d).expanduser().is_dir():
            sys.exit('cần thư mục ASSETS có thật: assets.py point DIR')
        return point(Path(d).expanduser().resolve())
    if a.assets:
        assets = Path(a.assets).expanduser().resolve()
        if not POINTER.is_symlink() or POINTER.resolve() != assets:
            if a.dry:
                print(f'(dry) sẽ đặt .assets -> {assets}')
            else:
                point(assets)
    elif POINTER.is_symlink():
        assets = POINTER.resolve()
    else:
        sys.exit('cần --assets DIR, OMC_ASSETS, hoặc chạy `assets.py point DIR` trước')
    if not assets.is_dir():
        sys.exit(f'không thấy thư mục {assets} (.assets hỏng? chạy `assets.py point DIR`)')
    {'pack': lambda: pack(assets, a.dry), 'link': lambda: link(assets, a.dry), 'adopt': lambda: adopt(assets, a.dry)}[a.cmd]()


if __name__ == '__main__':
    main()
