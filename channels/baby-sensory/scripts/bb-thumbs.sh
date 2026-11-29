#!/bin/zsh
# Thumbnail: khung ở 70% video + nhãn "6–12m" góc trên trái → metadata/thumbs/vNN.jpg
cd "$(dirname $0)/.."; mkdir -p metadata/thumbs
FONT="/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf"
for f in out/bb/v*.mp4; do
  k=$(basename $f .mp4); d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)
  ffmpeg -loglevel error -y -ss $(python3 -c "print($d*0.72)") -i $f -frames:v 1 \
    -vf "drawbox=x=48:y=44:w=250:h=96:color=0xFF4F9A@1:t=fill,drawtext=fontfile='$FONT':text='6–12m':fontsize=64:fontcolor=white:x=48+(250-tw)/2:y=44+(96-th)/2" \
    -q:v 2 metadata/thumbs/$k.jpg
done; ls metadata/thumbs
