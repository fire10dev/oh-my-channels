#!/usr/bin/env bash
# Draft render 360x640 (scale 1/3) into assets/. usage: ./render.sh [scale] S1 S2 ...
set -e
cd "$(dirname "$0")"
SCALE=${SCALE:-0.3333333333333333}
OUT=../../../../assets/research/drafts/doomsday-9-shorts/out
mkdir -p "$OUT"
for id in "$@"; do
  NAME=${NAME:-draft}; npx remotion render "$id" "$OUT/$id-$NAME.mp4" --scale="$SCALE" --log=error --concurrency=4
done
