#!/bin/zsh
# finish_p01v4_short.sh SH3 slug "Tiêu đề" — render P01V4-SHn 1080×1920 → loudnorm 2 pass (-14 LUFS, TP -2 vì AAC đẩy đỉnh lên ~0.1) → YT Hub ready
set -e
SH=$1; SLUG=$2; TITLE=$3; ROOT=${0:A:h:h}; OUT=$ROOT/video/out
D=$OUT/p01v4-${SH:l}-draft.mp4; F=$OUT/P01V4-$SH-$SLUG-final.mp4
cd $ROOT/video && npx remotion render src/index.tsx P01V4-$SH $D --codec h264 --crf 18 --log=error
m=$(ffmpeg -hide_banner -i $D -af loudnorm=I=-14:TP=-2:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo $m | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i $D -c:v copy -af "loudnorm=I=-14:TP=-2:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" -c:a aac -b:a 192k -movflags +faststart $F
r=$(ffmpeg -hide_banner -i $F -af loudnorm=print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
I=$(echo $r | python3 -c "import json,sys;print(json.load(sys.stdin)['input_i'])"); TP=$(echo $r | python3 -c "import json,sys;print(json.load(sys.stdin)['input_tp'])")
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $F)
export YTHUB_ACTOR=agent:p01v4-shorts
ythub set P01V4-$SH --channel "Ma Nó Kể" --kind short --stage ready --title "$TITLE" --file $F >/dev/null
ythub log P01V4-$SH "Render 1080×1920 crf18, ${DUR}s; loudnorm 2 pass → $I LUFS, TP $TP. $F" --kind render >/dev/null
echo "$SH $F dur=$DUR I=$I TP=$TP"
