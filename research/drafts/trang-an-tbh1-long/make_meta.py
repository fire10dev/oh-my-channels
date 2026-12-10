# Build metadata/ for the TBH1 Long: description with chapters, meta.json, en.json, en.md, long.md, SRT vi/en. Usage: make_meta.py <final-mp4>
import sys, json, subprocess, pathlib
root = pathlib.Path(__file__).resolve().parent; md = root/"metadata"; r = root/"remotion"
cfg = json.loads((r/"script.json").read_text()); n = json.loads((r/"src/narration.json").read_text())
T = lambda s: round(s*30); starts = []; base = 0
for s in n: starts.append(base/30); base += T(s["duration"] + cfg["extra"].get(str(s["id"]), 0))
ts = lambda t: f"{int(t//60)}:{int(t%60):02d}"
EN_CH = ["Opening the file", "The scene", "The victim", "The wound", "The weapon", "Three lines of inquiry", "His world", "Verdict?"]
VI_CH = ["Mở hồ sơ: một bộ xương và một mũi nhọn", "Hiện trường: hang Thung Bình 1", "Nạn nhân là ai? Tuổi, giới tính, chiều cao", "Vết thương: chiếc xương sườn mọc ở cổ", "Hung khí: mảnh thạch anh 0,4 gam", "Ba hướng điều tra: nó từ đâu tới?", "Tràng An 12.000 năm trước", "Án mạng hay tai nạn?"]
chap = lambda names: "\n".join(f"{ts(starts[c['from']-1])} {names[i]}" for i, c in enumerate(cfg["chapters"]))
SRC = "Stimpson và cộng sự (2025), TBH1: 12 000-year-old human skeleton and projectile point…, Proceedings of the Royal Society B 292: 20251819, doi.org/10.1098/rspb.2025.1819 (CC BY 4.0)."
CRED_VI = "Hình trong bài báo: Stimpson và cộng sự 2025 (CC BY 4.0, có cắt cúp). Ảnh Wikimedia Commons: Jakub Hałun (CC BY 4.0) · H. Zell (CC BY-SA 3.0) · Kris Martyn (CC BY-SA 4.0) · Pekachu (CC BY-SA 4.0) · James St. John (CC BY 2.0) · Uwe Dedering, Vietnam location map (CC BY-SA 3.0) · Gary Todd (CC0) · NASA Earth Observatory, Southeast Asia location map, Popular Science Monthly 1884 (phạm vi công cộng). Ảnh vi thạch khí ở Israel và Nhật, vỏ ốc, vịnh Hạ Long và hình giải phẫu là ảnh minh họa, không phải hiện vật Tràng An."
CRED_EN = CRED_VI.replace("Hình trong bài báo: Stimpson và cộng sự 2025 (CC BY 4.0, có cắt cúp). Ảnh Wikimedia Commons:", "Paper figures: Stimpson et al. 2025 (CC BY 4.0, cropped). Wikimedia Commons images:").replace("(phạm vi công cộng)", "(public domain)").replace("Ảnh vi thạch khí ở Israel và Nhật, vỏ ốc, vịnh Hạ Long và hình giải phẫu là ảnh minh họa, không phải hiện vật Tràng An.", "Photos of microliths from Israel and Japan, snail shells, Ha Long Bay and the anatomy plate are illustrations, not Trang An finds.")
TITLE = "Vụ án mạng 12.000 năm ở Tràng An? Khám nghiệm bộ xương TBH1"
ALT = ["Hồ sơ TBH1: người đàn ông bị bắn vào cổ ở Tràng An 12.000 năm trước", "Mũi thạch anh 0,4 gam và cái chết 12.000 năm trước ở Tràng An", "Ai đã bắn người Tràng An 12.000 năm trước? Phá án bằng một bộ xương"]
vi = f"""12.000 năm trước, một người đàn ông ở Tràng An bị một mũi nhọn găm vào cổ. Không nhân chứng, không camera, chỉ có một bộ xương… và các nhà khoa học vẫn "khám nghiệm" được gần hết 🔍🦴

{chap(VI_CH)}

🦴 Bộ xương TBH1 nằm trong hang Thung Bình 1 (quần thể Tràng An, Ninh Bình), khai quật từ 12/2017 đến 4/2018, tuổi 12.500–12.000 năm.
🧑 Nam, khoảng 35 tuổi, cao chừng 1,7 m, gần như không bệnh tật. Tuổi đọc từ răng khôn, xương đòn và các đường khớp sọ.
🪨 Hộp sọ vỡ không phải do bị đánh: một tảng đá từ trần hang đã rơi xuống đúng chỗ đó.
🎯 Vết thương thật nằm ở xương sườn cổ, chiếc xương thừa mà chỉ 0,2–1% dân số có. Chỗ gãy nhiễm trùng và thành khớp giả, nghĩa là ông sống thêm có lẽ vài tháng.
💎 Hung khí: mảnh thạch anh sữa dài 18,28 mm, nặng 0,4 g. Trong 615 đồ đá của hang không món nào cùng kiểu, nên bài báo gọi nó là "ngoại lai".
🗺️ Kiểu mũi nhọn tí hon này mới chỉ thấy ở các đảo Indonesia (Borneo, Sulawesi, Alor), cách Tràng An hơn 2.000 km. Nhưng mái đá Ngườm (Thái Nguyên) cũng có nhiều mảnh tước nhỏ cùng thời.
🌊 Khi đó mực biển thấp hơn hôm nay khoảng 50–60 m; phải vài nghìn năm sau biển mới tràn vào Tràng An.
⚖️ Nhóm nghiên cứu cho rằng đây có lẽ là dấu vết xung đột giữa người với người sớm nhất ở Đông Nam Á lục địa. Chỉ là "có lẽ": chưa ai kết luận đây là án mạng.

💬 Theo bạn, mũi thạch anh ấy từ đâu tới: người lạ, hàng trao đổi, hay chính người trong vùng? Bình luận giả thuyết của bạn!

Nguồn: {SRC} Mực biển: Lambeck và cộng sự 2014 (PNAS); biển tràn vào Tràng An: Kahlert và cộng sự 2021. Giả thuyết "hàng trao đổi" và khả năng tai nạn đi săn là suy luận của kênh, bài báo không viết.

#TràngAn #KhảoCổ #NinhBình #BíẨn

—
{CRED_VI}
"""
EN_TITLE = "A 12,000-Year-Old Murder in Trang An? Autopsy of the TBH1 Skeleton"
en = f"""12,000 years ago, a man in Trang An, Vietnam, was struck in the neck by a tiny stone point. No witnesses, no cameras, just one skeleton… and scientists still managed a near-complete "autopsy" 🔍🦴

{chap(EN_CH)}

🦴 The TBH1 skeleton was found in Thung Binh 1 cave (Trang An Landscape Complex, Ninh Binh), excavated Dec 2017 – Apr 2018 and dated to 12,500–12,000 years ago.
🧑 Male, about 35 years old, roughly 1.7 m tall, almost no signs of disease. Age was read from wisdom teeth, the collarbone and the skull sutures.
🪨 The crushed skull was not a blow to the head: a rock fell from the cave roof onto that exact spot.
🎯 The real wound is on a cervical rib, an extra rib only 0.2–1% of people have. The break got infected and formed a false joint, so he probably survived for a few months.
💎 The weapon: a milky quartz point 18.28 mm long, weighing 0.4 g. None of the cave's 615 stone tools was made this way, so the paper calls it "exotic".
🗺️ Tiny points like this have so far only turned up on Indonesian islands (Borneo, Sulawesi, Alor), more than 2,000 km away. But Nguom rock shelter in northern Vietnam also has many small flakes of the same age.
🌊 Sea level was about 50–60 m lower then; the sea only flooded Trang An a few thousand years later.
⚖️ The researchers think this is probably the earliest trace of conflict between people in mainland Southeast Asia. Only "probably": nobody has ruled it a murder.

💬 Where do you think the quartz point came from: strangers, trade, or the locals themselves? Share your theory in the comments!

Source: Stimpson et al. (2025), Proceedings of the Royal Society B 292: 20251819, doi.org/10.1098/rspb.2025.1819 (CC BY 4.0). Sea level: Lambeck et al. 2014 (PNAS); flooding of Trang An: Kahlert et al. 2021. The "traded goods" theory and the hunting-accident possibility are this channel's own inference, not the paper's.

#TrangAn #Archaeology #Vietnam #Mystery

—
{CRED_EN}
"""
tags = ["Tràng An", "Ninh Bình", "khảo cổ", "khảo cổ học Việt Nam", "án mạng", "bí ẩn", "thời tiền sử", "Thung Bình", "TBH1", "pháp y", "khoa học", "lịch sử Việt Nam", "thợ săn hái lượm", "vi thạch khí"]
mp4 = pathlib.Path(sys.argv[1]); dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)]).decode())
(md/"description.txt").write_text(vi)
(md/"meta.json").write_text(json.dumps({"title": TITLE, "description": vi, "tags": tags, "categoryId": "27", "defaultLanguage": "vi", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True}, ensure_ascii=False, indent=1))
(md/"en.json").write_text(json.dumps({"title": EN_TITLE, "description": en}, ensure_ascii=False, indent=1))
(md/"en.md").write_text(f"# TBH1 Long: English title + description\n\n## Title\n{EN_TITLE}\n\n## Description\n{en}")
alts = "\n".join(f"{i+2}. {t}" for i, t in enumerate(ALT))
(md/"long.md").write_text(f"""# Metadata Long TBH1 Tràng An (nháp 2026-12-08, CHƯA ĐĂNG)

File: `{mp4}` (1920x1080, {int(dur//60)}:{int(dur%60):02d}, giọng VieNeu Thiện Minh 1.1x, nhạc "Cave Cold Case" (Flow Music) ghép vòng, -14 LUFS).
Short gốc: https://youtube.com/shorts/fI5H-h5sWSk

## Tiêu đề (chọn 1)
1. **{TITLE}** (khuyên dùng, {len(TITLE)} ký tự)
{alts}

## Thumbnail (1280x720)
- A: `metadata/thumb-A.jpg` (hộp sọ + mũi nhọn, "12.000 NĂM · AI BẮN ÔNG?")
- B: `metadata/thumb-B.jpg` (bảng tang vật, "HUNG KHÍ 18 MM")

## Chương
{chap(VI_CH)}

## Mô tả
`metadata/description.txt` · tiếng Anh: `metadata/en.md`, `metadata/en.json` · phụ đề: `metadata/subtitles.vi.srt`, `metadata/subtitles.en.srt`.

## Cài đặt khi đăng
- Nội dung thay đổi/tổng hợp: "Có" (giọng AI). Không dành cho trẻ em. Danh mục 27 (Giáo dục). Ngôn ngữ: tiếng Việt.
- Thẻ: {', '.join(tags)}
- Màn hình kết: gắn Short gốc và Long Đồng Văn.
""")
extra = json.dumps(cfg["extra"]); tools = root.parent/"tools"
for lang, tr in (("vi", []), ("en", [str(md/"en-phrases.json")])):
    subprocess.run(["python3", str(tools/"make_srt.py"), str(r), str(md/f"subtitles.{lang}.srt"), extra, *tr], check=True)
p = md/"subtitles.vi.srt"; p.write_text(p.read_text().replace("A-D-N", "ADN"))
print("title", len(TITLE), "desc", len(vi), "en desc", len(en), "dur", round(dur, 1)); print(chap(VI_CH))
