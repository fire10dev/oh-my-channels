#!/bin/zsh
# qa.sh VIDEO.mp4 OUT.jpg [every_s] — contact sheet + loudness + frozen-frame check (Cổng 1 checklist, phần đo được)
V=$1; O=$2; N=${3:-2}
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V)
W=$(ffprobe -v error -select_streams v -show_entries stream=width -of csv=p=0 $V)
if [[ $W -gt 1200 ]]; then SC=384:216; COLS=6; else SC=180:320; COLS=8; fi
CNT=$(( ${D%.*} / N + 1 )); ROWS=$(( (CNT + COLS - 1) / COLS ))
ffmpeg -v error -y -i $V -vf "fps=1/$N,scale=$SC,tile=${COLS}x${ROWS}" -frames:v 1 $O
L=$(ffmpeg -hide_banner -i $V -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tr -s ' ' | tr '\n' ' ')
F=$(ffmpeg -hide_banner -i $V -vf "freezedetect=n=0.001:d=3" -an -f null - 2>&1 | grep -c freeze_start)
print "dur=${D%.*}s loud:$L frozen(>=3s)=$F"
