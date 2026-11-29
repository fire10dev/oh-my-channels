#!/bin/zsh
# Gom nhạc ACE-Step đã chọn → out/bb-audio/vNN.wav (chuẩn hoá −14 LUFS) + src/bb/durations.json
cd "$(dirname $0)/.."
mkdir -p out/bb-audio; ln -sfn ../out/bb-audio public/bb; ln -sfn ../out/mascot/sprites public/sprites
for d in out/music/ace-v*; do
  k=${d##*-}; src=$(ls $d/*.wav | sort | head -1)
  [ "$k" = "v01" ] && src=$(ls $d/*_a_*.wav)
  [ -f out/bb-audio/$k.wav ] && [ out/bb-audio/$k.wav -nt $src ] && continue
  ffmpeg -loglevel error -y -i $src -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 out/bb-audio/$k.wav
done
python3 - <<'PY'
import json, subprocess, glob, os
d = {}
for f in sorted(glob.glob("out/bb-audio/v*.wav")):
    s = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]))
    d[os.path.basename(f)[:-4]] = round(s, 2)
json.dump(d, open("src/bb/durations.json", "w"), indent=1); print(d)
PY
