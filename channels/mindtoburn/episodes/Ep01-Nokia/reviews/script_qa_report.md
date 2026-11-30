# Script QA — L001 Nokia: The Fall of a Giant (V3.1)

Ngày: 2026-11-30 · Reviewer: Claude · Lượt 2: **đối chiếu nguồn gốc** (bản tải về ngày 2026-11-30) · Chưa sửa script, chờ owner duyệt.

## Kết luận
- Số liệu và ngày tháng chính đều **khớp nguồn**: 150M, Q4 2012 4.4M/2.2M, Lumia 10–11/2011, N9, Microsoft 03/09/2013 và 25/04/2014, Instagram 20/11/2013.
- **2 lỗi Critical**:
  - C1: câu Ch6 tự mâu thuẫn với central question.
  - C2: Ch6 diễn đạt sai ý của Nokia trong báo cáo Q4 2011, cả về thời điểm lẫn câu chữ. On-screen evidence cũng đang dựa vào câu đó.
- **4 Major, 7 Minor.** Còn 4 fact chưa có nguồn gốc trong lượt này (cuối file).

## Nguồn đã đối chiếu
| Mã | Tài liệu | Trạng thái |
|---|---|---|
| S1 | Nokia stock exchange release, Feb 11, 2011 (6 tr.) | ✅ đọc |
| S2 | Nokia Q4 2011 interim report, **Jan 26, 2012** (60 tr.) | ✅ đọc |
| S3 | Nokia Form 20-F 2011 (296 tr.) | ✅ tìm theo từ khóa |
| S4 | Nokia Q4 & FY 2012 interim report (Nasdaq) | ✅ đọc |
| S5 | PCWorld N97 review, Jun 17, 2009 | ✅ |
| S6 | TechRadar N97 review | ✅ |
| S7 | TechCrunch, Oct 22, 2013 | ✅ |
| S8 | The Guardian, Nov 20, 2013 (qua web.archive.org, trang gốc chặn bot) | ✅ |
| S9 | Microsoft News, Sept 3, 2013 và Apr 25, 2014 | ✅ |

## Critical

### C1 — Ch6: câu kết tự phủ định thesis
- **Câu gốc:** "The bridge was not failing because the future had been announced."
- **Vấn đề:** câu này phủ nhận hoàn toàn vai trò của announcement. Nó mâu thuẫn với central question và với câu ngay trước ("the announcement made the transition risk more immediate").
- **Sửa:** "The bridge wasn't failing **only** because the future had been announced."

### C2 — Ch6: thời điểm và câu chữ của Nokia bị diễn đạt sai
- **Câu gốc:**
  - "By the end of 2011, Nokia acknowledged Symbian demand was deteriorating faster than expected. Its reporting described volumes declining faster than anticipated amid changing market conditions and competitive pressure."
  - On-screen: `NOKIA, Q4 2011: SYMBIAN VOLUMES DECLINING FASTER THAN ANTICIPATED`
- **Nguồn S2, trang báo cáo ngày 26/01/2012:**
  > "In certain markets, there has been an acceleration of the anticipated trend towards lower-priced smartphones with specifications that are different from Symbian's traditional strengths, which has contributed to a faster decline of our Symbian volumes than we anticipated."
  >
  > "As a result of the changing market conditions, combined with our increased focus on Lumia, we now believe we will sell fewer Symbian devices than previously anticipated."
- **Ba chỗ sai:**
  1. Nokia thừa nhận vào **26/01/2012** (báo cáo quý 4/2011), không phải "by the end of 2011".
  2. Nokia nói **volumes** giảm nhanh hơn dự kiến, không dùng chữ "demand deteriorating". "Demand" là suy diễn của script.
  3. Nguyên nhân Nokia nêu là **xu hướng smartphone giá rẻ tăng tốc** và **việc tập trung vào Lumia**. Script tóm thành "competitive pressure", làm mất đúng chi tiết đáng giá nhất: chính Nokia thừa nhận việc dồn sức cho Lumia góp phần làm Symbian bán ít đi. Chi tiết này ủng hộ thesis mà không cần phim tự diễn giải.
- **Đề xuất VO:**
  > "In January 2012, reporting on the last quarter of 2011, Nokia said Symbian volumes were falling faster than it had anticipated. It pointed to a faster shift toward lower-priced smartphones—and to its own increased focus on Lumia."
- **On-screen (trích nguyên văn S2):** `"…a faster decline of our Symbian volumes than we anticipated." — Nokia, Q4 2011 report, Jan 26, 2012`

## Major

