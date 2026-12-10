# Vì sao chưa làm được video kiểu @Mr.DoomStick (2026-11-25)

Nguồn: ảnh chụp trang kênh (7,2 N sub, 8 video) + đọc pipeline repo. **Chưa xem video nào của họ** → nhận định về dựng/chuyển động là suy luận.

## Số liệu kênh mẫu
| Video | View | Định dạng |
|---|---|---|
| Bunker Survival 1 Year | 472 N | premise phổ quát "sống sót X trong 1 năm" |
| How to Survive When It Rains for 1 Year | 633 N | như trên |
| 6 video zombie series (Day 0/33, 30 days…) | 9–34 N | serial zombie |

→ 2/8 video hit, đều là premise "1 YEAR" đơn giản, không phải serial. Cái "hay" chủ yếu là **ý tưởng + gói (title/thumbnail)**.

## Họ có gì
- Mascot cố định (mũ bucket đầu lâu) + sidekick (mũ len vàng), mặt hoảng → nhận diện ngay trên thumbnail.
- Nền minh hoạ AI chi tiết (painterly) + nhân vật nét đơn giản, nhất quán giữa các ảnh.
- Truyện kể ngôi thứ nhất, bộ đếm ngày, stakes tăng dần (đoán từ title: "Day 33", "No one leaves").
- Thumbnail: 1–3 chữ to, 1 con số thời gian, 1 cảm xúc.

## Mình đang có
| Kênh | Hình | Nội dung |
|---|---|---|
| off-limits-life | vẽ bằng code (shape), "Sử dụng AI = Không" | explainer có số liệu |
| tiny-leg-theory | stickman pose/prop vẽ bằng code | listicle self-help (8 lý do trì hoãn) |
| rice-and-empires | ảnh AI (Nano Banana qua `shared/imagegen/agy_gen.py`) | lịch sử |
| Skill | `.claude/skills/remotion-best-practices` (117 file) | — |

## Đánh giá 3 giả thuyết
- 🔴 Thiếu skill Remotion/Hyperframe: sai phần lớn. Video kiểu này chủ yếu là ảnh tĩnh + pan/zoom + giọng kể; Remotion skill đã có.
- 🟠 Thiếu asset: đúng một phần. Đã có máy sinh ảnh; thiếu **character sheet khoá cứng + style bible** để nhân vật giống nhau mọi cảnh.
- 🟠 Agent chưa train đủ: đúng một phần, nhưng là thiếu **spec viết truyện** (hook 15 s, stakes/cliffhanger mỗi ~60 s, đếm ngày), không phải "train". Prompt hiện tại viết listicle/explainer.
- 🔴 Thiếu thật (không nằm trong 3 lý do): **chọn format/premise** + **gói thumbnail/title** + **mascot IP**.

## Hướng làm thử
1. Teardown 1 video hit (Bunker 1 Year): transcript, đếm cảnh/phút, chuyển động, cấu trúc truyện.
2. Pilot 1 tập "Survive X for 1 Year" với mascot riêng (không sao chép mascot của họ): character sheet → ảnh có reference → Remotion Ken Burns + TTS.
