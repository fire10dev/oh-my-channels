# AGENTS.md — MINDTOBURN

Với mọi việc MindToBurn, đọc [hướng dẫn chung](../../research/AGENTS.md) và `~/Projects/MEGABRAIN/FIRE10/document/ai-video/mindtoburn-agent.md` trước. Phần tiếng Anh dưới đây chỉ áp dụng cho L001 Nokia. Tập Việt theo chuẩn L004 v7.7, ZeroTTS Tiến Đạt và Motion v2. Owner tự publish/schedule.

## L001 Nokia · English only

Read this file, then `ythub status --channel MINDTOBURN` and `ythub show <CODE> --channel MINDTOBURN` (state lives in YT Hub, no HANDOFF.md).

## 1. What this is
- English YouTube channel **MINDTOBURN** — tagline *IGNITE YOUR CURIOSITY.* `@MINDTOBURN`, channel ID `UCIEL0-WP-Q3LuGKZc7Z3k6A`. https://www.youtube.com/@MINDTOBURN
  Studio: https://studio.youtube.com/channel/UCIEL0-WP-Q3LuGKZc7Z3k6A
- Format: cinematic documentary / video essay, ~9 min, calm narrator (no trailer voice).
- Owner: Luân. Not fluent in English → explain issues in Vietnamese.

## 2. Where files live
```
docs/production-and-tts-plan.md     workflow, TTS benchmark, QA gates (Vietnamese)
episodes/EpNN-<Name>/               one LONG = one episode (EpNN = LNNN)
  ep.json · long/script.md · assets/ · metadata/ · reviews/
```

## 3. Working rules
- Reply in Vietnamese with the 3 headings (Tóm tắt vừa làm / Giải thích kết quả / Next steps).
- Commit/push only when the owner asks.
- Owner handles publishing and scheduling. Upload only on explicit instruction for that video. No deletion or settings changes without explicit approval.
- **TTS: Kokoro local approved for MINDTOBURN** (owner 2026-11-30). Only Kokoro (82M); no other local model without asking (24 GB machine).
- **Re-hooks are read in the VO** (owner 2026-11-30).
- **Music: YouTube Audio Library only** (owner 2026-11-30, repo rule).
- Script edits: keep the causal guardrails in `long/script.md` §1 and §6; facts must be source-checked before picture lock.
