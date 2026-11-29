# Brief HZ001: pilot "What Happens If the Strait of Hormuz Never Reopens?"

Bạn (claude-b) làm toàn bộ pilot này. Session tổng chỉ huy chỉ đọc kết quả. **Không SendMessage về session khác.**
Khi xong, báo cáo thẳng cho user ngay trong session này.

## Ràng buộc
- **Thư mục:** `/Users/nino/Projects/FIRE10.DEV/REPO/oh-my-channels-scenario/channels/scenario-lab`
  - Đây là worktree, branch `scenario/templates`.
  - **Không commit, không push, không đổi branch.**
  - Không đụng checkout chính `oh-my-channels/`; chỉ được *đọc/chạy* tool trong `oh-my-channels/shared/`.
- **Không:** sub-agent, Ollama hay LLM local.
- **Tiết kiệm token:**
  - Việc nặng giao cho script ngoài: codex tạo ảnh, Kokoro TTS.
  - Kiểm tra bằng ảnh tĩnh nhỏ; không đọc lại file vừa ghi.
- **Làm cuốn chiếu:** ảnh chạy nền trong lúc viết dữ liệu và TTS; phần nào xong là ghép ngay.

## Đã có sẵn
- **Remotion 4.0.535.** Template trong `src/templates/`:
  - `Cards.tsx`: BigNumber, Quote, DocCard, Clipping, BarChart, Timeline, Versus, Checklist, ChapterTitle.
  - `MapScene.tsx`: d3-geo + world-atlas; tên nước theo world-atlas, ví dụ "United Arab Emirates", "South Korea".
  - `Still.tsx`:
    - ảnh nền, `mode: "paper"` = nét xanh rừng trên giấy kem;
    - `chars: CharLayer[]` = người que tách nền xếp lớp;
    - `caption`.
  - Prop mẫu của từng template: `src/Root.tsx`.
- **Design system "Retro Terminal":** `src/theme.ts`, `src/Frame.tsx`.
  - HUD gồm chapter tag, đồng hồ `T+`, dòng SOURCE.
- **Dàn 8 người que:** `public/chars/cut/*.png`.
  - Vai: 01 khăn cam = host · 02 đèn đội đầu = mất điện · 03 kính đỏ = phân tích số liệu · 04 mũ bảo hộ = kỹ sư/hạ tầng · 05 ba lô = sơ tán · 08 bản đồ = tuyến đường · 09 tai nghe = tin tức · 10 mũ len = gia đình/người tiêu dùng.
  - **Mỗi cảnh Still tối đa 2–3 người.**
  - Không dùng 06, 07 (đã loại) và không dùng `Operator.tsx` (user đã bác).
- **Ảnh nền:** 14 prompt nét khắc đã có trong `public/hz001/bg/queue.json`. Lần chạy trước chết giữa chừng, chưa có ảnh nào.
  - Chạy nền:
    ```bash
    python3 ../../../oh-my-channels/shared/imagegen/codex_gen.py public/hz001/bg/queue.json public/hz001/bg --ar 16:9 > public/hz001/bg/gen.log 2>&1
    ```
  - Mỗi ảnh khoảng 40 s; file đã có thì tự bỏ qua.
  - Ảnh tạo lỗi: dùng lại ảnh khác hoặc chuyển cảnh đó sang template/map.
- **TTS Kokoro:**
  - Venv: `../../../oh-my-channels/shared/tts/.venv/bin/python`.
  - Model: `../../../oh-my-channels/shared/tts/kokoro-v1.0.onnx`.
  - Cách làm mẫu: `../../../oh-my-channels/channels/off-limits-life/tools/tts_shots.py`, mỗi câu một lần gọi, cắt lặng đầu/cuối.
  - Giọng: thử `am_onyx` 0.6 + `am_michael` 0.4, speed 1.0.

## Việc cần làm
1. **`src/data/hz001.json`**
   - Khoảng 60 cảnh, mỗi cảnh 1–2 câu (4–6 s).
   - Mỗi cảnh: `{id, chapter, clock, lines:[...], visual:{t:"still"|"map"|<tên template>, props:{...}}}`.
   - Tổng khoảng 900 từ, khoảng 6 phút. Tiếng Anh, giọng thuyết minh tài liệu.
   - Mỗi 3–4 cảnh đổi loại hình: still, map, card.
2. **Script `scripts/tts_hz001.py`**
   - Đọc JSON, ghi `public/hz001/vo/<id>.wav` và `public/hz001/timing.json` (thời lượng từng cảnh).
3. **Composition `Pilot-HZ001`** trong `Root.tsx`
   - `Series` theo `timing.json`; thời lượng mỗi cảnh = audio + 0.35 s.
   - Mỗi cảnh một `<Audio>`; dùng `calculateMetadata` cho tổng độ dài.
   - Thêm nhạc nền nếu tìm được trong `ythub asset list --kind music` (âm lượng nhỏ, khoảng 0.08); không có thì bỏ.
