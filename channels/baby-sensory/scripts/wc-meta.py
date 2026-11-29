# metadata/wNN.json cho lô màu nước (nhạc không lời).
import json
FIX = """For babies and toddlers · Soft watercolor colors, gentle pace.
Instrumental music generated with AI (ACE-Step). Characters and animation by Beebubeebo.
Not a substitute for playing and talking with your baby. WHO recommends no screen time for babies under 1 year, and no more than 1 hour a day for children aged 2–4. If you do watch, please watch together.
https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more"""
N = {"dragon": "Dragon Fruit", "star": "Star Fruit", "chom": "Rambutan", "mang": "Mangosteen", "cam": "Orange", "dua": "Watermelon"}
V = [("w01", "dragon", "Disco", "🪩", ["star", "chom", "mang"]), ("w02", "star", "House Party", "⭐", ["chom", "mang", "cam"]),
     ("w03", "chom", "Tropical Dance", "🌴", ["mang", "cam", "dua"]), ("w04", "mang", "Groove", "💜", ["star", "dua", "chom"]),
     ("w05", "cam", "Swing", "🎺", ["dragon", "star", "mang"]), ("w06", "dua", "Fiesta", "🍉", ["cam", "chom", "star"]),
     ("w07", "dragon", "Beat", "🥁", ["cam", "dua", "mang"]), ("w08", "star", "Jump", "🎉", ["dragon", "dua", "chom"]),
     ("w09", "chom", "Funk", "🎶", ["star", "cam", "dragon"]), ("w10", "mang", "Bossa Nova", "🌙", ["dua", "dragon", "cam"])]
for k, h, g, e, p in V:
    t = f"{N[h]} {g} {e} Watercolor Fruit Dance · Baby Sensory Music"
    own = f"{N[h]} dances in a soft watercolor garden while {N[p[0]]}, {N[p[1]]} and {N[p[2]]} come in pairs to dance along. Instrumental dance music for babies and toddlers."
    m = {"title": t, "description": f"{own}\n\n{FIX}", "tags": ["baby sensory", "watercolor", "fruit dance", "baby music", "dance party", "Beebubeebo"],
         "categoryId": "10", "selfDeclaredMadeForKids": True, "containsSyntheticMedia": True}
    assert len(t) <= 100
    json.dump(m, open(f"metadata/{k}.json", "w"), ensure_ascii=False, indent=1); open(f"metadata/{k}.desc.txt", "w").write(m["description"])
print("ok")
