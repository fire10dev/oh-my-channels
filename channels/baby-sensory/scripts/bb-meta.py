# Sinh metadata/vNN.json cho yt.mjs (tiêu đề/mô tả theo note first-10-videos, mô tả khớp hình đã dựng).
import json, os
FIX = """For babies 6–12 months · High contrast, gentle pace.
Music and vocals generated with AI (ACE-Step). Characters and animation by Beebubeebo.
Not a substitute for playing and talking with your baby. WHO recommends no screen time for babies under 1 year, and no more than 1 hour a day for children aged 2–4. If you do watch, please watch together.
https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more"""
PD = "Traditional nursery rhyme (public domain). New arrangement."
OG = "Original song by Beebubeebo."
V = [
 ("v01", "Are You Sleeping? 🔔", "Dragon Fruit is fast asleep. Can the little bell wake him up? A gentle wake-up song for babies.", PD),
 ("v02", "Twinkle Twinkle Little Star ⭐", "Little Drop glows like a star while the fruit friends sway under the night sky.", PD),
 ("v03", "Where's Banana? Peek-a-Boo! 🍌", "Banana is hiding behind the big leaf. Peek-a-boo! A playful hide-and-seek song.", OG),
 ("v04", "Pat-a-Cake 🎂", "Strawberry and Banana bounce while a big round cake grows and grows. Clap along with your baby!", PD),
 ("v05", "Row, Row, Row Your Boat 🍊", "Orange and friends bob gently on the waves. A calm, swaying song for babies.", PD),
 ("v06", "One Little Touch 🌈", "One little touch and each fruit friend glows with color. Red, yellow, orange, pink!", OG),
 ("v07", "Here We Go Round the Mulberry Bush 🫐", "Three little blueberries dance round and round the berry bush.", PD),
 ("v08", "Bouncy Berry 🍓", "Strawberry bounces up and down, higher and higher, with her friends.", OG),
 ("v09", "Ring-a-Ring o' Roses 🍉", "Watermelon and friends dance in a ring… a-tishoo! We all fall down!", PD),
 ("v10", "Wave Bye-Bye 👋", "All the fruit friends wave bye-bye, then Little Drop gets sleepy. A soft goodbye song.", OG),
]
os.makedirs("metadata", exist_ok=True)
for k, song, own, src in V:
    t = f"{song} Beebubeebo & Friends · High Contrast · Ages 6–12m"
    assert len(t) <= 100, (k, len(t))
    m = {"title": t, "description": f"{own}\n{src}\n\n{FIX}", "tags": ["baby sensory", "high contrast", "nursery rhymes", "baby songs", "fruit", "Beebubeebo"],
         "categoryId": "10", "selfDeclaredMadeForKids": True, "containsSyntheticMedia": True}
    json.dump(m, open(f"metadata/{k}.json", "w"), ensure_ascii=False, indent=1)
    print(k, len(t), t)
