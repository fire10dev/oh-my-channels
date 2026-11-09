# HANDOFF — state at 2026-11-08 15:15 (+07), merged into `main`

For a fresh Claude session (other account / other machine) continuing this work. Read `AGENTS.md` first (rules updated 2026-11-07 night).

## ▶ Now (16:25 +07)
- 2026-11-08 15:08–16:22: all 27 pending images generated (Nano Banana 2.1, 2K, ~1 min each in a fresh chat; batches of 8 per chat).
  S009, S010, S011 rendered, S006 re-rendered. Contact sheets `shorts/out/*-sheet.jpg`. S007 re-rendered 16:35 with a new hook image (brush + pen on blank paper, no pseudo-text). Owner OK to publish all 5 (16:25).
- **Upload blocked**: Chrome (Claude in Chrome) is signed into another Google account (VibeMusicMaker), built-in browser has no Studio access, files are 43–108 MB (> 10 MB extension limit) → owner opens Studio as `raiangich@gmail.com` and drags `shorts/out/S006-chinese-rule.mp4 S007-quoc-ngu.mp4 S009-hoi-an.mp4 S010-mekong-delta.mp4 S011-dong-son-drums.mp4`; agent fills details from each script md §Publishing. Old S007 draft in Studio → delete after the new one is up.
- Worker fix: in AI Studio the image is not always in the LAST chat turn → detect any new blob image not seen before, not `turns.at(-1)`.
- `scripts/L001-*.md` (history long video) and `scripts/L002-*.md` (S001 travel long version, off-niche): drafts, not rendered; no 16:9 composition yet.

## ▶ Resume when image quota is back (saved 2026-11-08 12:00 +07)
- Quota fact: one Google account ≈ **70 images / quota day** (34 × 2.1 2K + 36 × Lite 1K) ≈ 7 Shorts. Reset **confirmed** 00:00 PT = **15:00 +07** (2026-11-08: 2.1 at 2K worked again at 15:08).
- Queue: `tools/pending_images.json` — 26 images still needed: S009 img-02..08 (7), S010 img-00..09 (10), S011 img-00..08 (9); plus S006 img-02 redo (fake map text) and S007 hook image redo.
- How (no Playwright — Google blocks sign-in there): built-in browser → `aistudio.google.com/prompts/new_chat` → paste helpers from
  `tools/aistudio_helpers.js` (worker + `window.__export()`), receiver `tools/.venv/bin/python tools/receive_images.py` (127.0.0.1:8765 → `$TMPDIR/stage`).
  "Save in Google Drive" popup → *Cancel and use Temporary chat*. Quota hit shows as a toast "reached your quota for the day".
- Then one command per video: `tools/make_short.sh s009 S009-hoi-an` · `s010 S010-mekong-delta` · `s011 S011-dong-son-drums` · `s006 S006-chinese-rule`; check `shorts/out/*-sheet.jpg`.
- After that: S006 + S007 re-upload (owner OK needed), update the Published table.

## Overnight run 2026-11-07 → 08 (owner: "tự động hoàn toàn xuyên đêm, sáng duyệt và đăng")
Pipeline per video: research → script md (claim table + VI column) → `tools/codex_review.sh` (max 3 rounds, logs in `docs/reviews/`)
→ `tools/md2scenes.py` + `tools/say_sNNN.json` → Kokoro (speed 1.0) → AI Studio images → `tools/register.py` → Remotion render → loudnorm −14.

