"""The Petty Ghost episode builder: script.json -> Kokoro VO -> timeline.json (Remotion) -> mixed audio.
Usage (run with shared/tts/.venv/bin/python):
  pg.py tts      EP_DIR [long|shN]   # one wav per line (cached by hash of speaker+text+voice)
  pg.py timeline EP_DIR [long|shN]   # place lines/beats on a clock, write <part>/timeline.json + public copy
  pg.py mix      EP_DIR [long|shN]   # VO + music cues (ducked) + sfx -> <part>/mix.wav, loudnorm -14 LUFS
EP_DIR = channels/the-petty-ghost/episodes/EpNN-Name. Script: EP_DIR/long/script.json or EP_DIR/shorts/shN.json.
"""
import hashlib, json, pathlib, re, subprocess, sys
import numpy as np, soundfile as sf

ROOT = pathlib.Path(__file__).resolve().parents[1]
REPO = ROOT.parents[1]
TTS = REPO / 'shared' / 'tts'
LIB = REPO / 'shared' / 'library'
YTA = LIB / 'music' / 'yt-audio-library'
SON = LIB / 'sfx' / 'sonniss-gdc2026' / 'Sonniss.com-GDC2026-GameAudioBundle'
MNK = REPO / 'channels' / 'ma-no-ke' / 'video' / 'public' / 'common' / 'sfx'
PUB = REPO / 'channels' / 'ma-no-ke' / 'video' / 'public' / 'pg'
SR = 48000
FPS = 30

# speaker -> (kokoro voice mix, speed, pitch, extra ffmpeg filter)
CAST = {
    'MN': ([('am_michael', .6), ('am_fenrir', .4)], 0.98, 0.95, 'aecho=0.8:0.5:45:0.12'),
    'BR': ([('bm_fable', .7), ('am_puck', .3)], 0.92, 1.16, 'vibrato=f=5.5:d=0.12,aecho=0.8:0.4:30:0.10'),
    'L1': ([('bf_emma', 1)], 1.05, 1.0, 'anull'),
    'L2': ([('bf_isabella', 1)], 1.05, 1.02, 'anull'),
}
GAP = 0.32          # silence between lines inside a beat
BEAT_PAUSE = 0.40   # default pause after a beat

MUSIC = {  # cue -> (file, gain dB under voice)
    'drone': ('Veil of mysteries. - Patrick Patrikios.mp3', -20),
    'bed': ('Slow Sneak Up - Godmode.mp3', -24),
    'warm': ('Forest Lullabye - Asher Fulero.mp3', -22),
    'sneak': ("In The Bushes Creepin' - The Soundlings.mp3", -23),
    'tense': ('Midnight Trace - Jimena Contreras.mp3', -21),
    'sad': ("A Flute's Mourning - Aakash Gandhi.mp3", -21),
    'swell': ('Veil of mysteries. - Patrick Patrikios.mp3', -16),
    'ruling': ('Spooked - Mini Vandals.mp3', -23),
    'outro': ('Spooked - Mini Vandals.mp3', -20),
    'sting': ('Veil of mysteries. - Patrick Patrikios.mp3', -14),
}
SFX = {  # name -> (path, gain dB, loop?)
    'wind': ('SYN:wind', -26, True),
    'roomtone': ('SYN:room', -38, True),
    'fire': (SON / 'Epic Stock Media - Synthesized Nature Loops and Sounds' / 'FIREBurn_Loop Elements Fire Crackling Crunchy Flame Burn 03_ESM_SNLS.wav', -30, True),
    'rain': (MNK / 'mua.wav', -26, True),
    'rooster': (MNK / 'gagay.wav', -22, False),
    'creak': (SON / '344 Audio - Cinema Experience Vol. 1' / 'FOLYProp_Sitting Down, Creaky Seat, Squeaks 3_344 Audio_CInema Experience.wav', -16, False),
    'doorcreak': (SON / 'Cinematic Sound Design - Cartoon Impacts' / 'Cartoon Airy Impact Creaks.wav', -18, False),
    'stamp': (SON / '344 Audio - Haunting Ambiences Vol. 3' / "WOODImpt_Wooden Hit, Dark, Heavy Hit, Vampire's Prison_344 Audio_Haunting Ambiences Vol 3.wav", -8, False),
    'flail': ('SYN:thumps', -22, False),
    'crickets': (SON / '344 Audio - East Coast America Vol. 1' / 'AMBSubn_Ambience, Forest Crickets, Birds, Connecticut 02_344 Audio_East Coast America.wav', -32, True),
}


