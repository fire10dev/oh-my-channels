"""Build a full multitrack CapCut draft from a Ma Nó Kể long timeline (default: P01V45-LONG → v4.7 render).

Run:  shared/capcut/.venv/bin/python -I shared/capcut/build_p01_long.py [draft-name] [timeline.json]
Tracks (bottom → top): shots (zoom/pan keyframes) · sprites · LIVE · comments · pops · subs; audio: music1/2 = one clip per section (ducked
by volume keyframes in `mutes`), voice, sfx lanes. Mix copies Remotion's Story.tsx (voice 1.0, sfx vol, music vol).
Not reproduced (edit by hand in CapCut): emoji in comments, sprite bob/wobble, eased (non-linear) keyframes, comment slide-in.
"""
import json
import re
import struct
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import capcut_offline as cc  # noqa: E402  (socket guard first)
from capcut_offline import draft  # noqa: E402

NAME = sys.argv[1] if len(sys.argv) > 1 else "manoke-p01v47-long"
VIDEO = Path(__file__).resolve().parents[1].parent / "channels/ma-no-ke/video"
TL = Path(sys.argv[2]) if len(sys.argv) > 2 else VIDEO / "src/data/p01v45-long.json"
PUB = VIDEO / "public"
D = json.loads(TL.read_text("utf-8"))
W, H = D["w"], D["h"]
SEC = 1_000_000
SPARE = ["p01v45/img", "p01v45/sp", "p01/img"]   # whole image folders → CapCut Media panel (unused ones too)
SUB_FONT, POP_FONT, UI_FONT = "Montserrat-Black.ttf", "Montserrat-Black.ttf", "BeVietnamPro-ExtraBold.ttf"


def us(t: float) -> int:
    return round(t * SEC)


def tr(t0: float, t1: float) -> "draft.Timerange":
    return draft.Timerange(us(t0), max(1, us(t1) - us(t0)))


def rgb(hexs: str):
    h = hexs.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def png_size(p: Path):
    with p.open("rb") as f:
        head = f.read(24)
    assert head[:8] == b"\x89PNG\r\n\x1a\n", p
    return struct.unpack(">II", head[16:24])


def lanes(items, t0, t1):
    """Greedy lane assignment so segments on one track never overlap."""
    ends, out = [], []
    for it in sorted(items, key=t0):
        for i, e in enumerate(ends):
            if t0(it) >= e - 1e-6:
                ends[i] = t1(it); out.append((i, it)); break
        else:
            ends.append(t1(it)); out.append((len(ends) - 1, it))
    return len(ends), out


def shot_view(s, crop):
    """Story.tsx ShotView clamp → CapCut (scale, tx, ty), half-canvas units, y up."""
    cx, cy, w = crop
    w = min(w, s["sw"], s["sh"] * W / H)
    h = w * H / W
    cx = min(max(cx, w / 2), s["sw"] - w / 2)
    cy = min(max(cy, h / 2), s["sh"] - h / 2)
    fit = min(W / s["sw"], H / s["sh"])           # CapCut fits the image into the canvas at scale 1
    k = (W / w) / fit
    px, py = (s["sw"] / 2 - cx) * (W / w), (s["sh"] / 2 - cy) * (W / w)   # canvas px offset of image centre
    return k, px / (W / 2), -py / (H / 2)


def chunks(sub):
    """Same split as Story.tsx: after . , ! ? : , time shared by character count."""
    parts = [p for p in re.split(r"(?<=[.,!?:])\s+", sub["text"]) if p]
    tot, acc, out = sum(map(len, parts)), 0, []
    for p in parts:
        a = sub["t"] + acc / tot * sub["dur"]; acc += len(p)
        out.append((p, a, sub["t"] + acc / tot * sub["dur"]))
    return out


EMOJI = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200D]+")


def no_emoji(s: str) -> str:
    """CapCut draws emoji in text as a huge separate glyph; drop them (add a sticker by hand if wanted)."""
    return EMOJI.sub("", s).strip()


def text(seg_text, t0, t1, font, size, color=(1, 1, 1), align=1, tx=0.0, ty=0.0, border=50.0, bg=None):
    seg = draft.TextSegment(
        seg_text, tr(t0, t1),
        style=draft.TextStyle(size=size, color=color, align=align),
        border=draft.TextBorder(color=(0, 0, 0), width=border) if border else None,
        shadow=draft.TextShadow(alpha=0.6, color=(0, 0, 0)) if not bg else None,
        background=bg,
        clip_settings=draft.ClipSettings(transform_x=tx, transform_y=ty),
    )
    cc.use_font(seg, font)
    return seg