| Video | Script (Codex rounds) | Voice | Images | Render (`shorts/out/`, not in git) |
|---|---|---|---|---|
| S002 Mongols took Thăng Long 3× | v5, r0–r3 (r3 FAIL → hedged/cut) | 112 s, 150 wpm | Nano Banana 2.1 2K | `S002-mongols-thang-long.mp4` 114 s −14.2 LUFS |
| S003 Champa | v4, r1–r3 | 105 s | 2.1 2K | `S003-champa.mp4` 107 s −14.3 |
| S004 Trưng Sisters | v4, r1–r3 | 90 s | 2.1 2K (outro = hook flipped) | `S004-trung-sisters.mp4` 92 s −14.3 |
| S005 Angkor decline | v4, r1–r3 | 85 s | **Lite 1K** | `S005-angkor.mp4` 87 s −14.3 |
| S006 "1,000 years of Chinese rule" | v4, r1–r3 | 95 s | Lite 1K | `S006-chinese-rule.mp4` 97 s −14.2, re-rendered 16:25 with new img-02 (2.1 2K) + new captions |
| S007 Quốc ngữ | v4, r1–r3 | 92 s | Lite 1K + new 2.1 hook | `S007-quoc-ngu.mp4` 94 s −14.4, re-rendered 16:35 (new hook, new captions) |
| S008 Tây Sơn / Quang Trung 1789 | v4, r1–r3 | 95 s | Lite 1K | `S008-quang-trung-1789.mp4` 96 s −14.3 (img-06/09 reused from S002) |
| S009 Hội An / Phố Hiến | v4, r1–r3 | 86 s | 2.1 2K (img-00/01 2K night) | `S009-hoi-an.mp4` 88 s −14.2 (new captions) |
| S010 Mekong Delta | v4, r1–r3 | 94 s | 2.1 2K | `S010-mekong-delta.mp4` 96 s −14.3 (new captions) |
| S011 Đông Sơn drums | v4, r1–r3 | 78 s | 2.1 2K | `S011-dong-son-drums.mp4` 80 s −14.4 (new captions) |
Image quota: Nano Banana 2.1 limited 23:59 and again 01:45 (after 2 images); Lite limited by 02:00. Still limited at 04:04 on both models → likely a daily quota. **Pending prompts: `tools/pending_images.json`** (27 images: S009 ×7, S010 ×10, S011 ×9, S006 img-02). Load as `window.__Q` with the helpers in `tools/aistudio_helpers.js`, then upload, `sips`, render S009–S011 (`npx remotion render src/index.ts S009 …` + loudnorm).

No script reached Codex PASS: after round 3 the remaining 🔴 were fixed by cutting or hedging (owner rule). The final wording was **not** re-reviewed.

## Published 2026-11-08 (owner OK in chat; 2 h apart, times +07)
Settings for all: title/description from script md §Publishing, not made for kids, "Sử dụng AI" = Không.
| Video | Link | Status |
|---|---|---|
| S002 Mongols | https://youtube.com/shorts/LPv0OPBbZI0 | Public ~07:05 |
| S003 Champa | https://youtube.com/shorts/Of8mS9mNRDY | Scheduled 09:00 |
| S004 Trưng Sisters | https://youtube.com/shorts/oViKnHeLCaM | Scheduled 11:00 |
| S005 Angkor | https://youtube.com/shorts/9eNezUNTubY | Scheduled 13:00 |
| S008 Quang Trung 1789 | https://youtube.com/shorts/9KENQcdwBMs | Scheduled 15:00 |
| S007 Quốc ngữ | (draft, untitled) | Uploaded as **draft only** — owner: wait for new hook image; re-render, then delete this draft and upload the new file |
S006 not uploaded (waits for img-02 regen). Pinned comments not posted yet.

## Known issues
- AI Studio **Nano Banana 2.1 rate-limited** at ~23:59 after ~32 images → S005+ use Nano Banana 2 Lite (1K only, softer when zoomed).
  Regenerate with 2.1 when quota resets if quality matters (prompts are in each script md / the `__runQueue` lists).
- Codex cites many books by page via Wikipedia footnotes (†) — not opened. Reviews flag this; owner spot-check per FACT-CHECK §5.
- TTS phonetics for Vietnamese names are approximations (`tools/say_sNNN.json`) — listen once.

## Needs the owner
- Review VI column + watch each mp4; upload only after OK (drag file into Studio). Title/description drafts are in each script md.

## Upload script (2026-11-08) — API version, untested end-to-end
`tools/upload/upload.mjs` (YouTube Data API v3; usage in README). Playwright variant dropped: Google blocks sign-in in automated Chrome. Dry-run parsing works; blocked on owner creating the OAuth client (`~/.cache/rice-youtube/client_secret.json`) + `auth`. Then test `S006 --private --confirm`. Test link: (pending)

