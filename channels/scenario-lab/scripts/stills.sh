#!/usr/bin/env bash
# Render one still per template (frame 140) to out/stills/ for review.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out/stills
for id in ChapterTitle Checklist MapScene BigNumber Quote DocCard Clipping BarChart Timeline Versus; do
  npx remotion still src/index.ts "$id" "out/stills/$id.png" --frame=140 --log=error
done
