# Build metadata/ for the Đồng Văn Long: description.txt, meta.json, en.json, en.md, long.md, subtitles.{vi,en}.srt.
# Chapters come from remotion/script.json + narration.json; photo credits from CREDITS.tsv limited to images used in Scenes.tsx/Thumb.tsx.
# Usage: python3 tools/make_meta.py [video-file]
import sys, json, re, subprocess, pathlib
root = pathlib.Path(__file__).resolve().parent.parent; r = root/"remotion"; md = root/"metadata"; drafts = root.parent
video = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else r/"out/dong-van-long-v1.mp4"
sc = json.loads((r/"script.json").read_text()); n = json.loads((r/"src/narration.json").read_text())
T = lambda s: round(s*30); st = []; b = 0
for s in n: st.append(b/30); b += T(s["duration"] + sc["extra"].get(str(s["id"]), 0))
EN_CH = ["Sea fossils on a mountain?", "A flower that is not a flower", "Three clues of an ancient sea", "What is limestone made of?", "Who counts a rock's age?", "How a sea floor climbed a mountain", "Rain carves the stone forest", "The survivor", "If you find a fossil"]
ts = lambda x: f"{int(x//60)}:{int(x%60):02d}"
ch_vi = "\n".join(f"{ts(st[c['from']-1])} {c['title']}" for c in sc["chapters"])
ch_en = "\n".join(f"{ts(st[c['from']-1])} {EN_CH[i]}" for i, c in enumerate(sc["chapters"]))
used = set(re.findall(r'img/([\w-]+)\.(?:jpg|png)', (r/"src/Scenes.tsx").read_text() + (r/"src/Thumb.tsx").read_text() + (r/"src/diagrams.tsx").read_text()))
rows = [l.split("\t") for l in (root/"CREDITS.tsv").read_text().splitlines()[1:]]
missing = used - {x[0] for x in rows}
assert not missing, missing
NAME = {"everest": "shrimpo1967 / Papa Lima Whiskey 2", "live-stalked": "NOAA Okeanos Explorer", "live-proisocrinus": "NOAA Photo Library", "karst-sinkhole": "BacLuong"}
short = lambda a: re.sub(r"\s*(from|at|via|\(https?:|https?:|\(talk\)|, edited).*$", "", a).strip() or "không rõ"
by = {}
for key, _f, lic, artist, _src in rows:
    if key in used and lic not in ("CC0", "Public domain"): by.setdefault(lic, [])
    if key in used and lic not in ("CC0", "Public domain") and NAME.get(key, short(artist)) not in by[lic]: by[lic].append(NAME.get(key, short(artist)))