## Long videos (owner 2026-11-08: "từ tư liệu đã có làm videos dài")
- **L001 topic changed 2026-11-08** (owner: "2000 năm quá tham vọng… kênh không phải dạy lịch sử"): old overview archived in
  `scripts/_archive/L001-old-vietnam-two-thousand-years.md`. New: `scripts/L001-bach-dang-1288-the-trap-in-the-river.md` — v2 2026-11-09
  after an editorial review (log in the file), archaeology checked against the full Lien et al. 2011 paper; 1,469 words ≈ 10.5 min.
  Branch `video/long-001`. Not Codex-reviewed; owner: review VI column. Open questions for round 3 at the end of the file.
- **`LongVideo` composition built 2026-11-09** (`shorts/src/LongVideo.tsx`, 1920×1080, id `L001`): chapter cards, chapter label top-left,
  image tag top-right ([R]/[A]/[D] → "Artistic reconstruction" …), bottom captions ≤ 12-word chunks, title/split/end cards, 9:16 images
  pillarboxed, missing image → placeholder. Layout constants `shorts/src/long.config.json`.
  Build: `python3 tools/md2long.py scripts/L001-*.md l001 tools/say_l001.json` (writes `shorts/src/l001.json`; placeholder timeline if no TTS)
  → TTS `cd tools && .venv/bin/python tts_kokoro.py ../shorts/src/l001.json ../shorts/public/l001 af_heart 1.0` → copy timeline to
  `shorts/src/l001.timeline.json` → images `shorts/public/l001/<key>.jpg` (re-run md2long) → render → loudnorm → `python3 tools/long_chapters.py l001` for description chapters.
- **L001 images done 2026-11-09 13:56**: 32/32 in git-ignored `shorts/public/l001/` (only on the owner's Mac). 7 at 2752×1536
  (Nano Banana 2.1: new-01..04, 06, 07, 09), 25 at 1376×768 (Nano Banana 2 Lite, owner chose Lite instead of waiting for the 15:00 reset).
  Worker pitfall: in a long chat AI Studio re-renders older images with new blob URLs → "first new src" grabbed old images (5 duplicates).
  Fix in the run: compare 16×9 pixel signatures, take the LAST fresh image; always `md5 -r` for duplicates + contact sheet after a batch.
- **L001 PUBLISHED 2026-11-09 14:22 (+07)**: https://youtu.be/fZFcYTAF4uA — Public (goes live after SD processing), owner OK in chat
  ("Xem xong, OK" + chose "Công khai ngay"). Uploaded via the built-in browser (Studio works there on the owner's Mac). Not for kids;
  Sử dụng AI = Không. Thumbnail 14:25: Still `ThumbL001` (`shorts/src/Thumb.tsx`, new-10b + "THE RIVER TRAP"), owner dragged it in. Correction-invite comment posted 14:30 as @RiceAndEmpires but NOT pinned: "Ghim" opens "Tận hưởng các tính năng nâng cao" → channel needs verification (owner does it in Studio). No playlist.
- **L001 draft rendered 2026-11-09 14:14**: `shorts/out/L001-bach-dang-1288.mp4` (git-ignored, owner's Mac) 9:30, −14.2 LUFS, 758 MB,
  Kokoro af_heart 1.0 (≈ 163 wpm), BGM `DUR=720 NAME=ambient-long tools/make_ambient.sh`. Chapters: `python3 tools/long_chapters.py l001`.
  Owner to watch; then upload (owner drags file) with title/description from the script §Publishing + chapter list.
  Optional later: regenerate the 25 Lite images at 2K with 2.1 (queue `tools/l001_images.json`).
  Images: 22 new 16:9 keys + 10 `s002-img-NN` keys (S002 images live only on the night machine; better: new 16:9 versions).
- Rebuild the narration table from the Shorts: `python3 tools/build_long.py . > rows.md` (row list + Codex fixes live in that file).