def music_sections(total: float, out_dir: Path):
    """Render each music section of the channel builder as its own stem: (start_s, dur_s, path)."""
    sys.path.insert(0, str(VIDEO.parent / "tools"))
    import subprocess
    from build_p01v45_long import LIB, MUSIC_SEC
    starts = [0.0] + [next(x["t"] for x in D["subs"] if x["text"].startswith(k)) for k, _, _ in MUSIC_SEC[1:]]
    out = []
    for k, ((_, name, tempo), a, b) in enumerate(zip(MUSIC_SEC, starts, starts[1:] + [total])):
        a0 = max(0.0, a - 0.75); d = min(b + 0.75, total) - a0
        dst = out_dir / f"nhac-{k + 1}-{name.split(' - ')[0]}.wav"
        af = f"aresample=48000,{f'atempo={tempo},' if tempo != 1 else ''}loudnorm=I=-12:TP=-1.5,atrim=0:{d:.3f}"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-stream_loop", "-1", "-i", str(LIB / f"{name}.mp3"),
                        "-af", af, "-ar", "48000", "-ac", "2", str(dst)], check=True)
        out.append((a0, d, dst))
    return out


def main() -> None:
    nd = cc.NewDraft(NAME)
    copied: dict[Path, str] = {}

    def asset(rel: str) -> str:
        p = PUB / rel
        if p not in copied:
            dst = nd.tmp / "materials" / p.name
            if dst.exists():                       # same basename from another folder
                dst = nd.tmp / "materials" / f"{p.parent.name}-{p.name}"
                import shutil; shutil.copy2(p, dst); copied[p] = str(dst)
            else:
                copied[p] = nd.asset(p)
        return copied[p]

    try:
        sc = cc.new_script(W, H, 30)
        n_cut, cut_l = lanes(D["cuts"], lambda c: c["t0"], lambda c: c["t1"])
        n_com, com_l = lanes(D["comments"], lambda c: c["t"], lambda c: c["end"])
        n_sfx, sfx_l = lanes(D["sfx"], lambda s: s["t"], lambda s: s["t"] + 6.0)   # sfx ≤ 6 s; refined below
        T = draft.TrackType
        specs = [draft.TrackSpec(T.audio, "music1"), draft.TrackSpec(T.audio, "music2"), draft.TrackSpec(T.audio, "voice")]
        specs += [draft.TrackSpec(T.audio, f"sfx{i + 1}") for i in range(n_sfx)]
        specs += [draft.TrackSpec(T.video, "shots")]
        specs += [draft.TrackSpec(T.video, f"sprites{i + 1}") for i in range(n_cut)]
        specs += [draft.TrackSpec(T.text, "live")]
        specs += [draft.TrackSpec(T.text, f"comments{i + 1}") for i in range(n_com)]
        specs += [draft.TrackSpec(T.text, "pops"), draft.TrackSpec(T.text, "subs")]
        sc.append_tracks(specs)

        # --- shots: zoom/pan keyframes (linear; Remotion eases in-out cubic)
        for i, s in enumerate(D["shots"]):
            # CapCut's main track is magnetic: a gap before the first clip is closed and every shot slides
            # earlier. Start the first shot at 0 (Remotion shows the dark background for those 0.3 s).
            seg = draft.VideoSegment(asset(s["img"]), tr(0 if i == 0 else s["t0"], s["t1"]))
            dur = seg.target_timerange.duration
            for off, crop in ((0, s["a"]), (dur - 1, s["b"])):
                k, x, y = shot_view(s, crop)
                seg.add_keyframe(draft.KeyframeProperty.uniform_scale, off, k)
                seg.add_keyframe(draft.KeyframeProperty.position_x, off, x)
                seg.add_keyframe(draft.KeyframeProperty.position_y, off, y)
            sc.add_segment(seg, "shots")

        # --- sprites (transparent PNG cut-outs), placed by top-left px + width like CutView
        for lane, c in cut_l:
            iw, ih = png_size(PUB / c["img"])
            fit = min(W / iw, H / ih)

            def place(p):
                wpx = c["size"] * c["from"][2]
                cx, cy = p[0] + wpx / 2, p[1] + wpx * ih / iw / 2
                return wpx / (iw * fit), (cx - W / 2) / (W / 2), -(cy - H / 2) / (H / 2)
            k, x, y = place(c["from"])
            seg = draft.VideoSegment(asset(c["img"]), tr(c["t0"], c["t1"]),
                                     clip_settings=draft.ClipSettings(scale_x=k, scale_y=k, transform_x=x, transform_y=y))
            if c["to"] != c["from"]:
                k2, x2, y2 = place(c["to"])
                dur = seg.target_timerange.duration
                for off, xx, yy in ((0, x, y), (dur - 1, x2, y2)):
                    seg.add_keyframe(draft.KeyframeProperty.position_x, off, xx)
                    seg.add_keyframe(draft.KeyframeProperty.position_y, off, yy)
            sc.add_segment(seg, f"sprites{lane + 1}")

        # --- voice (Remotion volume 1.0)
        for v in D["voice"]:
            mat = draft.AudioMaterial(asset(v["src"]))
            d = min(mat.duration, us(D["duration"] - v["t"]))
            sc.add_segment(draft.AudioSegment(mat, draft.Timerange(us(v["t"]), d)), "voice")

        # --- sfx (re-lane with real durations)
        sfx = []
        for s in D["sfx"]:
            mat = draft.AudioMaterial(asset(s["src"]))
            d = min(mat.duration, us(s["dur"]) if s.get("dur") else mat.duration, us(D["duration"] - s["t"]))
            sfx.append((s, mat, d))
        _, sfx_l = lanes(sfx, lambda x: x[0]["t"], lambda x: x[0]["t"] + x[2] / SEC)
        for lane, (s, mat, d) in sfx_l:
            name = f"sfx{lane + 1}"
            if lane >= n_sfx:
                sc.append_tracks([draft.TrackSpec(T.audio, name)]); n_sfx += 1
            sc.add_segment(draft.AudioSegment(mat, draft.Timerange(us(s["t"]), d), volume=s["vol"]), name)

        # --- music: one clip per section (not the pre-mixed bed) so each song can be swapped/moved in CapCut.
        # Each section = song looped + atempo + loudnorm, trimmed (same as the channel's music_bed()); 1.5 s
        # fades + overlap → sections alternate on music1/music2. Ducked to 15 % in each mute window.
        mv, total = D["music"]["vol"], D["duration"]
        for k, (a0, d, stem) in enumerate(music_sections(total, nd.tmp / "materials")):
            mmat = draft.AudioMaterial(str(stem))
            seg = draft.AudioSegment(mmat, draft.Timerange(us(a0), min(mmat.duration, us(d))), volume=1.0)
            seg.add_fade(us(1.5), us(1.5))
            kf = [(0, mv)]
            for a, b in D["mutes"]:
                if b > a0 and a < a0 + d:
                    kf += [(us(a - a0), mv), (us(a + 0.4 - a0), mv * 0.15), (us(b - 0.4 - a0), mv * 0.15), (us(b - a0), mv)]
            kf.append((us(d) - 1, mv))
            for off, vol in kf:
                if 0 <= off < us(d):
                    seg.add_keyframe(off, vol)
            sc.add_segment(seg, f"music{k % 2 + 1}")

        # --- overlays (text approximations of the Remotion widgets)
        for a, b in D["live"]:
            sc.add_segment(text("● LIVE", a, b, UI_FONT, 4.5, tx=-0.86, ty=0.88, border=0,
                                bg=draft.TextBackground(color="#E5252A", round_radius=0.3)), "live")
        same_end = {}
        for lane, c in com_l:
            idx = same_end.get(c["end"], 0); same_end[c["end"]] = idx + 1
            cy = 220 + idx * 120 + 50
            sc.add_segment(text(f"{c['u']}\n{no_emoji(c['c'])}", c["t"], c["end"], UI_FONT, 4.2, align=0, tx=0.6,
                                ty=-(cy - H / 2) / (H / 2), border=0,
                                bg=draft.TextBackground(color="#0A0A14", alpha=0.75, round_radius=0.4)),
                           f"comments{lane + 1}")
        for p in D["pops"]:
            sc.add_segment(text(p["text"], p["t0"], p["t1"], POP_FONT, 9.0, color=rgb(p["color"]), ty=0.78, border=70.0),
                           "pops")
        n_sub = 0
        for s in D["subs"]:
            for x, a, b in chunks(s):
                sc.add_segment(text(x, a, b, SUB_FONT, 7.0, ty=-0.67, border=60.0), "subs"); n_sub += 1

        for folder in SPARE:                       # spare assets: copied + listed in Media, not on the timeline
            for p in sorted((PUB / folder).glob("*.png")):
                asset(str(p.relative_to(PUB)))

        path = nd.save(sc)
    except BaseException:
        nd.discard()
        raise
    print(f"OK {path}  duration={sc.duration / SEC:.2f}s shots={len(D['shots'])} sprites={len(D['cuts'])}/{n_cut} lanes "
          f"voice={len(D['voice'])} sfx={len(D['sfx'])}/{n_sfx} lanes subs={n_sub} pops={len(D['pops'])} "
          f"comments={len(D['comments'])} live={len(D['live'])} mutes={len(D['mutes'])} files={len(copied)} "
          f"media_images={nd.n_images}")


if __name__ == "__main__":
    main()
