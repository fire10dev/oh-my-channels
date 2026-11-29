# Lô 2 "màu nước": 10 bản nhạc không lời ~3 phút (FORMULA.md: thể loại thật, hook 2 ô, ~120 BPM).
import os
OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../out/music"))
SOFT = "instrumental only, no vocals, catchy 2-bar hook repeated, bright and friendly for babies, soft high end, no harsh cymbals, no heavy sub-bass, clean mix"
W = [
 ("w01", 120, "C major", "upbeat disco-pop, four-on-the-floor soft kick, funky bass, string stabs, glockenspiel lead"),
 ("w02", 118, "F major", "funky house, warm piano chords, plucky synth lead, hand claps"),
 ("w03", 122, "G major", "tropical house, steel drums, marimba lead, warm bass, shakers"),
 ("w04", 116, "D major", "nu-disco, groovy bass guitar, rhodes chords, sparkly synth arps"),
 ("w05", 124, "Bb major", "electro swing, muted trumpet hook, upright bass, swing drums, clarinet"),
 ("w06", 120, "A major", "cumbia pop, accordion hook, guiro, light percussion, bouncy bass"),
 ("w07", 110, "E major", "afrobeats pop, kalimba hook, soft log drums, shakers, warm bass"),
 ("w08", 126, "C major", "happy eurodance, bright synth lead, piano stabs, soft kick"),
 ("w09", 112, "G major", "synth-funk, talk-box style synth melody, slap bass, claps"),
 ("w10", 100, "F major", "gentle bossa pop, nylon guitar, flute hook, soft shaker, calm"),
]
for k, bpm, key, cap in W:
    open(f"{k}.toml", "w").write(f'''caption = "{cap}, {SOFT}"
lyrics = """[Instrumental]"""
instrumental = true
duration = 180
bpm = {bpm}
keyscale = "{key}"
timesignature = "4"
batch_size = 1
audio_format = "wav"
backend = "mlx"
save_dir = "{OUT}/ace-{k}"
''')
print("ok")
