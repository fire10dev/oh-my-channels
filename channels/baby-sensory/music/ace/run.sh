#!/bin/zsh
# Chạy lần lượt toml ACE-Step; mỗi bài xong ghi DONE vào log.
cd ~/tools/ACE-Step-1.5
D=/Users/nino/Projects/FIRE10.DEV/REPO/oh-my-channels/channels/baby-sensory/music/ace
for k in "$@"; do
  (yes "" | ACESTEP_LM_BACKEND=mlx TOKENIZERS_PARALLELISM=false uv run python cli.py --config $D/$k.toml) > $D/$k.log 2>&1
  echo "DONE $k $(date +%H:%M)" >> $D/progress.log
done
