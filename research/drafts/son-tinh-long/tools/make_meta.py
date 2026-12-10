# Build metadata/ for the Long "Phiên tòa khoa học: Sơn Tinh – Thủy Tinh": description.txt, meta.json, en.json, en.md, long.md, subtitles.{vi,en}.srt.
# Chapters come from remotion/script.json + narration.json; photo credits from CREDITS.tsv limited to images used in Scenes.tsx/Thumb.tsx.
# Usage: python3 tools/make_meta.py [video-file]
import sys, json, re, subprocess, pathlib
root = pathlib.Path(__file__).resolve().parent.parent; r = root/"remotion"; md = root/"metadata"
video = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else r/"out/son-tinh-v1.mp4"
sc = json.loads((r/"script.json").read_text()); n = json.loads((r/"src/narration.json").read_text())
SKIP = set(sc.get("skip", []))
T = lambda s: round(s*30); st = []; b = 0
for s in n: st.append(b/30); b += 0 if s["id"] in SKIP else T(s["duration"] + sc["extra"].get(str(s["id"]), 0))
EN_CH = ["The legend goes on trial", "Statement 1: Floods every year", "Statement 2: Moving hills and mountains", "Statement 3: The mountain rises with the water", "Statement 4: Nine-tusked elephant, nine-spurred rooster", "Statement 5: Land laid down by the river", "Verdict"]
ts = lambda x: f"{int(x//60)}:{int(x%60):02d}"
ch_vi = "\n".join(f"{ts(st[c['from']-1])} {c['title']}" for c in sc["chapters"])
ch_en = "\n".join(f"{ts(st[c['from']-1])} {EN_CH[i]}" for i, c in enumerate(sc["chapters"]))
used = set(re.findall(r'img/([\w-]+)\.(?:jpg|png|webp)', (r/"src/Scenes.tsx").read_text() + (r/"src/Thumb.tsx").read_text()))
rows = [l.split("\t") for l in (root/"CREDITS.tsv").read_text().splitlines()[1:]]
missing = used - {x[0] for x in rows}
assert not missing, missing
NAME = {"bavi-peak": "Bem photography", "bavi-fog": "Tycho (shansov.net)", "tusker": "Timothy A. Gonsalves", "longbien": "David McKelvey", "junglefowl": "Lip Kee",
        "s01-earth-blue-marble": "NASA", "iss-vn": "NASA JSC", "iss-vn2": "NASA JSC", "dike-hong": "Newone (vi.wikipedia)"}
by = {}
for key, _f, lic, artist, *_ in rows:
    if key in used and lic.startswith("CC BY"):
        nm = NAME.get(key, artist.strip())
        if nm not in by.setdefault(lic, []): by[lic].append(nm)
