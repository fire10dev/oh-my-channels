# Metadata for the 9 Shorts → ../metadata/<ID>/{meta.json, description.txt, subtitles.vi.srt} + ../metadata/README.md
# meta.json follows shared/youtube/yt.mjs (title, description, tags, categoryId, selfDeclaredMadeForKids, containsSyntheticMedia).
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT.parent / "metadata"
DATA = json.loads((ROOT / "public/data.json").read_text())
FOOT = ("—\nVideo của kênh, không liên kết với Marvel Studios hay Disney. Tên phim chỉ dùng để nhắc tới nội dung phim. "
        "Hình là sơ đồ minh họa do kênh tự vẽ. Giọng đọc tạo bằng AI. Nhạc: Flow Music của kênh.")
TAGS = ["Avengers Doomsday", "khoa học", "vật lý", "vũ trụ", "Khoa học vui vẻ", "MindToBurn", "shorts"]

M = {
 "S1": dict(title="Hai Trái Đất đâm nhau như Avengers: Doomsday? Khoa học nói: KHÔNG KỊP #shorts",
  hook="Trong Avengers: Doomsday, Trái Đất của các vũ trụ khác lao vào nhau. Ngoài đời, chúng vỡ vụn trước khi kịp chạm 🌍💥🌍",
  facts=["🌙 Mặt Trăng cách ta 384.000 km mà đã tạo ra thủy triều mỗi ngày.",
         "⚖️ Một Trái Đất thứ hai nặng gấp 81 lần Mặt Trăng, nên ở cùng khoảng cách thủy triều sẽ mạnh gấp khoảng 80 lần.",
         "🪨 Vào trong giới hạn Roche (với hai hành tinh như nhau, ước chừng 15.000 km), lực hút chênh lệch xé hai hành tinh thành mảnh."],
  q="Bạn muốn kênh soi cảnh nào tiếp theo trong phim?", src="NASA (khoảng cách Trái Đất–Mặt Trăng, tỉ lệ khối lượng); giới hạn Roche tự tính theo công thức cho vật thể lỏng 2,44 R.",
  tags=["giới hạn Roche", "thủy triều", "Trái Đất", "Mặt Trăng"]),
 "S2": dict(title="Trái Đất từng bị một hành tinh đâm THẬT, và đó là lý do có Mặt Trăng #shorts",
  hook="Hành tinh đâm vào Trái Đất không chỉ có trong Avengers: Doomsday. Chuyện đó đã xảy ra 4,5 tỷ năm trước 🌍☄️🌙",
  facts=["☄️ Theia, một hành tinh cỡ Sao Hỏa, đâm sượt vào Trái Đất non.",
         "🌙 Mảnh vỡ văng ra quỹ đạo rồi gom lại thành Mặt Trăng.",
         "🧪 Đá Mặt Trăng của Apollo có đồng vị oxy gần như trùng đá Trái Đất.",
         "🔥 Năm 2023, một nghiên cứu đề xuất tàn tích Theia có thể là hai khối đá khổng lồ sâu gần 3.000 km trong lớp manti (vẫn là giả thuyết)."],
  q="Mỗi đêm nhìn Mặt Trăng, bạn có nghĩ tới vụ va chạm này không?", src="Young et al. 2016 (Science 351:493); Yuan et al. 2023 (Nature 623:95).",
  tags=["Theia", "Mặt Trăng", "va chạm lớn", "địa chất"]),
 "S3": dict(title="Vũ trụ khác từng đụng vào vũ trụ của ta? Các nhà khoa học đã đi tìm #shorts",
  hook="Trong Avengers: Doomsday, các vũ trụ va vào nhau. Các nhà vật lý đã thật sự đi tìm dấu vết của chuyện này 🫧🫧",
  facts=["🫧 Theo giả thuyết lạm phát vĩnh cửu, vũ trụ của ta có thể chỉ là một bong bóng giữa vô số bong bóng.",
         "🎯 Nếu hai bong bóng từng chạm nhau, vết va chạm có thể in thành đốm tròn trên bức xạ nền vũ trụ.",
         "🛰️ Năm 2011, một nhóm nghiên cứu ở Anh soi dữ liệu vệ tinh WMAP: chưa thấy vết nào đủ thuyết phục.",
         "🥶 Vết Lạnh trên bầu trời đến nay vẫn chưa được giải thích trọn vẹn."],
  q="Bạn tin vũ trụ của ta là duy nhất, hay chỉ là một bong bóng?", src="Feeney et al. 2011 (PRL 107:071301); Mackenzie et al. 2017 (MNRAS 470:2328). Hình bức xạ nền trong video là hình minh họa.",
  tags=["đa vũ trụ", "bức xạ nền vũ trụ", "Cold Spot", "lạm phát vũ trụ"]),
 "S4": dict(title="Đa vũ trụ có thật không? Bản sao của bạn có thể ở cách 10^10^28 mét #shorts",
  hook="Avengers: Doomsday có cả chục vũ trụ song song. Vật lý nói gì? 🤯",
  facts=["🧱 Nhà vật lý Max Tegmark chia đa vũ trụ thành 4 tầng.",
         "♾️ Tầng 1: nếu không gian vô hạn, mọi cách sắp xếp hạt sẽ lặp lại, kể cả một bản sao của bạn.",
         "📏 Tegmark ước tính bản sao gần nhất cách ta khoảng 10^(10^28) mét.",
         "❓ Nhưng ta chưa biết vũ trụ có vô hạn không, và chưa ai thấy vũ trụ nào khác."],
  q="Nếu gặp bản sao của mình, bạn sẽ hỏi gì đầu tiên?", src="Tegmark 2003, \"Parallel Universes\", Scientific American 288(5).",
  tags=["đa vũ trụ", "Max Tegmark", "vũ trụ song song", "vô hạn"]),
 "S5": dict(title="Ngày tận thế THẬT của vũ trụ còn đáng sợ hơn Avengers: Doomsday #shorts",
  hook="Phim tên Doomsday. Vật lý cũng có một kịch bản tận thế: phân rã chân không 😱",
  facts=["⚛️ Khối lượng hạt Higgs cho thấy vũ trụ có thể chưa ở trạng thái ổn định nhất.",
         "🫧 Nếu chuyển sang trạng thái sâu hơn ở một điểm, một bong bóng sẽ nở ra gần bằng tốc độ ánh sáng.",
         "😴 Tin vui: theo tính toán, nếu có thì chuyện này cũng lâu hơn tuổi vũ trụ (13,8 tỷ năm) rất, rất nhiều lần."],
  q="Biết chuyện này rồi, tối nay bạn có ngủ ngon không?", src="Coleman & De Luccia 1980 (PRD 21:3305); Andreassen, Frost & Schwartz 2018 (PRD 97:056006).",
  tags=["phân rã chân không", "hạt Higgs", "tận thế", "vật lý"]),
 "S6": dict(title="Du hành thời gian như Avengers: được không? Hawking từng mở tiệc thử #shorts",
  hook="Các Avengers từng quay về quá khứ. Vật lý có cấm chuyện đó không? ⏳",
  facts=["🛰️ Đồng hồ vệ tinh GPS chạy nhanh hơn dưới đất khoảng 38 micro giây mỗi ngày và phải chỉnh liên tục.",
         "🌀 Thuyết tương đối không cấm hẳn việc về quá khứ, ví dụ lỗ sâu xuyên không gian.",
         "⚠️ Nhưng giữ lỗ sâu mở cần vật chất năng lượng âm mà chưa ai tìm thấy đủ.",
         "🥂 Ngày 28/6/2009, Stephen Hawking mở tiệc cho người du hành thời gian, gửi thiệp sau khi tiệc xong. Không ai đến."],
  q="Nếu được đi một chiều, bạn chọn quá khứ hay tương lai?", src="Ashby 2003 (Living Reviews in Relativity 6:1); Morris & Thorne 1988 (Am. J. Phys. 56:395).",
  tags=["du hành thời gian", "Stephen Hawking", "GPS", "lỗ sâu", "thuyết tương đối"]),
 "S7": dict(title="Tia vũ trụ cho siêu năng lực như Bộ Tứ Siêu Đẳng? Sự thật kỳ lạ hơn #shorts",
  hook="Bộ Tứ Siêu Đẳng có siêu năng lực nhờ tia vũ trụ. Ngoài đời, tia vũ trụ cho phi hành gia thấy... pháo hoa trong mắt ✨👁️",
  facts=["☄️ Tia vũ trụ là các hạt năng lượng rất cao đến từ Mặt Trời và các vụ nổ sao xa.",
         "👁️ Từ Apollo 11, phi hành gia kể rằng nhắm mắt vẫn thấy chớp sáng: đó là hạt bay xuyên qua mắt.",
         "🧬 Chúng làm hỏng ADN và tăng nguy cơ ung thư, nên NASA giới hạn liều phóng xạ cả sự nghiệp."],
  q="Bạn có dám lên trạm vũ trụ để thấy pháo hoa trong mắt không?", src="NASA (hiện tượng chớp sáng của phi hành gia; tiêu chuẩn NASA-STD-3001).",
  tags=["tia vũ trụ", "phi hành gia", "Apollo 11", "Bộ Tứ Siêu Đẳng", "NASA"]),
 "S8": dict(title="Người đột biến như X-Men có thật! (chỉ là khiêm tốn hơn) #shorts",
  hook="Các dị nhân X-Men có siêu năng lực nhờ đột biến. Loài người thật cũng có 'dị nhân' 🧬",
  facts=["🦴 Một gia đình ở Mỹ mang đột biến gen LRP5 có xương đặc bất thường, một người gặp tai nạn xe không gãy xương nào.",
         "🤿 Người Bajau sống nhờ lặn biển có lá lách to hơn khoảng 50%.",
         "🏔️ Người Tây Tạng sống khỏe nơi thiếu oxy nhờ phiên bản gen EPAS1 thừa hưởng từ người Denisova."],
  q="Bạn muốn có đột biến gì?", src="Boyden et al. 2002 (NEJM 346:1513); Ilardo et al. 2018 (Cell 173:569); Huerta-Sánchez et al. 2014 (Nature 512:194).",
  tags=["đột biến gen", "X-Men", "người Bajau", "Denisova", "di truyền"]),
 "S9": dict(title="Con người gọi được sét như Thor, không cần búa! #shorts",
  hook="Thor trở lại trong Avengers: Doomsday cùng sấm sét. Các nhà khoa học cũng gọi được sét, bằng tên lửa ⚡🚀",
  facts=["🚀 Bắn tên lửa nhỏ kéo dây đồng lên mây giông, tia sét chạy dọc dây xuống đúng chỗ.",
         "🧪 Kỹ thuật có từ thập niên 1960; trạm ở Florida gọi sét mỗi mùa hè để nghiên cứu.",
         "🔥 Tia sét nóng khoảng 30.000 °C, gấp khoảng 5 lần bề mặt Mặt Trời.",
         "🌍 Mỗi giây Trái Đất có khoảng 40 tia sét."],
  q="Bạn có dám đứng xem người ta gọi sét không?", src="NOAA/NWS (nhiệt độ sét); Christian et al. 2003 (JGR 108:4005); trạm ICLRT, Camp Blanding, Florida.",
  tags=["sét", "Thor", "tên lửa gọi sét", "thời tiết"]),
}

