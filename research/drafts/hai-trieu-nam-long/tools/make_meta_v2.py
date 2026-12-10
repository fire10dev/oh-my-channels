# Build metadata-v2/ for the Long v2 "Kiểm chứng một bài hát: Hai Triệu Năm": description.txt, meta.json, en.json, en.md, long.md, subtitles.{vi,en}.srt.
# Chapters come from remotion/script.json + narration.json; photo credits from CREDITS.tsv limited to images used in Scenes.tsx/Thumb.tsx.
# Usage: python3 tools/make_meta_v2.py [video-file]
import sys, json, re, subprocess, pathlib
root = pathlib.Path(__file__).resolve().parent.parent; r = root/"remotion-v2"; md = root/"metadata-v2"; drafts = root.parent
video = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else r/"out/hai-trieu-nam-v2.mp4"
sc = json.loads((r/"script.json").read_text()); n = json.loads((r/"src/narration.json").read_text())
SKIP = set(sc.get("skip", []))  # scenes cut from the edit (0 frames), kept in narration so ids stay stable
T = lambda s: round(s*30); st = []; b = 0
for s in n: st.append(b/30); b += 0 if s["id"] in SKIP else T(s["duration"] + sc["extra"].get(str(s["id"]), 0))
EN_CH = ["A song goes on trial", "Session 1: Tiny in the universe", "Session 2: Sea and sand", "Session 3: Fossilised together", "Session 4: Fire", "Session 5: The Stone Age", "Session 6: Darwin and loneliness", "Verdict: two million years", "The scorecard"]
ts = lambda x: f"{int(x//60)}:{int(x%60):02d}"
ch_vi = "\n".join(f"{ts(st[c['from']-1])} {c['title']}" for c in sc["chapters"])
ch_en = "\n".join(f"{ts(st[c['from']-1])} {EN_CH[i]}" for i, c in enumerate(sc["chapters"]))
used = set(re.findall(r'img/([\w-]+)\.(?:jpg|png|webp)', (r/"src/Scenes.tsx").read_text() + (r/"src/Thumb.tsx").read_text() + (r/"src/diagrams.tsx").read_text()))
rows = [l.split("\t") for l in (root/"CREDITS.tsv").read_text().splitlines()[1:]]
missing = used - {x[0] for x in rows}
assert not missing, missing
NAME = {"s04-stromatolite": "Ed Landing & Markes E. Johnson", "s07-pangaea-to-present": "USGS"}
short = lambda a: a.strip() or "không rõ"
by = {}
for key, _f, lic, artist, _src in rows:
    if key in used and lic.startswith("CC BY"): by.setdefault(lic, [])
    if key in used and lic.startswith("CC BY") and NAME.get(key, short(artist)) not in by[lic]: by[lic].append(NAME.get(key, short(artist)))
