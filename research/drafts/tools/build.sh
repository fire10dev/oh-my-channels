#!/bin/bash
# Render one draft Short: tools/build.sh <slug> [version] → remotion/out/<slug>-raw.mp4 + <slug>-v<N>.mp4 (-14 LUFS) + contact sheet of one late frame per scene.
set -e
slug=$1; v=${2:-1}; here=$(cd "$(dirname "$0")" && pwd); r="$here/../$slug/remotion"; cd "$r"
npx tsc --noEmit
npx remotion render src/index.ts Short "out/$slug-raw.mp4" --log=error --concurrency=6 >/dev/null
ffmpeg -v error -y -i "out/$slug-raw.mp4" -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -ar 48000 "out/$slug-v$v.mp4"
python3 "$here/frames.py" "$r" "out/$slug-v$v.mp4" "out/sheet-v$v"
ffmpeg -hide_banner -nostats -i "out/$slug-v$v.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|Peak:" | tail -2
ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$slug-v$v.mp4"
