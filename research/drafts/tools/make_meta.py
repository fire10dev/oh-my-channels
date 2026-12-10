# Build metadata/ for a draft Short from <slug>/meta_src.json + CREDITS.tsv + remotion/src/Scenes.tsx (credits only for images actually used).
# Usage: make_meta.py <slug> [version]   → description.txt, short.md, meta.json, en.md, en.json, en-phrases.json, subtitles.{vi,en}.srt
import sys, json, re, subprocess, pathlib
here = pathlib.Path(__file__).resolve().parent; slug = sys.argv[1]; v = sys.argv[2] if len(sys.argv) > 2 else "1"
root = here.parent/slug; m = json.loads((root/"meta_src.json").read_text()); md = root/"metadata"; md.mkdir(exist_ok=True)
scenes = (root/"remotion/src/Scenes.tsx").read_text()
used = set(re.findall(r'["/]([\w-]+)\.(?:jpg|png)"', scenes)) | ({"vnmap"} if "<VNMap" in scenes else set())
tsv = root/"CREDITS.tsv"
if "vnmap" in used and "\nvnmap\t" not in tsv.read_text():  # shared locator map copied by new_short.py
    tsv.write_text(tsv.read_text().rstrip("\n") + "\n" + next(l for l in (here.parent/"trang-an-ngan-bien/CREDITS.tsv").read_text().splitlines() if l.startswith("vnmap\t")) + "\n")
rows = [l.split("\t") for l in tsv.read_text().splitlines()[1:]]
short = lambda a: re.sub(r"\s*(from|at|\(https?:|https?:|\(thảo luận\)|, edited).*$", "", a.replace("The original uploader was ", "")).strip() or "không rõ tác giả"
cred, seen = [], set()
for key, _f, lic, artist, _src in rows:
    if key not in used or lic in ("CC0", "Public domain"): continue
    c = f"{m.get('artist', {}).get(key, short(artist))} ({lic})"
    if c not in seen: seen.add(c); cred.append(c)
missing = used - {r[0] for r in rows}
if missing: print("WARNING: used but not in CREDITS.tsv:", missing)
def desc(d, lang):
    credit = ("Ảnh Wikimedia Commons: " if lang == "vi" else "Wikimedia Commons images: ") + " · ".join(cred) + ". " + d["note"]
    return "\n".join([d["hook"], "", *d["facts"], "", "💬 " + d["question"], "", ("Nguồn: " if lang == "vi" else "Sources: ") + d["sources"], "", d["hashtags"] + " #shorts", "", "—", credit])
vi = desc(m, "vi"); en = desc(m["en"], "en")
dur = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(root/f"remotion/out/{slug}-v{v}.mp4")]).decode().strip()
(md/"description.txt").write_text(vi + "\n")
(md/"meta.json").write_text(json.dumps({"title": m["title"], "description": vi, "tags": m["tags"], "categoryId": "27", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True}, ensure_ascii=False, indent=1))
(md/"en.json").write_text(json.dumps({"title": m["en"]["title"], "description": en}, ensure_ascii=False, indent=1))
(md/"en.md").write_text(f"# {slug}: English title + description\n\n## Title\n{m['en']['title']}\n\n## Description\n{en}\n")
(md/"en-phrases.json").write_text("[\n" + ",\n".join(" " + json.dumps(s, ensure_ascii=False) for s in m["en_phrases"]) + "\n]\n")
alts = "\n".join(f"{i+2}. {t}" for i, t in enumerate(m.get("alt_titles", [])))
(md/"short.md").write_text(f"""# Metadata Short {m['name']} (nháp 2026-12-08)

File: `remotion/out/{slug}-v{v}.mp4` (1080x1920, {float(dur):.1f} giây, giọng VieNeu Thiện Minh 1.1x, nhạc "Cave Cold Case" (Flow Music, dùng lại từ TBH1), -14 LUFS).

## Tiêu đề (chọn 1)
1. **{m['title']}** (khuyên dùng)
{alts}

## Mô tả
`metadata/description.txt` · tiếng Anh: `metadata/en.md` · phụ đề: `subtitles.vi.srt`, `subtitles.en.srt`.

## Cài đặt khi đăng
- Nội dung thay đổi/tổng hợp: "Có" (giọng AI). Không dành cho trẻ em. Danh mục 27.
- Thẻ: {', '.join(m['tags'])}
""")
extra = json.dumps(json.loads((root/"remotion/script.json").read_text())["extra"])
for lang, tr in (("vi", []), ("en", [str(md/"en-phrases.json")])):
    subprocess.run(["python3", str(here/"make_srt.py"), str(root/"remotion"), str(md/f"subtitles.{lang}.srt"), extra, *tr], check=True)
print(slug, "title", len(m["title"]), "chars · desc", len(vi), "chars ·", float(dur))
