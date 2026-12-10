# Speed narration 1.1x (pitch kept): public/audio/orig/sNN.wav -> public/audio/sNN.wav, narration.orig.json -> narration.json.
import json, subprocess, pathlib
root = pathlib.Path(__file__).parent; K = 1.1
n = json.loads((root/"src/narration.orig.json").read_text())
for s in n:
    name = pathlib.Path(s["audio"]).name
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(root/"public/audio/orig"/name), "-filter:a", f"atempo={K}", str(root/"public/audio"/name)], check=True)
    s["duration"] = round(float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(root/"public/audio"/name)]).decode()), 3)
    for p in s["phrases"]: p["start"] = round(p["start"]/K, 3); p["end"] = round(p["end"]/K, 3)
(root/"src/narration.json").write_text(json.dumps(n, ensure_ascii=False, indent=1))
print("total", round(sum(s["duration"] for s in n), 2))
