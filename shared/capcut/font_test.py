"""Draft `font-test`: one text per installed font, 2 s each, on a dark P01 frame."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import capcut_offline as cc  # noqa: E402
from capcut_offline import draft  # noqa: E402

FONTS = ["BeVietnamPro-ExtraBold", "BeVietnamPro-Black", "BeVietnamPro-Bold", "Montserrat-ExtraBold",
         "Montserrat-Black", "Baloo2-ExtraBold", "Anton-Regular", "Bangers-Regular", "PaytoneOne-Regular",
         "Phudu-Black", "GrenzeGotisch-Black"]
TXT = "Mẹ cười đi mẹ. Người ta thích nhìn mẹ cười."
IMG = Path(__file__).resolve().parents[2] / "channels/ma-no-ke/video/public/p01v4/img/S03.png"
SEC = 1_000_000

nd = cc.NewDraft(sys.argv[1] if len(sys.argv) > 1 else "font-test")
try:
    sc = cc.new_script()
    sc.append_tracks([draft.TrackSpec(draft.TrackType.video, "bg"), draft.TrackSpec(draft.TrackType.text, "t"),
                      draft.TrackSpec(draft.TrackType.text, "label")])
    sc.add_segment(draft.VideoSegment(nd.asset(IMG), draft.Timerange(0, 2 * SEC * len(FONTS))), "bg")
    for i, f in enumerate(FONTS):
        tr = draft.Timerange(i * 2 * SEC, 2 * SEC)
        seg = draft.TextSegment(TXT, tr, style=draft.TextStyle(size=9.0, color=(1, 1, 1), align=1),
                                border=draft.TextBorder(color=(0, 0, 0), width=60.0),
                                clip_settings=draft.ClipSettings(transform_y=-0.72))
        cc.use_font(seg, f + ".ttf")
        sc.add_segment(seg, "t")
        sc.add_segment(draft.TextSegment(f, tr, style=draft.TextStyle(size=6.0, color=(1, 0.85, 0.2)),
                                         border=draft.TextBorder(color=(0, 0, 0), width=40.0),
                                         clip_settings=draft.ClipSettings(transform_y=0.85)), "label")
    print("OK", nd.save(sc))
except BaseException:
    nd.discard()
    raise
