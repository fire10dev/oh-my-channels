# Build metadata/ for the Long Hai Triệu Năm: description.txt, meta.json, en.json, en.md, long.md, subtitles.{vi,en}.srt.
# Chapters come from remotion/script.json + narration.json; photo credits from CREDITS.tsv limited to images used in Scenes.tsx/Thumb.tsx.
# Usage: python3 tools/make_meta.py [video-file]
import sys, json, re, subprocess, pathlib
root = pathlib.Path(__file__).resolve().parent.parent; r = root/"remotion"; md = root/"metadata"; drafts = root.parent
video = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else r/"out/hai-trieu-nam-v1.mp4"
sc = json.loads((r/"script.json").read_text()); n = json.loads((r/"src/narration.json").read_text())
T = lambda s: round(s*30); st = []; b = 0
for s in n: st.append(b/30); b += T(s["duration"] + sc["extra"].get(str(s["id"]), 0))
EN_CH = ["How long is two million years?", "Earth at birth", "The first life", "A tree, not a ladder", "Drifting continents, ruling dinosaurs", "Fire and stone", "Demoted twice", "Just one branch", "Earth's history in one year", "Whose two million years?", "Back to the blue planet"]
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
vi = f"""Hai triệu năm nghe như vô tận. Nhưng nếu gói cả lịch sử Trái Đất vào một năm, hai triệu năm chỉ là chưa đầy 4 tiếng cuối cùng của đêm giao thừa. 🌍⏳

Có một bài hát Việt tên "Hai Triệu Năm". Video này không hát, mà đi kiểm tra con số đó: từ Trái Đất dung nham 4,54 tỷ năm trước tới con người hôm nay.

Trong video:
🌋 Trái Đất lúc mới sinh không hề xanh, và thứ cổ nhất còn sót lại là tinh thể zircon nhỏ hơn hạt cát.
🦠 Sự sống đầu tiên để lại stromatolite 3,48 tỷ năm tuổi… trông như một tảng đá, vì nó đúng là đá.
🌳 Tiến hóa không phải cái thang mà là một cái cây; người và tinh tinh là họ hàng, không phải "con cháu".
🦖 T. rex sống gần thời của bạn hơn là thời của Stegosaurus. Và chim chính là khủng long.
🔥 Lửa, đá và công cụ Oldowan được dùng hơn một triệu năm.
🔭 Copernicus, Galileo, Darwin: hai lần con người bị "giáng chức".
📅 Lịch sử Trái Đất trong một năm: chữ viết chỉ chiếm 40 giây cuối.
✏️ Đính chính: 2 triệu năm là tuổi của chi Homo (Homo erectus). Homo sapiens, chính là chúng ta, chỉ khoảng 300.000 năm.

{ch_vi}

💬 Nếu được quay về một mốc trong lịch sử ấy, bạn chọn mốc nào?

Nguồn kiến thức: Wikipedia tiếng Anh (Age of Earth, Hadean, Earliest known life forms, Stromatolite, Great Oxidation Event, Cambrian explosion, Chimpanzee–human last common ancestor, Pangaea, Dinosaur, Tyrannosaurus, Stegosaurus, Cretaceous–Paleogene extinction event, Control of fire by early humans, Oldowan, Nicolaus Copernicus, Galileo Galilei, On the Origin of Species, Darwin's finches, Extinction, History of writing, Homo, Homo erectus, Homo sapiens); Braun và cộng sự 2019, PNAS, doi:10.1073/pnas.1820177116. Phép quy đổi "1 năm" do kênh tự tính theo tỷ lệ 4,54 tỷ năm = 1 năm.

#TiếnHóa #KhoaHọc #LịchSửTráiĐất #HaiTriệuNăm

—
Ghi công hình ảnh (Wikimedia Commons): {cred}. Ảnh CC0/public domain: {free_s}. Ảnh núi lửa, đại dương nguyên thủy, tế bào và rừng khủng long là ảnh tạo bằng AI, chỉ để minh họa (có nhãn trên hình). Cảnh đống lửa là hình vẽ minh họa. Ảnh stromatolite là mẫu ở New York, không phải mẫu 3,48 tỷ năm; bộ xương là bản đúc T. rex "Stan" (kỷ Phấn trắng). Sơ đồ, lịch và thanh thời gian là sơ đồ đơn giản hóa.
Nhạc: "Did You Know?" (Flow Music). Giọng đọc: giọng tổng hợp AI. Video không sử dụng âm thanh hay lời của bài hát "Hai Triệu Năm".
"""
en = f"""Two million years sounds like forever. But if you squeezed all of Earth's history into one year, two million years would be less than the last four hours of New Year's Eve. 🌍⏳

There is a Vietnamese song called "Two Million Years" (Hai Triệu Năm). We don't sing it here; we fact-check the number, from a molten Earth 4.54 billion years ago to humans today.

In this video:
🌋 Newborn Earth was not blue, and the oldest thing left from it is zircon crystals smaller than sand grains.
🦠 The first life left stromatolites 3.48 billion years old… that look like rocks, because they are rocks.
🌳 Evolution is a tree, not a ladder: humans and chimps are relatives, not descendants.
🦖 T. rex lived closer to your time than to Stegosaurus's. And birds are dinosaurs.
🔥 Fire, stone, and Oldowan tools that stayed in use for over a million years.
🔭 Copernicus, Galileo, Darwin: humanity demoted twice.
📅 Earth's history as one calendar year: all of written history fits in the last 40 seconds.
✏️ Correction: two million years is the age of the genus Homo (Homo erectus). Homo sapiens, us, is only about 300,000 years old.

{ch_en}

💬 If you could go back to one moment in that history, which would you pick?

Sources: English Wikipedia (Age of Earth, Hadean, Earliest known life forms, Stromatolite, Great Oxidation Event, Cambrian explosion, Chimpanzee–human last common ancestor, Pangaea, Dinosaur, Tyrannosaurus, Stegosaurus, Cretaceous–Paleogene extinction event, Control of fire by early humans, Oldowan, Copernicus, Galileo, On the Origin of Species, Darwin's finches, Extinction, History of writing, Homo, Homo erectus, Homo sapiens); Braun et al. 2019, PNAS, doi:10.1073/pnas.1820177116. The one-year scale is our own calculation (4.54 billion years = 1 year).

#Evolution #Science #EarthHistory

—
Image credits (Wikimedia Commons): {cred}. CC0/public domain images: {free_s}. The volcanic Earth, primordial ocean, cell and dinosaur forest images are AI-generated illustrations (labelled on screen). The campfire scene is a drawn illustration. The stromatolite photo is a New York specimen, not the 3.48-billion-year one; the skeleton is a cast of T. rex "Stan" (Cretaceous). Diagrams, calendar and timelines are simplified.
Music: "Did You Know?" (Flow Music). Narration: AI synthetic voice. This video does not use any audio or lyrics from the song "Hai Triệu Năm".
"""
TITLE = "Hai triệu năm là bao lâu? Từ Trái Đất dung nham tới con người"
ALT = ["Hai triệu năm trước, ai đang sống trên Trái Đất?", "Nếu lịch sử Trái Đất là 1 năm, loài người xuất hiện lúc mấy giờ?", "2 triệu năm không phải tuổi của bạn: chuyện tiến hóa trong 6 phút"]
EN_TITLE = "How Long Is Two Million Years? From a Molten Earth to Us"
TAGS = ["hai triệu năm", "tiến hóa", "lịch sử Trái Đất", "nguồn gốc loài người", "Homo erectus", "Homo sapiens", "khủng long", "Pangaea", "Darwin", "Copernicus", "Galileo", "khoa học", "giải thích khoa học", "MINDTOBURN"]
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)]).decode())
(md/"description.txt").write_text(vi)
(md/"meta.json").write_text(json.dumps({"title": TITLE, "description": vi, "tags": TAGS, "categoryId": "27", "defaultLanguage": "vi", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True}, ensure_ascii=False, indent=1))
(md/"en.json").write_text(json.dumps({"title": EN_TITLE, "description": en}, ensure_ascii=False, indent=1))
(md/"en.md").write_text(f"# hai-trieu-nam-long: English title + description\n\n## Title\n{EN_TITLE}\n\n## Description\n{en}")
alts = "\n".join(f"{i+2}. {t}" for i, t in enumerate(ALT))
(md/"long.md").write_text(f"""# Metadata Long "Hai Triệu Năm" (nháp 2026-12-08, CHƯA đăng)

File: `{video}` (1920x1080, {int(dur//60)}:{dur%60:04.1f}, giọng VieNeu Thiện Minh 1,1x, nhạc "Did You Know?" (Flow Music, ghép lặp), -14 LUFS).
Kế hoạch + nguồn fact: `plan.md` · ghi công: `CREDITS.tsv`.

## Tiêu đề (chọn 1)
1. **{TITLE}** (khuyên dùng, {len(TITLE)} ký tự)
{alts}

EN: {EN_TITLE}

## Thumbnail (1280x720, chọn 1)
- A: `metadata/thumb-a.jpg` — "2.000.000 NĂM" gạch, "bạn chỉ mới 300.000" + sọ Homo erectus (nền núi lửa = minh họa AI, có nhãn)
- B: `metadata/thumb-b.jpg` — "Lịch sử Trái Đất = 1 NĂM", người hiện đại xuất hiện lúc 23:25 đêm 31/12 + quả cầu NASA

## Chương
```
{ch_vi}
```

## Mô tả
`metadata/description.txt` (đã có chương + khối ghi công) · tiếng Anh: `metadata/en.md`, `metadata/en.json` · phụ đề: `metadata/subtitles.vi.srt`, `metadata/subtitles.en.srt`.

## Cài đặt khi đăng
- Nội dung thay đổi/tổng hợp: "Có" (giọng AI + ảnh AI minh họa). Không dành cho trẻ em. Danh mục 27 (Giáo dục). Ngôn ngữ video: tiếng Việt.
- Thẻ: {', '.join(TAGS)}
- Không dùng audio/lời bài "Hai Triệu Năm"; chỉ nhắc tên bài.
""")
extra = json.dumps(sc["extra"])
for lang, tr in (("vi", []), ("en", [str(md/"en-phrases.json")])):
    subprocess.run(["python3", str(drafts/"tools/make_srt.py"), str(r), str(md/f"subtitles.{lang}.srt"), extra, *tr], check=True)
print("title", len(TITLE), "chars · desc", len(vi), "chars ·", round(dur, 1), "s")