| # | Chương | Câu gốc | Vấn đề | Đề xuất |
|---|---|---|---|---|
| M1 | Ch7 | "arrived as an official Windows Phone app in November 2013. Its first version launched without video capture or upload." | S8: ứng dụng ra mắt ngày 20/11/2013 dưới dạng **beta**. Nguồn này cũng ghi chính trang hỗ trợ của Instagram nói "can't upload or record video". Thiếu chữ "beta" thì người xem tưởng đây là bản chính thức đầy đủ. | "…arrived on Windows Phone in November 2013—as a beta, without video recording or upload." On-screen: `NOVEMBER 2013 — INSTAGRAM BETA ARRIVES ON WINDOWS PHONE` |
| M2 | Ch7 | "Lumia was gaining ground inside Nokia's smartphone business." | S4: Nokia tính tổng 15.9M smartphone trong Q4 2012, trong đó **9.3M là Asha full touch**. Lumia 4.4M chỉ hơn Symbian **bên trong Smart Devices**. Nói "smartphone business" là sai phạm vi. | "Lumia had overtaken Symbian inside Nokia's Smart Devices unit." |
| M3 | Toàn bài | Các dòng **Re-hook** trong blockquote | Không rõ re-hook có được đọc không. Nếu đọc, VO thêm khoảng 110 từ, runtime ước ~9:40, vượt target. | Owner chọn: (a) đọc re-hook và cắt chỗ khác; (b) chỉ dùng làm on-screen text. |
| M4 | Ch1 | "the company moved through rubber, cables, electronics…" | Nokia Ab (giấy), Finnish Rubber Works và Finnish Cable Works **sáp nhập** năm 1967. Script nghe như một công ty tự chuyển ngành. 🟡 Chưa có nguồn gốc trong lượt này. | "Over the decades, it merged with rubber and cable makers, then moved into electronics and telecommunications." |

## Minor

| # | Chương | Câu gốc | Vấn đề | Đề xuất |
|---|---|---|---|---|
| m1 | Prologue | "Could the company cross that distance…" | "distance" chưa được dựng trước. | "…cross that gap…" |
| m2 | Ch5 | "Symbian would continue serving its existing base while Nokia used its previous investment and transitioned toward the new system." | Đúng ý S1 nhưng là văn press-release, đọc lên nặng. S1 có chi tiết mạnh hơn: **200 million Symbian owners**. | "Symbian became what Nokia called a 'franchise platform'—still selling to an installed base of 200 million owners while Nokia moved to the new system." |
| m3 | Ch5 | "Then came a number that captured the scale of the problem." | 150M là kỳ vọng doanh số (S1: "expects to sell approximately 150 million more Symbian devices in the years to come"), không phải "vấn đề". | "Then came a number that showed how much the old platform still had to carry." |
| m4 | Ch4 | "MeeGo had been moved into a longer-term role." | S1 và S3 viết: "an open-source, mobile operating system project… longer-term market exploration". | "MeeGo became an open-source project for longer-term exploration." |
| m5 | Epilogue | "A bridge between them could not hold." | "could not" nghe như tất yếu, trái guardrail. | "The bridge between them did not hold." |
| m6 | Ch2 | "Nokia recognized… / Nokia understood the mass market." | Hai câu liền nhau, nghĩa gần nhau. Ứng viên cắt đầu tiên nếu dư runtime. | Bỏ câu thứ hai. |
| m7 | Ch3, notes | "centre" / "centrepiece" | Lẫn chính tả Anh–Anh; ảnh hưởng subtitle. | Thống nhất US: "center". |

## Fact đã khớp nguồn (giữ nguyên)
| Câu trong script | Nguồn | Trích dẫn ngắn |
|---|---|---|
| Windows Phone = primary smartphone platform, 11/02/2011 | S1 | "Windows Phone as its primary smartphone platform" |
| ~150 triệu Symbian, là kỳ vọng | S1 | "expects to sell approximately 150 million more Symbian devices" |
| Symbian "leveraging previous investment" | S1 | "franchise platform, leveraging previous investments" |
| N9 ra mắt sau khi đã chọn Windows Phone; bán quý 4/2011 | S1, S3 | "still plans to ship a MeeGo-related product later this year"; "available to consumers in the fourth quarter 2011" |
| Lumia công bố 10/2011, Lumia 800 bán 11/2011 | S3 | "went on sale… in six major European markets during November 2011" |
| Q4 2012: 4.4M Lumia, 2.2M Symbian, động từ "shipped" | S4 | "we shipped 6.6 million Smart Devices units, of which 4.4 million were Lumia" |
| N97 "less refined and less predictable" | S5, S6 | PCWorld: "lacks the refinement of other OSs"; TechRadar: "Unpredictable OS" |
| Instagram đến muộn trên Windows Phone | S7 | iOS ~3 năm, Android từ 04/2012 |
| Microsoft công bố 03/09/2013, hoàn tất 25/04/2014, chỉ mua Devices & Services | S9 | "purchase substantially all of Nokia's Devices & Services business" |

## Chưa kiểm bằng nguồn gốc (làm trước picture lock)
- 🟡 1865 Fredrik Idestam, sáp nhập 1967 (nguồn: nokia.com/about-us/company/our-history).
- 🟡 Elop làm CEO 09/2010, ngày gửi memo Burning Platform (thường ghi 08/02/2011). Script viết "Days later" nên an toàn.
- 🟡 iPhone công bố 09/01/2007.
- 🟡 Nội dung memo: nếu đưa lên màn hình, phải lấy nguyên văn từ bản công bố, không dùng bản báo chí trích lại.