cred = " · ".join(f"{', '.join(v)} ({k})" for k, v in by.items())
SRC = "https://vnexpress.net/vi-sao-cao-nguyen-da-dong-van-lai-co-hoa-thach-sinh-vat-day-bien-5152710.html"
vi = f"""Trên cao nguyên đá Đồng Văn, cao hơn 1.000 m và cách biển khoảng 300 km, người ta vừa tìm thấy hóa thạch của sinh vật… đáy biển. Chúng lên đó bằng cách nào? 🌊🏔️

Trong video này:
🌸 "Bông hoa đá" thật ra là huệ biển, một loài động vật họ hàng với sao biển và hải sâm (miệng và hậu môn nằm cạnh nhau, tiến hóa xin không bình luận).
🪨 Ba bằng chứng cho thấy Đồng Văn từng là một vùng biển nông và ấm.
💀 Đá vôi phần lớn làm từ xác sinh vật biển: có những ngọn núi về cơ bản là một nghĩa trang rất cũ.
⏳ Ai đếm tuổi của đá? Hóa thạch chỉ thị, răng nón vài mi-li-mét và "đồng hồ" uranium–chì trong tinh thể zircon.
🌏 Các mảng vỏ Trái Đất trôi chậm như móng tay mọc, nhưng đủ để đẩy đáy biển lên thành núi. Đỉnh Everest cũng là đá vôi biển!
🌧️ Nước mưa, một thứ axit rất yếu nhưng kiên nhẫn, tạc nên núi đá tai mèo.
🦑 Huệ biển sống sót qua cuộc đại tuyệt chủng lớn nhất và ngày nay vẫn còn khoảng 700 loài. Có loài còn biết bò.

{ch_vi}

👀 Gặp hóa thạch: chụp ảnh, báo ban quản lý, đừng cạy mang về.
💬 Bạn còn biết nơi nào ở Việt Nam có hóa thạch biển trên núi? Kể mình nghe ở phần bình luận!

Nguồn: VnExpress 07/12/2026, giải thích của TS Nguyễn Đức Phong (Viện Khoa học Địa chất và Khoáng sản): {SRC}
Kiến thức nền: Wikipedia (Crinoid, Conodont, Biostratigraphy, Uranium–lead dating, Plate tectonics, Mount Everest, Dong Van Karst Plateau Geopark).

#ĐồngVăn #HóaThạch #ĐịaChất #KhoaHọc

—
Ảnh Wikimedia Commons: {cred}. Các ảnh CC0/public domain: Gary Todd, Hoach Le Dinh, NOAA, Wilson44691, Magdaléna Kostková. Ảnh hóa thạch, huệ biển sống, zircon và Everest là ảnh minh họa, không phải mẫu ở Đồng Văn.
"""
en = f"""On Vietnam's Dong Van Karst Plateau, more than 1,000 m up and about 300 km from the coast, people just found fossils of... sea-floor creatures. How did they get up there? 🌊🏔️

In this video:
🌸 The "stone flowers" are sea lilies (crinoids): animals related to starfish and sea cucumbers.
🪨 Three clues that Dong Van was once a warm, shallow sea.
💀 Limestone is mostly made of dead sea creatures: some mountains are basically very old graveyards.
⏳ Who counts a rock's age? Index fossils, millimeter-sized conodont teeth and the uranium–lead "clock" in zircon crystals.
🌏 Tectonic plates drift as slowly as fingernails grow, yet that is enough to push a sea floor into mountains. The summit of Everest is marine limestone too!
🌧️ Rainwater, a very weak but patient acid, carved the jagged stone forest.
🦑 Sea lilies survived the greatest mass extinction and about 700 species are still alive today. Some can even crawl.

{ch_en}

👀 If you find a fossil: take a photo, tell the park management, don't pry it out.
💬 Do you know other places with sea fossils on mountains? Tell me in the comments!

Source: VnExpress, 7 Dec 2026, explanation by Dr. Nguyen Duc Phong (Vietnam Institute of Geosciences and Mineral Resources): {SRC}
Background: Wikipedia (Crinoid, Conodont, Biostratigraphy, Uranium–lead dating, Plate tectonics, Mount Everest, Dong Van Karst Plateau Geopark).

#DongVan #Fossils #Geology #Vietnam

—
Wikimedia Commons images: {cred}. CC0/public domain images: Gary Todd, Hoach Le Dinh, NOAA, Wilson44691, Magdaléna Kostková. Fossil, living crinoid, zircon and Everest photos are illustrations, not specimens from Dong Van.
"""
TITLE = "Vì sao trên núi đá Đồng Văn có hóa thạch đáy biển?"
ALT = ["Đồng Văn từng là đáy biển: bằng chứng nằm ngay trong đá", "Bông hoa đá 480 triệu năm trên cao nguyên Đồng Văn", "Núi đá Hà Giang từng nằm dưới đáy biển? Giải thích trong 5 phút"]
EN_TITLE = "Why Are There Sea-Floor Fossils on Vietnam's Dong Van Plateau?"
TAGS = ["Đồng Văn", "Hà Giang", "Tuyên Quang", "hóa thạch", "huệ biển", "địa chất", "đá vôi", "cao nguyên đá", "công viên địa chất", "kiến tạo mảng", "khoa học", "giải thích khoa học", "crinoid", "Dong Van fossils"]
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)]).decode())
(md/"description.txt").write_text(vi)
(md/"meta.json").write_text(json.dumps({"title": TITLE, "description": vi, "tags": TAGS, "categoryId": "27", "defaultLanguage": "vi", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True}, ensure_ascii=False, indent=1))
(md/"en.json").write_text(json.dumps({"title": EN_TITLE, "description": en}, ensure_ascii=False, indent=1))
(md/"en.md").write_text(f"# dong-van-long: English title + description\n\n## Title\n{EN_TITLE}\n\n## Description\n{en}")
alts = "\n".join(f"{i+2}. {t}" for i, t in enumerate(ALT))
(md/"long.md").write_text(f"""# Metadata Long Đồng Văn (nháp 2026-12-08, CHƯA đăng)

File: `{video}` (1920x1080, {int(dur//60)}:{dur%60:04.1f}, giọng VieNeu Thiện Minh 1,1x, nhạc "Did You Know?" (Flow Music, cùng bài với Short, ghép lặp), -14 LUFS).
Bản Long của Short đã đăng: https://youtube.com/shorts/82JUdIjf6M0

## Tiêu đề (chọn 1)
1. **{TITLE}** (khuyên dùng, {len(TITLE)} ký tự)
{alts}

EN: {EN_TITLE}

## Thumbnail (1280x720, chọn 1)
- A: `metadata/thumb-a.jpg` — núi ngập nước + "ĐÁY BIỂN TRÊN NÚI 1.000 M?"
- B: `metadata/thumb-b.jpg` — "HOA? / ĐỘNG VẬT!" chia đôi hóa thạch và huệ biển sống

## Chương
```
{ch_vi}
```

## Mô tả
`metadata/description.txt` (đã có chương + khối ghi công) · tiếng Anh: `metadata/en.md`, `metadata/en.json` · phụ đề: `metadata/subtitles.vi.srt`, `metadata/subtitles.en.srt`.

## Cài đặt khi đăng
- Nội dung thay đổi/tổng hợp: "Có" (giọng AI). Không dành cho trẻ em. Danh mục 27 (Giáo dục). Ngôn ngữ video: tiếng Việt.
- Thẻ: {', '.join(TAGS)}
- Màn hình kết thúc: 8 giây cuối có khung "Xem tiếp: bí ẩn 12.000 năm ở Tràng An" → gắn video TBH1 (`fI5H-h5sWSk` hoặc bản Long của nó) vào end screen.
- Gắn "Video liên quan" của Short `82JUdIjf6M0` trỏ về bản Long này.
""")
extra = json.dumps(sc["extra"])
for lang, tr in (("vi", []), ("en", [str(md/"en-phrases.json")])):
    subprocess.run(["python3", str(drafts/"tools/make_srt.py"), str(r), str(md/f"subtitles.{lang}.srt"), extra, *tr], check=True)
print("title", len(TITLE), "chars · desc", len(vi), "chars ·", round(dur, 1), "s")