def part_paths(ep, part):
    ep = pathlib.Path(ep).resolve()
    d = ep / 'long' if part == 'long' else ep / 'shorts' / part
    src = ep / 'long' / 'script.json' if part == 'long' else ep / 'shorts' / f'{part}.json'
    return ep, d, json.loads(src.read_text())


def wav_name(who, text):
    return hashlib.sha1(f'{who}|{text}|{CAST[who]}'.encode()).hexdigest()[:16] + '.wav'


def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]))


def lines_of(script):
    for b in script['beats']:
        for who, text in b.get('lines', []):
            yield who, text


def cmd_tts(ep, part):
    from kokoro_onnx import Kokoro
    ep, d, s = part_paths(ep, part)
    vo = ep / 'assets' / 'vo'; vo.mkdir(parents=True, exist_ok=True)
    k = Kokoro(str(TTS / 'kokoro-v1.0.onnx'), str(TTS / 'voices-v1.0.bin'))
    n = 0
    for who, text in lines_of(s):
        dst = vo / wav_name(who, text)
        if dst.exists():
            continue
        mix, speed, pitch, fx = CAST[who]
        style = sum(k.get_voice_style(v) * w for v, w in mix)
        audio, sr = k.create(text, voice=style, speed=speed, lang='en-gb' if who in ('BR', 'L1', 'L2') else 'en-us')
        nz = np.nonzero(np.abs(audio) > 0.01)[0]
        audio = audio[max(nz[0] - int(0.03 * sr), 0): nz[-1] + int(0.08 * sr)]
        raw = vo / ('raw-' + dst.name); sf.write(raw, audio, sr)
        af = (f'asetrate={sr}*{pitch},aresample={sr},atempo={1 / pitch:.4f},' if pitch != 1 else '') + fx + f',aresample={SR}'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', af, '-ac', '2', str(dst)], check=True)
        raw.unlink(); n += 1
    print('tts', part, n, 'new')


def envelope(path, t0, frames, env):
    a, sr = sf.read(path)
    if a.ndim > 1: a = a.mean(1)
    hop = sr // FPS
    for i in range(0, len(a) // hop):
        f = int(round(t0 * FPS)) + i
        if 0 <= f < frames:
            env[f] = max(env[f], float(np.sqrt(np.mean(a[i * hop:(i + 1) * hop] ** 2))))


def cmd_timeline(ep, part):
    ep, d, s = part_paths(ep, part)
    vo = ep / 'assets' / 'vo'
    t = 0.0; shots = []; lines = []; cues = []; sfx = []
    music = None
    for b in s['beats']:
        start = t
        if b.get('music'):
            music = b['music']; cues.append([round(t, 3), music])
        for name in b.get('sfx', []):
            sfx.append([round(t, 3), name])
        ls = b.get('lines', [])
        if ls:
            t += b.get('lead', 0.15)
        for i, (who, text) in enumerate(ls):
            p = vo / wav_name(who, text); dd = dur(p)
            lines.append({'t': round(t, 3), 'd': round(dd, 3), 'who': who, 'text': text, 'src': p.name})
            t += dd + (GAP if i < len(ls) - 1 else 0)
        if not ls:
            t += b.get('dur', 2.0)
        t += b.get('pause', BEAT_PAUSE)
        if b.get('music_after'):
            cues.append([round(t - b.get('pause', BEAT_PAUSE) * 0.6, 3), b['music_after']])
        shots.append({'id': b['id'], 't': round(start, 3), 'd': round(t - start, 3), **b['shot'], **({'card': b['card']} if b.get('card') else {})})
    total = round(t + 0.6, 3)
    frames = int(total * FPS) + 1
    env = [0.0] * frames
    for l in lines:
        if l['who'] == 'MN':
            envelope(vo / l['src'], l['t'], frames, env)
    m = max(env) or 1
    tl = {'code': s['code'], 'fps': FPS, 'duration': total, 'frames': frames, 'vertical': part != 'long',
          'shots': shots, 'lines': lines, 'music': cues, 'sfx': sfx, 'mano': [round(min(1, v / m * 1.4), 3) for v in env]}
    (d / 'timeline.json').write_text(json.dumps(tl, indent=0))
    print(f'timeline {part}: {total:.1f}s, {len(shots)} shots, {len(lines)} lines')


def synth(kind, seconds, out):
    f = {'wind': f'anoisesrc=c=brown:r={SR}:a=0.5,bandpass=f=420:w=300,tremolo=f=0.15:d=0.7,volume=2',
         'room': f'anoisesrc=c=brown:r={SR}:a=0.3,lowpass=f=300',
         'thumps': f'sine=f=70:r={SR},volume=0'}[kind]
    if kind == 'thumps':  # four soft wooden thumps
        expr = "0.9*sin(2*PI*90*t)*exp(-18*mod(t\\,0.55))*lt(t\\,2.2)"
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'aevalsrc={expr}:s={SR}:d={seconds}', '-ac', '2', str(out)], check=True)
        return
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f, '-t', str(seconds), '-ac', '2', str(out)], check=True)


