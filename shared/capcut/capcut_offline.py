"""Offline wrapper around pyJianYingDraft for CapCut Desktop (macOS).

Import this module instead of pyJianYingDraft directly:
  - installs a socket guard first (any network attempt raises NetworkBlocked);
  - loads the vendored, reviewed copy in ./pyJianYingDraft (no pip install);
  - writes CapCut-mac layout: draft_info.json + draft_meta_info.json, never overwrites.
"""
from __future__ import annotations

import json
import os
import shutil
import socket
import sys
import time
import uuid
from pathlib import Path

HERE = Path(__file__).resolve().parent
DRAFT_ROOT = Path.home() / "Movies/CapCut/User Data/Projects/com.lveditor.draft"


# ---------------------------------------------------------------- socket guard
class NetworkBlocked(RuntimeError):
    pass


def _blocked(*a, **k):
    raise NetworkBlocked(f"network call blocked by capcut_offline: args={a[:2]!r}")


class _BlockedSocket(socket.socket):
    def __init__(self, *a, **k):  # noqa: D401
        _blocked(*a, **k)


socket.socket = _BlockedSocket  # type: ignore[misc]
socket.create_connection = _blocked  # type: ignore[assignment]
socket.getaddrinfo = _blocked  # type: ignore[assignment]
socket.gethostbyname = _blocked  # type: ignore[assignment]
socket.socketpair = _blocked  # type: ignore[assignment]

# ---------------------------------------------------------------- vendored lib
sys.path.insert(0, str(HERE / "pyJianYingDraft"))
import pyJianYingDraft as draft  # noqa: E402

# CapCut 9.9.0 mac platform block (copied from a draft CapCut itself created)
CAPCUT_PLATFORM = {
    "app_id": 359289, "app_source": "cc", "app_version": "9.9.0",
    "device_id": "", "hard_disk_id": "", "mac_address": "",
    "os": "mac", "os_version": "",
}


def new_script(width: int = 1920, height: int = 1080, fps: int = 30) -> "draft.ScriptFile":
    return draft.ScriptFile(width, height, fps, True)


FONTS_DIR = Path.home() / "Library/Fonts"
_LOCAL_FONTS: dict[str, str] = {}


def use_font(text_segment, ttf: str | Path) -> None:
    """Make a TextSegment render with a local .ttf (e.g. ~/Library/Fonts/BeVietnamPro-ExtraBold.ttf)."""
    ttf = Path(ttf)
    if not ttf.is_absolute():
        ttf = FONTS_DIR / ttf
    if not ttf.is_file():
        raise FileNotFoundError(ttf)
    _LOCAL_FONTS[text_segment.material_id] = str(ttf)


def _apply_local_fonts(content: dict) -> None:
    for t in content.get("materials", {}).get("texts", []):
        ttf = _LOCAL_FONTS.get(t.get("id"))
        if not ttf:
            continue
        t["font_path"] = ttf
        t["font_title"] = Path(ttf).stem
        c = json.loads(t["content"])
        for st in c.get("styles", []):
            st["font"] = {"id": "", "path": ttf}
        t["content"] = json.dumps(c, ensure_ascii=False)


IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp"}


def _image_size(p: Path) -> tuple[int, int]:
    with p.open("rb") as f:
        head = f.read(26)
    if head[:8] == b"\x89PNG\r\n\x1a\n":
        import struct
        return struct.unpack(">II", head[16:24])
    return 0, 0