def srt_time(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{sec:02},{ms:03}"

lines = ["# Metadata 9 Short Avengers: Doomsday (nháp 2026-12-19)", "",
         "Cài đặt khi đăng: nội dung tổng hợp **Có** (giọng AI) · không dành cho trẻ em · danh mục 27 (Giáo dục).",
         "Lịch gợi ý: 2 Short/ngày, 12:00 và 19:00 (+07). Owner tự hẹn giờ.", "", "| Mã | Tiêu đề | Thumbnail |", "|---|---|---|"]
for sid, m in M.items():
    d = OUT / sid; d.mkdir(parents=True, exist_ok=True)
    desc = "\n".join([m["hook"], "", *m["facts"], "", "💬 " + m["q"], "", "Nguồn: " + m["src"], "",
                      "#AvengersDoomsday #KhoaHocVuiVe #shorts", "", FOOT])
    assert len(m["title"]) <= 100, (sid, len(m["title"]))
    (d / "description.txt").write_text(desc + "\n")
    (d / "meta.json").write_text(json.dumps({"title": m["title"], "description": desc, "tags": m["tags"] + TAGS,
        "categoryId": "27", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True}, ensure_ascii=False, indent=1))
    subs = [p for s in DATA[sid]["scenes"] for p in s["phrases"]]
    (d / "subtitles.vi.srt").write_text("\n".join(f"{i}\n{srt_time(p['start'])} --> {srt_time(p['end'])}\n{p['text']}\n" for i, p in enumerate(subs, 1)))
    lines.append(f"| {sid} | {m['title']} | `out/thumbs/{sid}-thumb.png` |")
(OUT / "README.md").write_text("\n".join(lines) + "\n")
print("ok", len(M))