cred = " · ".join(f"{', '.join(v)} ({k})" for k, v in by.items())
free_s = ", ".join(sorted({NAME.get(k, a.strip()) for k, _f, lic, a, *_ in rows if k in used and lic in ("CC0", "Public domain")}))
SRC_VI = """- Lưu lượng sông Hồng theo tháng, phù sa, 26 trận lũ lớn từ 1901, lũ 1971: Wikipedia tiếng Việt "Sông Hồng", "Đê sông Hồng"
- Lượng mưa Hà Nội (trạm Láng): Wikipedia tiếng Anh "Hanoi" (Viện Khoa học Công nghệ Xây dựng)
- Tốc độ nước dâng lũ 1971 (4–9 cm/giờ): Sage Encyclopedia of Disaster Relief, mục "Hanoi flood 1971"
- Đê Cơ Xá 1108, đê nhà Trần 1248, quan Hà đê: Wikipedia "Đê sông Hồng"; Đại Việt sử ký toàn thư (qua znews.vn)
- Ba Vì, đỉnh Vua 1.296 m: Wikipedia "Dãy núi Ba Vì"; đá ba dan hệ tầng Viên Nam (~257–270 triệu năm): Vietnam Geolex (vietlex.geolex.org)
- Himalaya cao thêm ~1 cm/năm: USGS "The Himalayas: Two continents collide"
- Voi châu Á: Wikipedia "Asian elephant"; gà nhà và gà rừng, Ban Non Wat ~3.250 năm: Wikipedia "Chicken" (Peters, Larson và cộng sự); văn hóa Đông Sơn: Wikipedia "Đông Sơn culture"
- Biển tiến Holocen, Hà Nội chìm ~10.000–4.000 năm trước: Wikipedia "Hanoi"; Tanabe và cộng sự 2006, Sedimentary Geology 187, doi:10.1016/j.sedgeo.2005.12.004
- Phù sa qua Sơn Tây 119 → 46 triệu tấn/năm sau đập Hòa Bình: Vinh và cộng sự 2014, HESS 18:3987, doi:10.5194/hess-18-3987-2014
- Đồng bằng ~15.000 km²: Wikipedia "Red River Delta"; bãi bồi Kim Sơn 80–100 m/năm: báo Nhân Dân, Viện Khoa học Thủy lợi Việt Nam (vawr.org.vn)
- Truyện chép trong Việt điện u linh tập, Lĩnh Nam chích quái: Wikipedia "Sơn Tinh – Thủy Tinh"
"""
SRC_EN = """- Red River monthly discharge, sediment, 26 major floods since 1901, the 1971 flood: Vietnamese Wikipedia "Sông Hồng", "Đê sông Hồng"
- Hanoi rainfall (Láng station): English Wikipedia "Hanoi"
- 1971 flood rising 4–9 cm/hour: Sage Encyclopedia of Disaster Relief, "Hanoi flood 1971"
- Cơ Xá dike 1108, Trần dikes 1248, dike officials: Wikipedia "Đê sông Hồng"; Đại Việt sử ký toàn thư (via znews.vn)
- Ba Vì, King Peak 1,296 m: Wikipedia "Dãy núi Ba Vì"; Viên Nam Formation basalt (~257–270 Ma): Vietnam Geolex
- Himalaya rising ~1 cm/yr: USGS "The Himalayas: Two continents collide"
- Asian elephant: Wikipedia; chicken domestication, Ban Non Wat ~3,250 years: Wikipedia "Chicken"; Đông Sơn culture: Wikipedia
- Holocene sea-level highstand, Hanoi underwater ~10,000–4,000 years ago: Wikipedia "Hanoi"; Tanabe et al. 2006, Sedimentary Geology 187, doi:10.1016/j.sedgeo.2005.12.004
- Sediment at Sơn Tây 119 → 46 Mt/yr after the Hòa Bình dam: Vinh et al. 2014, HESS 18:3987, doi:10.5194/hess-18-3987-2014
- Delta ~15,000 km²: Wikipedia "Red River Delta"; Kim Sơn mudflats 80–100 m/yr: Nhân Dân newspaper, Vietnam Academy for Water Resources
- The legend's earliest written versions (Việt điện u linh tập, Lĩnh Nam chích quái): Wikipedia "Sơn Tinh – Thủy Tinh"
"""
vi = f"""Sơn Tinh – Thủy Tinh bị đưa ra tòa khoa học (cho vui)! ⚖️ Năm lời khai của truyền thuyết đứng trước bằng chứng: lũ sông Hồng, đê nhà Lý – Trần, đá núi Ba Vì, voi chín ngà gà chín cựa, và đồng bằng do phù sa bồi. Mỗi lời khai nhận một con dấu ĐÚNG, SAI hoặc ĐÚNG MỘT NỬA.

Cú lật cuối phiên: Thủy Tinh thua trận, nhưng lại là "nhà thầu" xây nên cả đồng bằng sông Hồng.

{ch_vi}

💬 Truyền thuyết nào nên ra tòa tiếp? Viết vào bình luận nhé.

Nguồn số liệu:
{SRC_VI}Phép so sánh "nước nhanh hơn núi hàng chục nghìn lần" (≈5 cm/giờ so với ≈1 cm/năm) và "đỉnh núi cao gấp ~90 lần mực lũ" do kênh tự tính (hai mốc đo khác nhau). Cách hiểu "số chín = quý hiếm" là diễn giải của kênh.

#SơnTinhThủyTinh #SôngHồng #KhoaHọc #TruyềnThuyết #MINDTOBURN

—
Ghi công hình ảnh (Wikimedia Commons): {cred}. Ảnh CC0/public domain: {free_s}. Ảnh đường đê là đê sông Cầu (Thái Nguyên), chỉ để minh họa; đường bờ biển cổ trên bản đồ là hình vẽ ước lượng; sơ đồ và biểu đồ là đơn giản hóa.
Nhạc: "Cave Cold Case" (đoạn mở đầu) và "Did You Know?" (Flow Music). Giọng đọc: giọng tổng hợp AI.
"""
en = f"""The Vietnamese legend of the Mountain God (Sơn Tinh) and the Water God (Thủy Tinh) goes on trial in a (just-for-fun) science court! ⚖️ Five statements from the legend face the evidence: Red River floods, the Lý–Trần dynasty dikes, the rocks of Mount Ba Vì, the nine-tusked elephant and nine-spurred rooster, and the delta built by silt. Each gets a stamp: TRUE, FALSE or HALF TRUE.

The twist: the Water God loses every battle, yet he is the "contractor" who built the whole Red River Delta.

{ch_en}

💬 Which legend should stand trial next? Tell us in the comments.

Sources:
{SRC_EN}"Tens of thousands of times faster" (≈5 cm/hour vs ≈1 cm/year) and "the peak is ~90× the flood level" are our own calculations (different reference levels). Reading "nine" as "priceless" is our interpretation.

#Vietnam #RedRiver #Science #Legend #MINDTOBURN

—
Image credits (Wikimedia Commons): {cred}. CC0/public domain images: {free_s}. The dike-road photo shows a Cầu River dike (Thái Nguyên), for illustration only; the ancient shoreline on the map is a rough drawing; diagrams and charts are simplified.
Music: "Cave Cold Case" (opening) and "Did You Know?" (Flow Music). Narration: AI synthetic voice.
"""
TITLE = "Sơn Tinh – Thủy Tinh ra tòa khoa học: truyền thuyết khai thật được bao nhiêu?"
ALT = ["Thủy Tinh thua mọi trận, nhưng lại xây nên đồng bằng sông Hồng?", "Biển từng tràn tới Hà Nội? Kiểm chứng truyền thuyết Sơn Tinh – Thủy Tinh", "Voi chín ngà, gà chín cựa có thật không? Phiên tòa Sơn Tinh – Thủy Tinh"]
EN_TITLE = "The Mountain God vs the Water God on Trial: How True Is Vietnam's Flood Legend?"
TAGS = ["Sơn Tinh Thủy Tinh", "truyền thuyết", "sông Hồng", "lũ lụt", "đê sông Hồng", "núi Ba Vì", "đồng bằng sông Hồng", "phù sa", "voi chín ngà", "kiểm chứng", "khoa học", "lịch sử Việt Nam", "MINDTOBURN"]
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(video)]).decode())
assert len(TITLE) <= 100 and len(EN_TITLE) <= 100 and len(vi) < 5000 and len(en) < 5000, (len(TITLE), len(EN_TITLE), len(vi), len(en))
(md/"description.txt").write_text(vi)
(md/"meta.json").write_text(json.dumps({"title": TITLE, "description": vi, "tags": TAGS, "categoryId": "27", "defaultLanguage": "vi", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True}, ensure_ascii=False, indent=1))
(md/"en.json").write_text(json.dumps({"title": EN_TITLE, "description": en}, ensure_ascii=False, indent=1))
(md/"en.md").write_text(f"# son-tinh-long: English title + description\n\n## Title\n{EN_TITLE}\n\n## Description\n{en}")
alts = "\n".join(f"{i+2}. {t}" for i, t in enumerate(ALT))
(md/"long.md").write_text(f"""# Metadata Long "Phiên tòa khoa học: Sơn Tinh – Thủy Tinh" (v1 2026-12-10)

File: `{video}` (1920x1080, {int(dur//60)}:{dur%60:04.1f}, giọng VieNeu Thiện Minh 1,1x, nhạc "Cave Cold Case" (hook) + "Did You Know?" (Flow Music), -14 LUFS).
Kịch bản + nguồn: `plan.md` · ghi công: `CREDITS.tsv`.

## Tiêu đề (chọn 1)
1. **{TITLE}** (đang dùng, {len(TITLE)} ký tự)
{alts}

EN: {EN_TITLE}

## Thumbnail (1280x720, chọn 1)
- A: `metadata/thumb-a.jpg` — "Đưa truyền thuyết ra tòa · SƠN TINH vs THỦY TINH" + 3 con dấu, nền Hà Nội – Ba Vì
- B: `metadata/thumb-b.jpg` — "Biển từng tràn tới tận HÀ NỘI?" + bản đồ biển cổ (minh họa) + dấu ĐÚNG

## Chương
```
{ch_vi}
```

## Mô tả
`metadata/description.txt` · tiếng Anh: `metadata/en.md`, `metadata/en.json` · phụ đề: `metadata/subtitles.vi.srt`, `metadata/subtitles.en.srt`.

## Cài đặt khi đăng
- Nội dung tổng hợp: "Có" (giọng AI). Không dành cho trẻ em. Danh mục 27 (Giáo dục). Ngôn ngữ: tiếng Việt.
- Thẻ: {', '.join(TAGS)}
""")
en_tr = json.loads((md/"en-phrases.json").read_text())
srt_ts = lambda t: f"{int(t//3600):02d}:{int(t%3600//60):02d}:{int(t%60):02d},{min(999, int(round(t%1*1000))):03d}"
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
print("title", len(TITLE), "chars · desc vi", len(vi), "en", len(en), "·", round(dur, 1), "s")
