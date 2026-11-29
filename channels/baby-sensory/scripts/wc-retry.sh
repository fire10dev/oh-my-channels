#!/bin/zsh
# Đăng lại lô màu nước bị chặn uploadLimitExceeded (kênh chưa xác minh: giới hạn số video/ngày).
# Chờ tới mốc START (+07), rồi thử từng video; còn bị chặn thì đợi 2 giờ thử lại. Video đã có url thì bỏ qua.
cd "$(dirname $0)/.."; B=$PWD; Y=/Users/nino/Projects/FIRE10.DEV/REPO/oh-my-channels-yt/shared/youtube/yt.mjs
export YTHUB_ACTOR=agent:wc-batch2; LOG=out/wc/pipeline.log
PL="Watercolor Fruit Dance · Baby Sensory Music by Beebubeebo"
START=${1:-"2026-11-26 22:40"}
until grep -q "ALL DONE" $LOG; do sleep 60; done
now=$(date +%s); st=$(date -j -f "%Y-%m-%d %H:%M" "$START" +%s); [ $st -gt $now ] && sleep $((st - now))
i=0
for k in w01 w02 w03 w04 w05 w06 w07 w08 w09 w10; do
  i=$((i+1)); n=$(printf %02d $i)
  grep -q "^WC-$n UPLOADED" $LOG && continue
  at=$(python3 -c "import datetime as D;print((D.datetime(2026,12,6,1,0)+D.timedelta(days=$i-1)).strftime('%Y-%m-%d %H:%M'))")
  while true; do
    o=$(node $Y upload baby-sensory --file $B/out/wc/$k.mp4 --meta $B/metadata/$k.json --at "$at" --confirm 2>&1 | rg SUMMARY)
    echo "$(date '+%m-%d %H:%M') $o" | cut -c1-200 >> $LOG
    u=$(echo $o | rg -o 'youtu.be/[A-Za-z0-9_-]+' | cut -d/ -f2)
    [ -n "$u" ] && break
    echo $o | rg -q 'exceeded the number of videos' && { sleep 7200; continue; }
    ythub log WC-$n "upload failed: $(echo $o | cut -c1-150)" --kind blocker >/dev/null; continue 2
  done
  echo "WC-$n UPLOADED $u $at" >> $LOG
  ythub set WC-$n --channel Beebubeebo --stage ready --url https://youtu.be/$u >/dev/null
  ythub log WC-$n "scheduled public $at +07 (19:00 CET) https://youtu.be/$u" --kind upload >/dev/null
  node scripts/bb-playlist.mjs baby-sensory "$PL" "Soft watercolor fruit friends dance to happy instrumental music. Gentle colors and a calm pace for babies and toddlers." $u >> $LOG 2>&1
done
echo "$(date '+%m-%d %H:%M') RETRY DONE" >> $LOG
