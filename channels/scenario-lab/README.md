# scenario-lab (tên tạm)

Kênh "What happens if…" dạng kịch bản cú sốc toàn cầu. Research: MEGABRAIN `ai-video/research/youtube-key-clone-war-whatif-2026-11-29.md`.

## 10 template (Remotion, 1920×1080, 30 fps)
`src/templates/Cards.tsx`: BigNumber · Quote · DocCard · Clipping · BarChart · Timeline · Versus · Checklist · ChapterTitle
`src/templates/MapScene.tsx`: bản đồ d3-geo (world-atlas 50m), zoom vùng → nước, tô nước, marker, vòng bán kính km thật, đường bay.
Mọi template nằm trong `Frame` (HUD): nhãn chương, đồng hồ kịch bản `T+`, dòng nguồn. Design system: **fire10.dev Retro Terminal, Forest Phosphor** (cùng token với BBSnap/RetroTimer/YTHub `Theme.swift`), trong `src/theme.ts`: monospace (Space Mono + JetBrains Mono), góc vuông, bóng đổ khối `hard()` không blur. Accent `#C9E36C` cho HUD/nổi bật, coral `#D96C4B` cho mục tiêu/nguy hiểm, sun `#E9B949` tô sáng trên giấy. Ngoại lệ: chữ mẩu báo dùng serif cho giống báo thật.

```bash
npm install
npm run studio          # xem/sửa props
npm run stills          # out/stills/*.png
npx remotion render src/index.ts Demo out/demo.mp4
```
Số liệu trong `Root.tsx` là demo, phải kiểm nguồn trước khi dùng.
