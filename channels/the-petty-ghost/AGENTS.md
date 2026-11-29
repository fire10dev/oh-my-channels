# AGENTS.md — The Petty Ghost (@thepettyghost, UCEzyMcxn7GMhmEHVcQZGNmg)

Kênh tiếng Anh: Mano (ma nhà Việt 500 tuổi, nón mê, điếu cày, trên nóc tủ thờ) kể và "phán quyết" ma/thần nhà châu Âu–Mỹ. KHÔNG dịch Ma Nó Kể (7 video dịch cũ đã private 28/11 vì nội dung lặp lại).
Chiến lược + debate: MEGABRAIN `ai-video/the-petty-ghost-season1-de-xuat-2026-11-28.md`, `channels/ma-no-ke/debate/21-petty-ghost-mua1/synthesis.md`.

## Luật cứng
- Mọi chi tiết truyện (cả trong thoại) phải trích được nguồn PD → `episodes/EpNN-*/long/sources.md` (bảng chi tiết ↔ câu trích).
- Mano không bao giờ để AI vẽ lại: dùng `ma-no-ke/assets/muse-v2/B02.png` (= `video/public/pg/mano.png`), hiển thị đúng như vẽ. **Không ghép miệng/mí mắt/khói bằng code** (owner 28/11: "trông tởm"); muốn biểu cảm thì dùng ảnh Mano có sẵn biểu cảm.
- Mỗi tập: 18–22 keyframe mới, không lặp; The Ruling ≤ 40 s, 3 dấu HIRED/PROBATION/FIRED; tối đa 3 short có premise riêng.
- Không upload/không public khi owner chưa duyệt.

## Pipeline (một tập)
1. `episodes/EpNN-Name/long/script.json` (beats: shot img|host wide/close|title, lines [[who,text]], card, music, sfx, pause) + `shorts/shN.json`.
2. Ảnh: `python3 shared/imagegen/codex_gen.py <queue.json> <assets/img> --ref <ảnh nhân vật>` (Codex CLI, có ảnh tham chiếu) hoặc `agy_gen.py` (Nano Banana, hay hết quota). Short: `--ar 9:16`.
3. `shared/tts/.venv/bin/python tools/pg.py tts|timeline|mix <ep-dir> [long|shN]` → Kokoro VO, `timeline.json`, `mix.wav` (−14 LUFS) + copy sang `ma-no-ke/video/public/pg/<ep>/`.
4. Ảnh vào Remotion qua symlink `ma-no-ke/video/public/pg/<ep>/img → assets/img`. Composition: `ma-no-ke/video/src/petty.tsx` (PettyEp, PettyThumb).
5. Render: `cd channels/ma-no-ke/video && npx remotion render src/petty.tsx PG-E01-LONG out/pg/...`.