cred = " · ".join(f"{', '.join(v)} ({k})" for k, v in by.items())
free = sorted({NAME.get(k, short(a)) for k, _f, lic, a, _s in rows if k in used and lic in ("CC0", "Public domain")})
free_s = ", ".join(free)
SRC_VI = "Wikipedia tiếng Anh (Age of Earth, Hadean, Earliest known life forms, Stromatolite, Nicolaus Copernicus, Galileo Galilei, Extinction, Tyrannosaurus, Stegosaurus, Control of fire by early humans, Oldowan, On the Origin of Species, Darwin's finches, History of writing, Homo, Homo erectus, Homo sapiens); Braun và cộng sự 2019, PNAS, doi:10.1073/pnas.1820177116"
vi = f"""Bài hát "Hai Triệu Năm" (Đen ft. Biên) nói về nỗi cô đơn, nhưng lại nhắc tới vũ trụ, biển cả, lửa, thời đồ đá, cả Galileo lẫn Darwin. Vậy thì kênh khoa học mở một phiên tòa (cho vui): từng ý của bài đứng trước bằng chứng và nhận một con dấu ĐÚNG, GẦN ĐÚNG hoặc SAI. ⚖️

Các phiên:
🌌 Phiên xử 1: ta bé nhỏ giữa vũ trụ? (Copernicus, Galileo, lịch sử chữ viết = 40 giây cuối năm)
🌊 Phiên xử 2: biển và cát được bồi qua hàng triệu năm? (tinh thể cổ nhất hơn 4 tỷ năm, "bánh lớp vi khuẩn" 3,5 tỷ năm)
🦴 Phiên xử 3: hóa đá bên nhau? (hơn 99,9 % loài đã tuyệt chủng; khủng long bạo chúa và khủng long gai lưng cách nhau hơn 75 triệu năm)
🔥 Phiên xử 4: con người và lửa (một hang đá ở Nam Phi ~1 triệu năm, tự nhóm lửa ~400.000 năm)
🪨 Phiên xử 5: thời đồ đá (bộ dao đá cổ nhất ~3 triệu năm, ở Kenya)
🧬 Phiên xử 6: Darwin và nỗi cô đơn (cây, không phải cái thang)
⚖️ Phán quyết: 2 triệu năm đúng với họ nhà người (người đứng thẳng), nhưng loài người hiện đại, chính là bạn, chỉ khoảng 300.000 năm.

{ch_vi}

💬 Bạn chấm bài hát mấy điểm trên 10?

Về bài hát: "Hai Triệu Năm" là sáng tác của Đen (ft. Biên). Video chỉ diễn đạt lại ý của bài để bình luận, kiểm chứng; KHÔNG sử dụng âm thanh và KHÔNG trích lời bài hát. Nghe bài gốc trên kênh YouTube chính thức của Đen.

Nguồn kiến thức: {SRC_VI}. Phép quy đổi "1 năm" do kênh tự tính theo tỷ lệ 4,54 tỷ năm = 1 năm.

#HaiTriệuNăm #KhoaHọc #TiếnHóa #KiểmChứng

—
Ghi công hình ảnh (Wikimedia Commons): {cred}. Ảnh CC0/public domain: {free_s}. Ảnh núi lửa, đại dương nguyên thủy, tế bào và rừng khủng long là ảnh tạo bằng AI, chỉ để minh họa (có nhãn trên hình). Cảnh đống lửa và mô hình địa tâm là hình vẽ minh họa. Ảnh "bánh lớp vi khuẩn" (stromatolite) là mẫu ở New York, không phải mẫu 3,5 tỷ năm; bộ xương là bản đúc khủng long bạo chúa "Stan". Sơ đồ, lịch và thanh thời gian là sơ đồ đơn giản hóa.
Nhạc: "Cave Cold Case" (đoạn mở đầu) và "Did You Know?" (Flow Music). Giọng đọc: giọng tổng hợp AI.
"""
en = f"""The Vietnamese hit "Hai Triệu Năm" (Two Million Years, by Đen ft. Biên) is a song about loneliness that also brings up the universe, the sea, fire, the Stone Age, Galileo and Darwin. So a science channel opens a trial: each idea faces the evidence and gets a stamp: TRUE, MOSTLY TRUE or FALSE. ⚖️

Sessions:
🌌 1: Are we tiny in the universe? (Copernicus, Galileo, written history = last 40 seconds of the year)
🌊 2: Sea and sand built over millions of years? (4.4-billion-year zircons, 3.48-billion-year stromatolites)
🦴 3: Fossilised together? (over 99.9% of species extinct; T. rex and Stegosaurus 75 million years apart)
🔥 4: Humans and fire (Wonderwerk Cave ~1 million years; making fire ~400,000 years)
🪨 5: The Stone Age (Oldowan tools, 2.9 million years)
🧬 6: Darwin and loneliness (a tree, not a ladder)
⚖️ Verdict: two million years fits the human family (Homo erectus), but Homo sapiens, you, is only about 300,000 years old.

{ch_en}

💬 How would you score the song out of 10?

About the song: "Hai Triệu Năm" is by Đen (ft. Biên). This video only paraphrases the song's ideas for commentary and fact-checking; it uses NO audio and quotes NO lyrics. Listen to the original on Đen's official YouTube channel.

Sources: English Wikipedia (Age of Earth, Hadean, Earliest known life forms, Stromatolite, Copernicus, Galileo, Extinction, Tyrannosaurus, Stegosaurus, Control of fire by early humans, Oldowan, On the Origin of Species, Darwin's finches, History of writing, Homo, Homo erectus, Homo sapiens); Braun et al. 2019, PNAS, doi:10.1073/pnas.1820177116. The one-year scale is our own calculation (4.54 billion years = 1 year).

#Science #Evolution #FactCheck

—
Image credits (Wikimedia Commons): {cred}. CC0/public domain images: {free_s}. The volcanic Earth, primordial ocean, cell and dinosaur forest images are AI-generated illustrations (labelled on screen). The campfire and geocentric model are drawn illustrations. The stromatolite photo is a New York specimen, not the 3.48-billion-year one; the skeleton is a cast of T. rex "Stan" (Cretaceous). Diagrams, calendar and timelines are simplified.
Music: "Cave Cold Case" (opening) and "Did You Know?" (Flow Music). Narration: AI synthetic voice.
"""
TITLE = "Kiểm chứng bài hát “Hai Triệu Năm”: khoa học chấm ĐÚNG hay SAI?"
ALT = ["Đưa “Hai Triệu Năm” ra tòa khoa học: 6 phiên, 7 con dấu", "2 triệu năm là tuổi của ai? Kiểm chứng một bài hát", "Bài hát “Hai Triệu Năm” đúng được bao nhiêu phần?"]
EN_TITLE = "Fact-Checking the Song “Two Million Years”: True or False?"
TAGS = ["hai triệu năm", "Đen Vâu", "kiểm chứng", "tiến hóa", "lịch sử Trái Đất", "Homo erectus", "Homo sapiens", "Darwin", "Galileo", "Copernicus", "thời đồ đá", "hóa thạch", "khoa học", "MINDTOBURN"]
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)]).decode())
(md/"description.txt").write_text(vi)
(md/"meta.json").write_text(json.dumps({"title": TITLE, "description": vi, "tags": TAGS, "categoryId": "27", "defaultLanguage": "vi", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True}, ensure_ascii=False, indent=1))
(md/"en.json").write_text(json.dumps({"title": EN_TITLE, "description": en}, ensure_ascii=False, indent=1))
(md/"en.md").write_text(f"# hai-trieu-nam-long: English title + description\n\n## Title\n{EN_TITLE}\n\n## Description\n{en}")
alts = "\n".join(f"{i+2}. {t}" for i, t in enumerate(ALT))
(md/"long.md").write_text(f"""# Metadata Long v2 "Kiểm chứng một bài hát: Hai Triệu Năm" (v2.3 2026-12-09, CHƯA đăng)

File: `{video}` (1920x1080, {int(dur//60)}:{dur%60:04.1f}, giọng VieNeu Thiện Minh 1,1x, nhạc "Cave Cold Case" (hook) + "Did You Know?" (Flow Music, ghép lặp), -14 LUFS).
Kế hoạch + nguồn fact: `plan.md` · ghi công: `CREDITS.tsv`.

## Tiêu đề (chọn 1)
1. **{TITLE}** (khuyên dùng, {len(TITLE)} ký tự)
{alts}

EN: {EN_TITLE}

## Thumbnail (1280x720, chọn 1)
- A: `metadata-v2/thumb-a.jpg` — "Kiểm chứng bài hát · 2.000.000 NĂM" + dấu GẦN ĐÚNG, "bạn chỉ mới 300.000" + sọ Homo erectus (nền núi lửa = minh họa AI, có nhãn)
- B: `metadata-v2/thumb-b.jpg` — "Đưa bài hát “HAI TRIỆU NĂM” ra tòa khoa học" + dấu ĐÚNG / SAI / GẦN ĐÚNG? + quả cầu NASA

## Chương
```
{ch_vi}
```

## Mô tả
`metadata-v2/description.txt` (đã có chương + khối ghi công) · tiếng Anh: `metadata-v2/en.md`, `metadata-v2/en.json` · phụ đề: `metadata-v2/subtitles.vi.srt`, `metadata-v2/subtitles.en.srt`.

## Cài đặt khi đăng
- Nội dung thay đổi/tổng hợp: "Có" (giọng AI + ảnh AI minh họa). Không dành cho trẻ em. Danh mục 27 (Giáo dục). Ngôn ngữ video: tiếng Việt.
- Thẻ: {', '.join(TAGS)}
- Không dùng audio, không trích lời bài "Hai Triệu Năm"; chỉ nhắc tên bài + nghệ sĩ và diễn đạt lại ý để bình luận.
""")
# SRT (local copy of tools/make_srt.py logic + skip support)
en_tr = json.loads((md/"en-phrases.json").read_text())
srt_ts = lambda t: f"{int(t//3600):02d}:{int(t%3600//60):02d}:{int(t%60):02d},{int(round(t%1*1000)):03d}".replace(",1000", ",999")
for lang, tr in (("vi", None), ("en", en_tr)):
    cues, base = [], 0
    for i, s in enumerate(n):
        if s["id"] in SKIP: continue
        if tr: assert len(tr[i]) == len(s["phrases"]), (s["id"], len(tr[i]), len(s["phrases"]))
        for j, p in enumerate(s["phrases"]): cues.append([(base + T(p["start"]))/30, (base + T(p["end"]))/30, tr[i][j] if tr else p["text"]])
        base += T(s["duration"] + sc["extra"].get(str(s["id"]), 0))
    for k, c in enumerate(cues):
        nxt = cues[k+1][0] if k+1 < len(cues) else base/30
        c[1] = min(c[1] + 0.25, nxt - 0.02)
    (md/f"subtitles.{lang}.srt").write_text("".join(f"{k+1}\n{srt_ts(a)} --> {srt_ts(b_)}\n{txt.strip().rstrip(',:')}\n\n" for k, (a, b_, txt) in enumerate(cues)), encoding="utf-8")
    print(f"subtitles.{lang}.srt", len(cues), "cues, end", round(base/30, 2))
print("title", len(TITLE), "chars · desc", len(vi), "chars ·", round(dur, 1), "s")
