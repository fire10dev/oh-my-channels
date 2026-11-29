#!/bin/zsh
# Cuốn chiếu: bài nào có nhạc là dựng ngay → out/bb/vNN.mp4
cd "$(dirname $0)/.."; mkdir -p out/bb
for k in v01 v02 v03 v04 v05 v06 v07 v08 v09 v10; do
  until ls out/music/ace-$k/*.wav >/dev/null 2>&1 && grep -q "DONE $k" music/ace/progress.log 2>/dev/null || [ $k = v01 ]; do sleep 20; done
  ./scripts/bb-audio.sh >/dev/null
  [ -f out/bb/$k.mp4 ] || npx remotion render BB-$k out/bb/$k.mp4 --log=error --crf=20
  echo "RENDERED $k $(date +%H:%M)" >> out/bb/progress.log
done