4. **Kiểm tra trước khi render:**
   - `npx tsc --noEmit`;
   - render 5 ảnh tĩnh ở các cảnh khác loại, xem nhanh.
5. **Render `out/hz001.mp4`** (1080p, 30 fps), chạy nền.
   - Thêm thumbnail `out/hz001-thumb.jpg`: 1280×720, host 01 + bản đồ eo biển + chữ lớn "NEVER REOPENS?".
6. **Ghi mục §15 vào note**
   `/Users/nino/Projects/MEGABRAIN/FIRE10/document/ai-video/research/youtube-key-clone-war-whatif-2026-11-29.md`:
   - file đã tạo, thời lượng, lỗi gặp, nguồn số liệu.

## Nội dung: khung và số liệu (chỉ dùng số có nguồn)
**Khung:** đồng hồ `T+` tính từ "hôm nay, eo biển không bao giờ mở lại hoàn toàn".
1. **Hook (T+ 00:00):**
   - Tháng 3/2026 Iran tuyên bố đóng eo.
   - Lưu lượng tàu có lúc giảm khoảng 95%.
   - Tháng 11/2026 tàu đi lại, chậm, có hộ tống.
   - Câu hỏi: nếu nó không bao giờ mở lại hoàn toàn thì sao?
   - Nguồn: Al Jazeera 27/8/2026; GMA/ABC 7/5/2026; Gulf News/UKMTO 11/2026.
2. **Eo biển:**
   - Chỗ hẹp nhất khoảng 21 dặm (33 km), mỗi chiều chỉ có làn tàu rộng 2 dặm.
   - Năm 2024 khoảng 20 triệu thùng/ngày qua eo, bằng khoảng 20% lượng tiêu thụ chất lỏng dầu mỏ toàn cầu.
   - Khoảng 1/5 thương mại LNG thế giới, chủ yếu từ Qatar.
   - Nguồn: EIA "Amid regional conflict, the Strait of Hormuz remains critical oil chokepoint" (6/2025).
3. **Ai phụ thuộc:**
   - 84% dầu thô và condensate qua eo năm 2024 đi châu Á; Trung Quốc, Ấn Độ, Nhật, Hàn là các điểm đến lớn nhất.
   - Nguồn: EIA. Chỉ ghi số theo từng nước nếu kiểm lại được trên trang EIA; không kiểm được thì chỉ nêu tên nước.
4. **Năm 1: đường vòng**
   - Ống dẫn East-West của Saudi ra Yanbu (Biển Đỏ) và ống Habshan–Fujairah của UAE.
   - EIA ước tính chỉ khoảng 2,6 triệu thùng/ngày công suất trống có thể vòng qua eo.
   - Kuwait, Qatar, Bahrain không có đường vòng; Iraq gần như không.
   - Nước IEA giữ kho khẩn cấp ít nhất bằng 90 ngày nhập khẩu ròng.
   - Toạ độ: Hormuz [56.4,26.6] · Abqaiq [49.68,25.94] · Yanbu [38.06,24.09] · Habshan [53.7,23.8] · Fujairah [56.33,25.12] · Ras Laffan [51.53,25.9] · Basra [47.8,30.5] · Bab el-Mandeb [43.3,12.6].
5. **Năm 1: không chỉ dầu**
   - LNG cho mùa đông châu Á.
   - Vùng Vịnh là nhà xuất khẩu urea (phân bón) lớn → giá lương thực.
   - Qatar cung cấp khoảng 1/3 helium thế giới (ghi "about a third").
   - Các nước vùng Vịnh nhập phần lớn lương thực, lấy nhiều nước uống từ nhà máy khử mặn ven biển.
6. **Năm 3: thế giới đi dây lại**
   - Ống dẫn mới, tàu đi xa hơn, đóng thêm tàu dầu, thêm năng lượng tái tạo và cả than, nhu cầu bị phá huỷ.
   - **Phần kịch bản:** ghi rõ "in this scenario", không bịa số chính xác.
7. **Năm 10: ai thắng, ai thua**
   - Dầu đá phiến Mỹ, Nga, Saudi qua Biển Đỏ, Ấn Độ/Trung Quốc.
   - Định tính, ghi rõ là kịch bản.
8. **Kết:**
   - Vì sao đóng vĩnh viễn khó xảy ra: chính Iran cũng xuất khẩu qua eo; Iran có cảng Jask [57.77,25.64] ngoài eo nhưng công suất nhỏ.
   - Hỏi khán giả một câu.
   - Dòng cuối: "This is a scenario, not a forecast."

Mọi cảnh có số đều điền `source`. Không dùng số giá dầu bịa; nếu nói giá thì chỉ dùng "Brent briefly topped $120 on 9 March 2026" (nguồn: iemed.org).
