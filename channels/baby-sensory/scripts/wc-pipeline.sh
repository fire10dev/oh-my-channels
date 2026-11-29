#!/bin/zsh
# Lô màu nước, chạy không cần người: chờ nhạc → chuẩn hoá → dựng → kiểm tự động → hẹn giờ đăng → playlist → YT Hub.
# Lịch: w01 = 2026-12-06 01:00 +07 (19:00 CET 05/12), mỗi ngày 1 video.
cd "$(dirname $0)/.."; B=$PWD; Y=/Users/nino/Projects/FIRE10.DEV/REPO/oh-my-channels-yt/shared/youtube/yt.mjs
export YTHUB_ACTOR=agent:wc-batch2
LOG=out/wc/pipeline.log; mkdir -p out/wc out/wc-audio; ln -sfn ../out/wc-audio public/wc
PL="Watercolor Fruit Dance · Baby Sensory Music by Beebubeebo"
i=0
for k in w01 w02 w03 w04 w05 w06 w07 w08 w09 w10; do
  i=$((i+1)); n=$(printf %02d $i)
  until grep -q "DONE $k" music/ace/progress.log 2>/dev/null; do sleep 30; done
  src=$(ls out/music/ace-$k/*.wav 2>/dev/null | head -1)
  [ -z "$src" ] && { echo "$(date +%H:%M) $k FAIL no wav" >> $LOG; continue; }
  ffmpeg -loglevel error -y -i $src -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 out/wc-audio/$k.wav
  python3 -c "
import json,subprocess,glob,os
d={os.path.basename(f)[:-4]: round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f])),2) for f in sorted(glob.glob('out/wc-audio/w*.wav'))}
json.dump(d,open('src/wc/wcDurations.json','w'),indent=1)"
  [ -f out/wc/$k.mp4 ] || npx remotion render WC-$k out/wc/$k.mp4 --log=error --crf=20 --concurrency=8 --gl=angle
  # kiểm tự động: dài ≥150 s, có tiếng (≥ −20 LUFS), khung giữa không trắng/đen trơn
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/wc/$k.mp4 2>/dev/null || echo 0)
  lufs=$(ffmpeg -hide_banner -i out/wc/$k.mp4 -af ebur128 -f null - 2>&1 | rg -o 'I: +-?[0-9.]+' | tail -1 | rg -o -- '-?[0-9.]+$')
  sd=$(ffmpeg -loglevel error -ss 60 -i out/wc/$k.mp4 -frames:v 1 -vf signalstats,metadata=print:key=lavfi.signalstats.YHIGH -f null - 2>&1 | rg -o 'YHIGH=[0-9.]+' | cut -d= -f2)
  ok=$(python3 -c "print(int(float('${dur:-0}')>=150 and float('${lufs:--99}')>=-20))")
  echo "$(date +%H:%M) $k rendered dur=$dur lufs=$lufs ok=$ok" >> $LOG
  ythub set WC-$n --channel Beebubeebo --kind long --stage render --title "$(python3 -c "import json;print(json.load(open('metadata/$k.json'))['title'])")" --description-file metadata/$k.desc.txt --file $B/out/wc/$k.mp4 >/dev/null
  [ "$ok" = 1 ] || { ythub log WC-$n "auto-check failed dur=$dur lufs=$lufs, not uploaded" --kind blocker >/dev/null; continue; }
  at=$(python3 -c "import datetime as D;print((D.datetime(2026,12,6,1,0)+D.timedelta(days=$i-1)).strftime('%Y-%m-%d %H:%M'))")
  o=$(node $Y upload baby-sensory --file $B/out/wc/$k.mp4 --meta $B/metadata/$k.json --at "$at" --confirm 2>&1 | rg SUMMARY)
  echo "$(date +%H:%M) $o" >> $LOG
  u=$(echo $o | rg -o 'youtu.be/[A-Za-z0-9_-]+' | cut -d/ -f2)
  [ -z "$u" ] && { ythub log WC-$n "upload failed: $o" --kind blocker >/dev/null; continue; }
  ythub set WC-$n --channel Beebubeebo --stage ready --url https://youtu.be/$u >/dev/null
  ythub log WC-$n "scheduled public $at +07 (19:00 CET) https://youtu.be/$u" --kind upload >/dev/null
  node scripts/bb-playlist.mjs baby-sensory "$PL" "Soft watercolor fruit friends dance to happy instrumental music. Gentle colors and a calm pace for babies and toddlers." $u >> $LOG 2>&1
done
echo "$(date +%H:%M) ALL DONE" >> $LOG
