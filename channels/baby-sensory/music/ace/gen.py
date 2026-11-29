# Sinh toml ACE-Step cho video 2–10 (lời lấy từ note baby-sensory-first-10-videos).
import os
OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../out/music"))
BASE = "warm clear female vocal, slow articulate singing for babies, soft mix, smooth high end, no harsh cymbals, no heavy sub-bass"
def V(*ls): return "\n".join(ls)
PD = lambda n, v: "\n\n".join(f"[Verse {i+1}]\n{v}" for i in range(n))
S = {
 "v02": ("twinkle_twinkle", 180, 88, "C major", "dreamy gentle synth-pop lullaby nursery rhyme, music box, celesta, soft warm pad, sparkle chimes, " + BASE,
   "[Verse 1]\nTwinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky.\nTwinkle, twinkle, little star,\nHow I wonder what you are!\n\n[Verse 2]\nWhen the blazing sun is gone,\nWhen he nothing shines upon,\nThen you show your little light,\nTwinkle, twinkle, all the night.\nTwinkle, twinkle, little star,\nHow I wonder what you are!\n\n[Verse 3]\nTwinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky.\nTwinkle, twinkle, little star,\nHow I wonder what you are!"),
 "v03": ("wheres_banana", 160, 96, "G major", "light gentle reggae children's song, ukulele skank, soft marimba, warm bass, rim clicks, playful, " + BASE,
   "[Verse 1]\nWhere is Banana? Where can he be?\nHiding, hiding, behind the tree!\nOne, two, three... Peek-a-boo!\nHello, Banana! I see you!\n\n[Verse 2]\nWhere is Banana? Over here?\nHiding, hiding, peek and peer!\nOne, two, three... Peek-a-boo!\nHello, Banana! I see you!\n\n[Verse 3]\nWhere is Dragon Fruit? Where can she be?\nHiding, hiding, behind the tree!\nOne, two, three... Peek-a-boo!\nHello, friends! I see you!"),
 "v04": ("pat_a_cake", 160, 108, "D major", "light funk children's nursery rhyme, clean funky guitar, soft clavinet, bass guitar, hand claps, gentle groove, " + BASE,
   PD(3, "Pat-a-cake, pat-a-cake, baker's man,\nBake me a cake as fast as you can;\nPat it and prick it, and mark it with B,\nPut it in the oven for baby and me.")),
 "v05": ("row_your_boat", 170, 92, "A major", "gentle bossa nova children's nursery rhyme, nylon guitar, soft flute, brushed shaker, upright bass, calm swaying, " + BASE,
   PD(3, "Row, row, row your boat,\nGently down the stream.\nMerrily, merrily, merrily, merrily,\nLife is but a dream.")),
 "v06": ("one_little_touch", 180, 116, "E major", "bright gentle disco-pop children's song, soft four-on-the-floor kick, funky bass, string stabs, sparkle synth, " + BASE,
   "[Verse 1]\nTouch, touch, touch and glow,\nLittle Drop says hello!\nStrawberry, Strawberry, red, red, red!\nBounce, bounce, bounce your head!\n\n[Verse 2]\nTouch, touch, touch and glow,\nLittle Drop says hello!\nBanana, Banana, yellow, yellow, yellow!\nWiggle, wiggle, happy fellow!\n\n[Verse 3]\nTouch, touch, touch and glow,\nLittle Drop says hello!\nOrange, Orange, orange so bright!\nSpin around, left and right!\n\n[Verse 4]\nTouch, touch, touch and glow,\nLittle Drop says hello!\nDragon Fruit, Dragon Fruit, pink, pink, pink!\nBlink, blink, blink, blink!"),
 "v07": ("mulberry_bush", 180, 100, "D major", "gentle Celtic jig children's nursery rhyme in 6/8, tin whistle, fiddle, acoustic guitar, bodhran, soft and bouncy, " + BASE,
   PD(3, "Here we go round the mulberry bush,\nThe mulberry bush, the mulberry bush.\nHere we go round the mulberry bush\nOn a cold and frosty morning.")),
 "v08": ("bouncy_berry", 160, 120, "F major", "bubblegum pop children's song, bouncy synth bass, glockenspiel, hand claps, cheerful, " + BASE,
   "[Verse 1]\nBouncy, bouncy, Strawberry,\nBounce a little, one, two, three!\nUp and down, up and down,\nBouncy Berry, round and round!\n\n[Verse 2]\nBouncy, bouncy, Strawberry,\nBounce with blueberries, one, two, three!\nUp and down, up and down,\nBouncy Berry, round and round!\n\n[Verse 3]\nBouncy, bouncy, way up high,\nBouncy Berry, touch the sky!\nUp and down! Up and down!\nBouncy Berry, safe and sound!"),
 "v09": ("ring_a_roses", 160, 110, "G major", "light gentle ska children's nursery rhyme, offbeat guitar skank, soft muted trumpet, walking bass, playful, " + BASE,
   PD(3, "Ring-a-ring o' roses,\nA pocket full of posies,\nA-tishoo! A-tishoo!\nWe all fall down.")),
 "v10": ("wave_bye_bye", 170, 98, "C major", "warm ukulele folk-pop children's goodbye song, ukulele, soft acoustic guitar, glockenspiel, gentle shaker, ends sleepy and soft, " + BASE,
   "[Verse 1]\nWave bye-bye, wave bye-bye,\nStrawberry, Banana, wave bye-bye!\nSee you soon, see you soon,\nUnder the sun and under the moon!\n\n[Verse 2]\nWave bye-bye, wave bye-bye,\nDragon Fruit, Orange, wave bye-bye!\nSee you soon, see you soon,\nUnder the sun and under the moon!\n\n[Verse 3]\nWave bye-bye, wave bye-bye,\nBlueberries, Melon, wave bye-bye!\nSee you soon, see you soon,\nUnder the sun and under the moon!\n\n[Verse 4]\nWave bye-bye, little Drop,\nYawn and stretch... and stop.\nSleepy time, sleepy time,\nBye-bye, friends, sleep fine."),
}
for k, (name, dur, bpm, key, cap, lyr) in S.items():
    ts = "6" if k == "v07" else "4"
    body = f'[Intro]\n\n{lyr}\n\n[Instrumental]\n\n[Outro]\n'
    open(f"{k}.toml", "w").write(f'''caption = "{cap}"
lyrics = """{body}"""
duration = {dur}
bpm = {bpm}
keyscale = "{key}"
timesignature = "{ts}"
vocal_language = "en"
batch_size = 1
audio_format = "wav"
backend = "mlx"
save_dir = "{OUT}/ace-{k}"
''')
    print(k, name)
