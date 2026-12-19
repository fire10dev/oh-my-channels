#!/usr/bin/env bash
# Add the owner's Flow Music bed under the voice of finished 1080p Shorts, without re-rendering the picture.
# usage: ./mix_music.sh <music.mp3> [S1 S2 ...]   (default: all 9)
# Music is looped, faded in/out, ducked under the voice (sidechain), then the whole mix is normalised to -14 LUFS.
# Output: assets/research/drafts/doomsday-9-shorts/out/<ID>-final.mp4
set -e
cd "$(dirname "$0")"
MUSIC=$1; shift || true
[ -f "$MUSIC" ] || { echo "music file not found: $MUSIC"; exit 1; }
IDS=${*:-S1 S2 S3 S4 S5 S6 S7 S8 S9}
OUT=../../../../assets/research/drafts/doomsday-9-shorts/out
for id in $IDS; do
  V="$OUT/$id-1080p.mp4"; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")
  ffmpeg -y -loglevel error -i "$V" -stream_loop -1 -i "$MUSIC" -i "public/$id/mix.wav" -filter_complex "
    [1:a]atrim=0:$D,asetpts=N/SR/TB,volume=0.35,afade=t=in:d=0.8,afade=t=out:st=$(echo "$D - 1.5" | bc):d=1.5[m];
    [2:a]asplit[v][sc];
    [m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[md];
    [v][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 "$OUT/$id-final.mp4"
  echo "$id -> $OUT/$id-final.mp4"
done
