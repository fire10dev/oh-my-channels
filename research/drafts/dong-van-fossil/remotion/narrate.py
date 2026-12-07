# Per-scene narration (Thiện Minh) with scripted pauses; writes wav per scene + timeline JSON with per-phrase timings.
import sys, json, re, pathlib
import numpy as np
from vieneu import Vieneu
root = pathlib.Path(sys.argv[1]); (root/"public/audio").mkdir(parents=True, exist_ok=True)
VOICE = "Thiện Minh"
SCENES = [
 "Trên cao nguyên đá Đồng Văn, / cao hơn một nghìn mét, / người ta vừa tìm thấy... // những bông hoa bằng đá.",
 "Nhưng đó không phải hoa. // Đó là huệ biển, / một loài động vật sống dưới đáy biển, / họ hàng với sao biển.",
 "Vậy sinh vật biển, / làm gì ở trên núi?",
 "Vì hàng trăm triệu năm trước, / nơi đây là một vùng biển nông và ấm.",
 "San hô, tảo vôi, huệ biển chết đi, / lắng xuống đáy, / bị nén từng lớp, / từng lớp, / thành đá vôi.",
 "Rồi các mảng vỏ Trái Đất xô ép nhau, / uốn cong, / và đẩy cả đáy biển lên thành núi.",
 "Nước mưa hòa tan đá vôi suốt hàng triệu năm, / tạc nên những dãy núi đá tai mèo ta thấy hôm nay.",
 "Điều bất ngờ là: // huệ biển vẫn còn sống đến ngày nay, / dưới đáy biển sâu.",
 "Các nhà khoa học vẫn đang phân tích để xác nhận. // Nếu gặp hóa thạch, / hãy chụp ảnh và báo cho ban quản lý, / đừng cạy mang về.",
 "Bạn còn biết nơi nào ở Việt Nam, / có hóa thạch biển trên núi?",
]
GAP = {"/": 0.30, "//": 0.80, "end": 0.45}
v = Vieneu(); sr = v.sample_rate
def trim(a, thr=0.01):
    i = np.where(np.abs(a) > thr)[0]
    return a if len(i) == 0 else a[max(i[0]-int(.02*sr), 0): i[-1]+int(.06*sr)]
lead = np.zeros(int(0.15*sr), dtype=np.float32)
out = []
for n, s in enumerate(SCENES, 1):
    toks = re.split(r"\s*(//|/)\s*", s); parts = [lead]; t = len(lead)/sr; phrases = []
    for i in range(0, len(toks), 2):
        txt = toks[i].strip(); g = GAP[toks[i+1] if i+1 < len(toks) else "end"]
        a = trim(np.asarray(v.infer(txt, voice=VOICE, temperature=0.5), dtype=np.float32).reshape(-1))
        phrases.append({"text": txt.rstrip("."), "start": round(t, 3), "end": round(t+len(a)/sr, 3)})
        parts += [a, np.zeros(int(g*sr), dtype=np.float32)]; t += len(a)/sr + g
    audio = np.concatenate(parts); f = f"audio/s{n:02d}.wav"
    v.save(audio, str(root/"public"/f))
    out.append({"id": n, "audio": f, "duration": round(len(audio)/sr, 3), "phrases": phrases})
    print(n, round(len(audio)/sr, 2), flush=True)
(root/"src/narration.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
print("total", round(sum(o["duration"] for o in out), 2))
