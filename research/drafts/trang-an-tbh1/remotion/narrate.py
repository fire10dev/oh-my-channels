# Per-scene narration (Thiện Minh) for the TBH1 Short with scripted pauses; writes wav per scene + timeline JSON with per-phrase timings.
import sys, json, re, pathlib
import numpy as np
from vieneu import Vieneu
root = pathlib.Path(sys.argv[1]); (root/"public/audio").mkdir(parents=True, exist_ok=True)
VOICE = "Thiện Minh"
SCENES = [
 "Mười hai nghìn năm trước, / trong một hang đá ở Tràng An, / một người đàn ông... // bị bắn vào cổ.",
 "Hung khí vẫn nằm ngay cạnh xương cổ: // một mũi nhọn bằng thạch anh, / dài chưa tới hai phân.",
 "Nạn nhân: / nam, khoảng ba mươi lăm tuổi, / cao chừng một mét bảy. // Ngoài vết thương này, / ông gần như hoàn toàn khỏe mạnh.",
 "Nhưng ông không chết ngay. // Chỗ xương gãy bị nhiễm trùng, / còn tạo thành khớp giả. // Nghĩa là ông đã sống thêm vài tháng.",
 "Mũi nhọn trúng đúng một chiếc xương sườn mọc ở cổ, / thứ chỉ khoảng một trên trăm, / đến một trên năm trăm người có.",
 "Bí ẩn lớn nhất là hung khí. // Trong sáu trăm mười lăm món đồ đá đào được ở hang, / không món nào giống nó.",
 "Giả thuyết một: / người lạ từ phương xa. // Kiểu mũi nhọn tí hon này, / mới chỉ thấy trên các hòn đảo của Indonesia, / cách Tràng An hơn hai nghìn cây số.",
 "Giả thuyết hai: / nó là hàng trao đổi, / có thể đã qua nhiều tay mới tới Tràng An.",
 "Giả thuyết ba: / người ở đây cũng biết làm, / chỉ là chưa ai để ý. // Mái đá Ngườm, cách Hà Nội khoảng trăm cây số, / có rất nhiều mảnh đá nhỏ cùng thời.",
 "Hay chỉ là tai nạn khi đi săn? // Các nhà khoa học nghiêng về xung đột giữa người với người, / nhưng chưa thể chắc chắn.",
 "Ông được chôn co người, / có thể bị buộc chặt, / mặt úp xuống đất. // Theo bạn, / ai đã bắn ông?",
]
# Spoken spelling for foreign names; captions keep the original text.
SAY = {"Alor": "A lo", "Kalimantan": "Ca li man tan", "Sulawesi": "Xu la uê xi"}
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
