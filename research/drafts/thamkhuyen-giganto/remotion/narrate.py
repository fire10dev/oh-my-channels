# Per-scene narration (Thiện Minh) for the Thẩm Khuyên / Gigantopithecus Short with scripted pauses; writes wav per scene + timeline JSON with per-phrase timings.
import sys, json, re, pathlib
import numpy as np
from vieneu import Vieneu
root = pathlib.Path(sys.argv[1]); (root/"public/audio").mkdir(parents=True, exist_ok=True)
VOICE = "Thiện Minh"
SCENES = [
 "Việt Nam từng có một loài vượn khổng lồ, / cao khoảng ba mét, / to hơn cả khỉ đột.",
 "Hang Thẩm Khuyên, Lạng Sơn. // Giữa những năm sáu mươi, / các nhà khảo cổ đào được những chiếc răng khổng lồ.",
 "Đó là răng của Gigantopithecus, / loài linh trưởng lớn nhất từng sống trên Trái Đất, / nặng tới hai, ba trăm ký.",
 "Nằm lẫn bên cạnh, / là răng của người đứng thẳng, / một loài người cổ. // Nghĩa là gần năm trăm nghìn năm trước, / người và vượn khổng lồ đã sống cùng thời.",
 "Kỳ lạ là: / gần một trăm năm tìm kiếm, / cả thế giới chỉ có khoảng hai nghìn chiếc răng, / và bốn cái hàm. // Chưa ai thấy một khúc xương thân nào.",
 "Chiếc răng đầu tiên, / lại được tìm thấy trong một tiệm thuốc ở Hồng Kông, / bán dưới cái tên... // răng rồng.",
 "Protein trong men răng tiết lộ: / họ hàng gần nhất của nó, / là đười ươi.",
 "Vậy vì sao nó biến mất? // Khoảng ba trăm nghìn năm trước, / khí hậu thay đổi theo mùa rõ rệt, / rừng thưa dần, / trái cây ít đi.",
 "Đười ươi nhỏ hơn, / leo trèo giỏi, / nên thích nghi được. // Còn vượn khổng lồ quá to, / chỉ sống dưới đất, / và dần dần tuyệt chủng.",
 "Có người còn đồn, / Người Tuyết chính là hậu duệ của nó. // Nhưng tới nay, / chưa có bằng chứng nào.",
 "Nếu nó còn sống đến hôm nay, / bạn có dám vào rừng một mình không?",
]
# Spoken spelling for foreign names; captions keep the original text.
SAY = {"Gigantopithecus": "Ghi găng tô pi thê cút"}
GAP = {"/": 0.30, "//": 0.80, "end": 0.45}
v = Vieneu(); sr = v.sample_rate
def say(t):
    for k, w in SAY.items(): t = t.replace(k, w)
    return t
def trim(a, thr=0.01):
    i = np.where(np.abs(a) > thr)[0]
    return a if len(i) == 0 else a[max(i[0]-int(.02*sr), 0): i[-1]+int(.06*sr)]
lead = np.zeros(int(0.15*sr), dtype=np.float32)
ONLY = {int(x) for x in sys.argv[2:]}
prev = json.loads((root/"src/narration.orig.json").read_text()) if ONLY else []
out = []
for n, s in enumerate(SCENES, 1):
    if ONLY and n not in ONLY:
        out.append(prev[n-1]); continue
    toks = re.split(r"\s*(//|/)\s*", s); parts = [lead]; t = len(lead)/sr; phrases = []
    for i in range(0, len(toks), 2):
        txt = toks[i].strip(); g = GAP[toks[i+1] if i+1 < len(toks) else "end"]
        a = trim(np.asarray(v.infer(say(txt), voice=VOICE, temperature=0.5), dtype=np.float32).reshape(-1))
        phrases.append({"text": txt.rstrip("."), "start": round(t, 3), "end": round(t+len(a)/sr, 3)})
        parts += [a, np.zeros(int(g*sr), dtype=np.float32)]; t += len(a)/sr + g
    audio = np.concatenate(parts); f = f"audio/s{n:02d}.wav"
    v.save(audio, str(root/"public/audio/orig"/f"s{n:02d}.wav"))
    out.append({"id": n, "audio": f, "duration": round(len(audio)/sr, 3), "phrases": phrases})
    print(n, round(len(audio)/sr, 2), flush=True)
(root/"src/narration.orig.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
print("total", round(sum(o["duration"] for o in out), 2))