def cmd_mix(ep, part):
    ep, d, s = part_paths(ep, part)
    tl = json.loads((d / 'timeline.json').read_text())
    vo = ep / 'assets' / 'vo'; tmp = d / '.mix'; tmp.mkdir(exist_ok=True)
    T = tl['duration']; N = int(T * SR) + SR
    voice = np.zeros((N, 2))
    for l in tl['lines']:
        a, sr = sf.read(vo / l['src']); i = int(l['t'] * SR); voice[i:i + len(a)] += a[:N - i]
    # music: each cue plays until the next cue; 'cut' = silence. Fade in 0.8 s, out 1.2 s (cut: 0.4 s).
    music = np.zeros((N, 2))
    cues = tl['music'] + [[T, 'end']]
    offs = {}
    for (t0, cue), (t1, nxt) in zip(cues, cues[1:]):
        if cue in ('cut', 'end'): continue
        fn, gain = MUSIC[cue]
        src = tmp / f'm-{cue}.wav'
        if not src.exists():
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(YTA / fn), '-ar', str(SR), '-ac', '2', str(src)], check=True)
        a, _ = sf.read(src)
        o = offs.get(fn, 0); n = int((t1 - t0 + 1.2) * SR)
        if cue == 'sting': n = int(min(t1 - t0 + 1.0, 4.5) * SR)
        seg = np.resize(a[o:], (n, 2)) if len(a) - o < n else a[o:o + n]
        offs[fn] = (o + int((t1 - t0) * SR)) % max(len(a) - SR * 5, 1)
        seg = seg * (10 ** (gain / 20))
        fi = int(0.8 * SR); fo = int((0.4 if nxt == 'cut' else 1.2) * SR)
        env = np.ones(len(seg)); env[:fi] = np.linspace(0, 1, fi); env[-fo:] = np.minimum(env[-fo:], np.linspace(1, 0, fo))
        i = int(t0 * SR); music[i:i + len(seg)] += (seg * env[:, None])[:N - i]
    # duck music under voice (sidechain-ish): smooth voice envelope
    ve = np.abs(voice).mean(1); k = int(0.25 * SR)
    ve = np.convolve(ve, np.ones(k) / k, mode='same'); duck = 1 - 0.45 * np.clip(ve / (ve.max() * 0.15 + 1e-9), 0, 1)
    music *= duck[:, None]
    fx = np.zeros((N, 2))
    for t0, name in tl['sfx']:
        path, gain, loop = SFX[name]
        src = tmp / f's-{name}.wav'
        if not src.exists():
            if str(path).startswith('SYN:'): synth(str(path)[4:], 20, src)
            else: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(path), '-ar', str(SR), '-ac', '2', str(src)], check=True)
        a, _ = sf.read(src)
        # loops run until the next shot change after 6 s (max 14 s); one-shots play once
        L = int((10 if loop else min(len(a) / SR, 6)) * SR)
        seg = np.resize(a, (L, 2)) * (10 ** (gain / 20))
        e = np.ones(L); f = min(int(1.0 * SR), L // 3); e[:f] = np.linspace(0, 1, f); e[-f:] = np.linspace(1, 0, f)
        i = int(t0 * SR); fx[i:i + L] += (seg * e[:, None])[:N - i]
    out = voice + music + fx
    raw = tmp / 'premix.wav'; sf.write(raw, out[:int(T * SR)], SR)
    dst = d / 'mix.wav'
    st = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(raw), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = json.loads(st[st.rindex('{'):st.rindex('}') + 1])
    af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
          f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample={SR}")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', af, '-ar', str(SR), str(dst)], check=True)
    pub = PUB / ep.name.lower(); pub.mkdir(parents=True, exist_ok=True)
    tag = part
    subprocess.run(['cp', str(dst), str(pub / f'{tag}.wav')], check=True)
    (pub / f'{tag}.json').write_text((d / 'timeline.json').read_text())
    print(f'mix {part}: {dst} ({T:.1f}s) -> public pg/{ep.name.lower()}/{tag}.wav')


if __name__ == '__main__':
    cmd, ep = sys.argv[1], sys.argv[2]
    part = sys.argv[3] if len(sys.argv) > 3 else 'long'
    {'tts': cmd_tts, 'timeline': cmd_timeline, 'mix': cmd_mix}[cmd](ep, part)