## Chuẩn bị cho TTS (lưu vào pronunciation_guide, không sửa script chính)
- Bỏ markup trước TTS: `**`, `---` (em dash) đổi thành ngắt nghỉ, bỏ `\` cuối dòng.
- Cách đọc: 1865 = "eighteen sixty-five"; 3310 = "thirty-three ten"; N97 = "N ninety-seven"; N9 = "N nine"; Lumia 800 = "Lumia eight hundred".
- Tên riêng cần nghe kỹ: Symbian (SIM-bee-ən), MeeGo (MEE-go), Lumia (LOO-mee-ə), Elop (EE-lop).

---

## Bổ sung 2026-11-30 (đêm, agent:night): kiểm nguồn gốc các mốc còn lại
| Mốc | Kết luận | Nguồn gốc | Trích ngắn |
|---|---|---|---|
| 1865, Fredrik Idestam | ✅ Đúng năm. Nokia gọi là nhà máy **bột gỗ** (wood pulp) ở ghềnh Tammerkoski; "making paper" chấp nhận được. | [Nokia Form 20-F 2014](https://www.nokia.com/sites/default/files/2018-11/nokia_form_20-f_2014_1.pdf) | "set up his first wood pulp mill at the Tammerkoski Rapids" |
| 1967 sáp nhập (Nokia Ab + Finnish Rubber Works + Finnish Cable Works) | ✅ | Như trên | "In 1967, we took our current form as Nokia Corporation" |
| Elop CEO "September 2010" | ✅ Công bố 10/09/2010, hiệu lực **21/09/2010** | [Nokia trong Form 6-K](https://www.sec.gov/Archives/edgar/data/924613/000110465910047964/a10-17206_16k.htm) | "as of September 21, 2010" |
| Memo Burning Platform | 🟡 Không có bản Nokia công bố chính thức. Bản rò rỉ lên Engadget 08/02/2011. Script viết "In February 2011" + "Days later" → an toàn. Không đưa nguyên văn memo lên màn hình. | [Engadget 08/02/2011](https://www.engadget.com/2011-02-08-nokia-ceo-stephen-elop-rallies-troops-in-brutally-honest-burnin.html) | — |
| iPhone công bố 09/01/2007 | ✅ (mở bán Mỹ 29/06/2007) | [Apple Newsroom 09/01/2007](https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/) | "Apple® today introduced iPhone" |

Kiểm bằng Codex (đọc nguồn), Claude rà lại. Q4 2011 quote đã được kiểm nguyên văn trước đó (script dòng 635).

## Runtime scratch VO (Kokoro `am_michael`, speed 1.0, nghỉ 0,7 s giữa đoạn)
| Phần | Mục tiêu | Đo được | Lệch |
|---|---|---|---|
| Prologue | 0:50 | 0:55 | +5 |
| Ch1 | 0:25 | 0:31 | +6 |
| Ch2 | 0:55 | 0:59 | +4 |
| Ch3 | 1:25 | 1:39 | +14 |
| Ch4 | 0:55 | 1:13 | +18 |
| Ch5 | 1:25 | 1:39 | +14 |
| Ch6 | 1:25 | 1:44 | +19 |
| Ch7 | 1:15 | 1:26 | +11 |
| Epilogue | 0:25 | 0:29 | +4 |
| **Tổng VO** | **9:00** | **10:36** | **+96 s** |
Rough cut (thêm 1,2 s giữa chương + intro/outro) ≈ 10:51. Vượt gate 9:30 → **đề xuất cắt, CHƯA áp dụng** (chủ kênh quyết):
1. **Ch2** (theo runtime gate): bỏ "Nokia understood the mass market." (m6) và "Nokia helped define what a mobile phone should be." (~-5 s).
2. **Ch4** (+18 s): gộp "The N9 was not the start of a new mass-market direction." + "It was a glimpse of a road Nokia had decided not to follow." thành câu sau; bỏ "MeeGo had been moved into a longer-term role." nếu đã có chữ trên màn hình (~-8 s).
3. **Ch3**: bỏ "The competition was moving." và gộp "It was the product people touched, saw, and judged." vào câu trước (~-6 s).
4. **Ch6**: bỏ "The old platform needed confidence… Nokia needed both at once." (đã có hình cây cầu nói thay) (~-9 s).
5. **Ch5**: rút "Symbian would continue serving its existing base…" theo m2 (~-5 s).
6. Hoặc tăng speed Kokoro 1.0 → 1.08 (giữ pause) ≈ -45 s; nhưng plan dặn không đọc nhanh để ép thời lượng.
Cắt 1–5 ≈ -33 s → ~10:18; vẫn > 9:30. Muốn ≤ 9:30 cần thêm ~50 s: hoặc chấp nhận LONG ~10 phút, hoặc cắt sâu Ch6/Ch7.
