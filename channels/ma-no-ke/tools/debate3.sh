#!/bin/zsh
# debate3.sh BRIEF.md OUTDIR ROUNDS — codex, claude-b, agy luân phiên phản biện; mỗi lượt đọc brief + toàn bộ transcript.
set -u
BRIEF=$1; OUT=$2; N=$3; mkdir -p $OUT; T=$OUT/transcript.md
WHO=(${=DEBATE_WHO:-codex claude-b agy})  # DEBATE_WHO="codex agy" để bỏ lượt claude-b
[[ -f $T ]] || : > $T
log(){ print -r -- "[$(date +%H:%M:%S)] $*" | tee -a $OUT/run.log; }
turn(){ # $1=who $2=round $3=first?
  local who=$1 r=$2 f=$OUT/r${2}-${1}.md
  [[ -s $f ]] && { log "skip $f (đã có)"; return; }
  local role="Bạn là ${who:u} trong cuộc tranh luận ba bên (CODEX, CLAUDE-B, AGY). Vòng $r/$N."
  if [[ $3 == 1 ]]; then role+=" Bạn mở màn: đưa đề xuất đầy đủ theo yêu cầu đầu ra."
  else role+=" Đọc kỹ các lượt trước: chỉ ra chỗ sai/nhạt/an toàn quá của từng bên (gọi tên, cãi thật, không xã giao), giữ cái tốt, rồi đưa BẢN CẬP NHẬT ĐẦY ĐỦ theo yêu cầu đầu ra."; fi
  [[ $r == $N ]] && role+=" Đây là vòng cuối: chốt khuyến nghị cuối cùng, ghi rõ chỗ các bên còn bất đồng."
  local p=$OUT/.prompt-$who-$r.txt
  { print -r -- "$role
Không dùng tool sửa file, không chạy lệnh. Trả lời bằng tiếng Việt, markdown.

===== BRIEF ====="; cat $BRIEF; print -r -- "

===== TRANSCRIPT CÁC LƯỢT TRƯỚC ====="; cat $T; } > $p
  log "start $who r$r"
  case $who in
    codex) codex --search exec --skip-git-repo-check -s read-only - < $p > $f.tmp 2>>$OUT/codex.err ;;
    claude-b) CLAUDE_CONFIG_DIR=$HOME/.claude-b claude -p --disallowedTools Bash Edit Write NotebookEdit Agent Task < $p > $f.tmp 2>>$OUT/claude-b.err ;;
    agy) agy --mode plan --disable-slash-commands -p "$(cat $p)" > $f.tmp 2>>$OUT/agy.err ;;
  esac
  rm -f $p
  if [[ -s $f.tmp ]]; then mv $f.tmp $f; print -r -- "
## Vòng $r — ${who:u}
$(cat $f)
" >> $T; log "done $who r$r ($(wc -c < $f) bytes)"; else log "FAIL $who r$r"; return 1; fi
}
for r in $(seq 1 $N); do
  first=1; [[ $r -gt 1 ]] && first=0
  for w in $WHO; do turn $w $r $first || exit 1; first=0; done
done
log "XONG $N vòng"