def _link_images(content: dict, meta: dict, materials_dir: Path, final_dir: Path) -> int:
    """Make images browsable in CapCut's Media panel.

    CapCut keeps a Media entry (draft_meta_info → draft_materials type 0) only when a material points at it
    through `local_material_id` — audio does (lib sets it = material id), photos had it empty, so CapCut dropped
    them. One Media entry per image file; every photo material using that file links to it. Image files in
    materials/ not used on the timeline (spare assets) get an unused photo material so they show up too.
    """
    videos = content.setdefault("materials", {}).setdefault("videos", [])
    photos = [m for m in videos if m.get("type") == "photo"]
    if not photos and not any(p.suffix.lower() in IMAGE_EXT for p in materials_dir.iterdir()):
        return 0
    by_name: dict[str, str] = {}
    for m in photos:
        name = Path(m["path"]).name
        m["local_material_id"] = by_name.setdefault(name, uuid.uuid4().hex)
    template = photos[0] if photos else None
    for p in sorted(materials_dir.iterdir()):
        if p.suffix.lower() not in IMAGE_EXT or p.name in by_name or template is None:
            continue
        w, h = _image_size(p)
        m = json.loads(json.dumps(template))
        m.update({"id": uuid.uuid4().hex, "path": str(final_dir / "materials" / p.name), "material_name": p.name,
                  "width": w, "height": h})
        m["local_material_id"] = by_name.setdefault(p.name, uuid.uuid4().hex)
        videos.append(m)
    groups = meta.setdefault("draft_materials", [])
    g0 = next((g for g in groups if g.get("type") == 0), None)
    if g0 is None:
        g0 = {"type": 0, "value": []}; groups.insert(0, g0)
    now = int(time.time())
    for name, mid in by_name.items():
        w, h = _image_size(materials_dir / name)
        g0["value"].append({
            "ai_group_type": "", "create_time": now, "duration": 5_000_000, "enter_from": 0, "extra_info": name,
            "file_Path": str(final_dir / "materials" / name), "height": h, "id": mid, "import_time": now,
            "import_time_ms": now * 1000, "item_source": 1, "material_color_tag": "", "md5": "", "metetype": "photo",
            "roughcut_time_range": {"duration": 5_000_000, "start": 0}, "sub_time_range": {"duration": -1, "start": -1},
            "type": 0, "width": w,
        })
    return len(by_name)


class NewDraft:
    """Build a NEW CapCut draft in a hidden temp folder, then rename into place.

    Refuses if a draft with the same name exists; never deletes anything outside
    its own temp folder.
    """

    def __init__(self, name: str, root: Path = DRAFT_ROOT):
        if not root.is_dir():
            raise FileNotFoundError(root)
        self.name, self.root = name, root
        self.final = root / name
        if self.final.exists():
            raise FileExistsError(f"draft '{name}' already exists — not touching it")
        self.tmp = root / f".{name}.tmp-{uuid.uuid4().hex[:6]}"
        (self.tmp / "materials").mkdir(parents=True)

    def asset(self, src: Path) -> str:
        """Copy a media file into <draft>/materials/ and return the (temp) path to build with."""
        dst = self.tmp / "materials" / src.name
        if dst.exists():
            raise FileExistsError(dst)
        shutil.copy2(src, dst)
        return str(dst)

    def save(self, script: "draft.ScriptFile") -> Path:
        try:
            text = script.dumps().replace(str(self.tmp), str(self.final))
            content = json.loads(text)
            content["platform"] = dict(CAPCUT_PLATFORM)
            content["last_modified_platform"] = dict(CAPCUT_PLATFORM)
            content["id"] = str(uuid.uuid4()).upper()
            _apply_local_fonts(content)

            meta = json.loads((HERE / "pyJianYingDraft/pyJianYingDraft/assets/draft_meta_info.json").read_text("utf-8"))
            now_us = int(time.time() * 1e6)
            meta.update({
                "draft_id": str(uuid.uuid4()).upper(), "draft_name": self.name,
                "draft_fold_path": str(self.final), "draft_root_path": str(self.root),
                "tm_draft_create": now_us, "tm_draft_modified": now_us,
                "tm_duration": int(content.get("duration", 0)),
            })
            self.n_images = _link_images(content, meta, self.tmp / "materials", self.final)
            (self.tmp / "draft_info.json").write_text(json.dumps(content, ensure_ascii=False), encoding="utf-8")
            (self.tmp / "draft_meta_info.json").write_text(json.dumps(meta, ensure_ascii=False), encoding="utf-8")
            if self.final.exists():
                raise FileExistsError(self.final)
            os.rename(self.tmp, self.final)
        except BaseException:
            self.discard()
            raise
        return self.final

    def discard(self) -> None:
        if self.tmp.exists() and self.tmp.parent == self.root and self.tmp.name.startswith("."):
            shutil.rmtree(self.tmp)
