"""Demo: build CapCut draft `demo-p01-offline` from Ma Nó Kể P01v4 (≈15–50 s of the long).

Run:  shared/capcut/.venv/bin/python -I shared/capcut/demo_p01.py
Offline: capcut_offline installs a socket guard before the library is imported.
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import capcut_offline as cc  # noqa: E402  (socket guard first)
from capcut_offline import draft  # noqa: E402

NAME = sys.argv[1] if len(sys.argv) > 1 else "demo-p01-offline"
FONT = "Montserrat-Black.ttf"       # in ~/Library/Fonts
SUB_SIZE, LINE_CHARS = 7.5, 42      # Montserrat Black is wide: ~42 chars/line at size 7.5
VO_VOL, MUSIC_VOL = 1.8, 0.2        # ≈ +5 dB → aim for ~-14 LUFS (YouTube)
T0, T1 = 15.079, 50.497                     # window of the P01v4 long (seconds)
VIDEO = Path(__file__).resolve().parents[2] / "channels/ma-no-ke/video"
PUB = VIDEO / "public"
DATA = json.loads((VIDEO / "src/data/p01v4-long.json").read_text("utf-8"))
SEC = 1_000_000


def us(t: float) -> int:
    return round(t * SEC)


def wrap_words(text: str, width: int = LINE_CHARS) -> str:
    """Break on spaces only (CapCut auto-wrap splits inside Vietnamese words); balance 2 lines."""
    if len(text) <= width:
        return text
    words, best = text.split(), None
    for i in range(1, len(words)):
        a, b = " ".join(words[:i]), " ".join(words[i:])
        if len(a) <= width and len(b) <= width:
            score = abs(len(a) - len(b))
            if best is None or score < best[0]:
                best = (score, a + "\n" + b)
    if best:
        return best[1]
    lines, cur = [], ""
    for w in words:
        if cur and len(cur) + 1 + len(w) > width:
            lines.append(cur); cur = w
        else:
            cur = f"{cur} {w}".strip()
    return "\n".join(lines + [cur])


def view_to_clip(a, sw, sh):
    """[cx, cy, view_w] in source px → (scale, tx, ty) in CapCut units (half-canvas)."""
    cx, cy, vw = a
    s = sw / vw
    return s, -(cx - sw / 2) / (sw / 2) * s, (cy - sh / 2) / (sh / 2) * s


def main() -> None:
    nd = cc.NewDraft(NAME)
    try:
        sc = cc.new_script(DATA["w"], DATA["h"], 30)
        sc.append_tracks([
            draft.TrackSpec(draft.TrackType.audio, "music"),
            draft.TrackSpec(draft.TrackType.audio, "voice"),
            draft.TrackSpec(draft.TrackType.video, "main"),
            draft.TrackSpec(draft.TrackType.text, "subs"),
        ])

        # --- images + zoom/pan keyframes
        shots = [s for s in DATA["shots"] if s["t0"] >= T0 - 1e-3 and s["t1"] <= T1 + 1e-3]
        copied: dict[str, str] = {}
        segs = []
        for s in shots:
            src = PUB / s["img"]
            key = s["img"]
            if key not in copied:
                copied[key] = nd.asset(src)
            start, dur = us(s["t0"] - T0), us(s["t1"] - s["t0"])
            seg = draft.VideoSegment(copied[key], draft.Timerange(start, dur))
            for off, view in ((0, s["a"]), (dur - 1, s["b"])):
                k, tx, ty = view_to_clip(view, s["sw"], s["sh"])
                seg.add_keyframe(draft.KeyframeProperty.uniform_scale, off, k)
                seg.add_keyframe(draft.KeyframeProperty.position_x, off, tx)
                seg.add_keyframe(draft.KeyframeProperty.position_y, off, ty)
            segs.append((s, seg))

        # transitions (placed on the earlier segment) where the picture changes
        n_tr = 0
        for (s, seg), (nxt, _) in zip(segs, segs[1:]):
            if nxt["img"] != s["img"] and n_tr < 2:
                seg.add_transition(draft.TransitionType.叠化 if n_tr == 0 else draft.TransitionType.闪黑,
                                   duration="0.5s")
                n_tr += 1
        for _, seg in segs:
            sc.add_segment(seg, "main")

        # --- voice
        for v in DATA["voice"]:
            if T0 - 1e-3 <= v["t"] < T1:
                mat = draft.AudioMaterial(nd.asset(PUB / v["src"]))
                d = min(mat.duration, us(T1 - v["t"]))
                sc.add_segment(draft.AudioSegment(mat, draft.Timerange(us(v["t"] - T0), d), volume=VO_VOL), "voice")

        # --- music bed (quiet), cut from the same offset as the long
        m = DATA["music"]
        cut = Path(tempfile.mkdtemp()) / "music-bed-cut.wav"   # only the window, not the 105 MB bed
        subprocess.run(["ffmpeg", "-v", "error", "-ss", str(T0), "-t", str(T1 - T0), "-i", str(PUB / m["src"]),
                        str(cut)], check=True)
        mseg = draft.AudioSegment(nd.asset(cut), draft.Timerange(0, us(T1 - T0)), volume=MUSIC_VOL)
        mseg.add_fade("1s", "1.5s")
        sc.add_segment(mseg, "music")

        # --- sentence subtitles
        for sub in DATA["subs"]:
            if T0 - 1e-3 <= sub["t"] < T1:
                end = min(sub["t"] + sub["dur"], T1)
                tseg = draft.TextSegment(
                    wrap_words(sub["text"]), draft.Timerange(us(sub["t"] - T0), us(end - sub["t"])),
                    style=draft.TextStyle(size=SUB_SIZE, color=(1.0, 1.0, 1.0), align=1),
                    border=draft.TextBorder(color=(0.0, 0.0, 0.0), width=60.0),
                    shadow=draft.TextShadow(alpha=0.6, color=(0.0, 0.0, 0.0)),
                    clip_settings=draft.ClipSettings(transform_y=-0.74),
                )
                cc.use_font(tseg, FONT)
                sc.add_segment(tseg, "subs")

        path = nd.save(sc)
    except BaseException:
        nd.discard()
        raise
    print(f"OK {path}  duration={sc.duration / SEC:.2f}s  shots={len(segs)} transitions={n_tr}")


if __name__ == "__main__":
    main()
