import subprocess, json, re, sys, pathlib, datetime
REPO = pathlib.Path("/Users/luan/Projects/FIRE10.DEV/REPO/oh-my-channels"); D = REPO/"research/drafts"
PLAN = [("rua-hoan-kiem","2026-12-08 19:00"),("hon-tro-1923","2026-12-09 12:00"),("saola-vu-quang","2026-12-09 19:00"),("ganh-da-dia","2026-12-10 12:00"),("tektite-dong-duong","2026-12-10 19:00"),("oc-eo-la-ma","2026-12-11 12:00"),("son-doong-oc-non","2026-12-11 19:00"),("bach-dang-coc-go","2026-12-12 12:00"),("krongno-lava-tube","2026-12-12 19:00"),("trang-an-ngan-bien","2026-12-13 12:00")]
def yt(*a):
    r = subprocess.run(["node", "shared/youtube/yt.mjs", *a, "--confirm"], cwd=REPO, capture_output=True, text=True)
    out = (r.stdout + r.stderr).strip(); print("   ", out.splitlines()[-1] if out else "(no output)", flush=True); return out
for slug, at in PLAN:
    md = D/slug/"metadata"; up = md/"uploaded.json"
    rec = json.loads(up.read_text()) if up.exists() else {}
    print(slug, at, flush=True)
    if "videoId" not in rec:
        out = yt("upload", "mindtoburn", "--file", str(D/slug/f"remotion/out/{slug}-v1.mp4"), "--meta", str(md/"meta.json"), "--at", at)
        m = re.search(r"(?:shorts/|watch\?v=|youtu\.be/)([\w-]{11})", out)
        if not m: print("UPLOAD FAILED", slug); sys.exit(1)
        local = datetime.datetime.strptime(at, "%Y-%m-%d %H:%M")
        rec = {"videoId": m.group(1), "url": f"https://youtube.com/shorts/{m.group(1)}", "channel": {"title": "MINDTOBURN", "token": "mindtoburn"}, "mode": "scheduled",
               "publishAt": (local - datetime.timedelta(hours=7)).strftime("%Y-%m-%dT%H:%M:00Z"), "publishAtLocal": at + " +07", "at": datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"),
               "file": f"remotion/out/{slug}-v1.mp4", "captions": {}, "localizations": {}}
        up.write_text(json.dumps(rec, ensure_ascii=False, indent=1))
    for lang in ("vi", "en"):
        if lang in rec["captions"]: continue
        out = yt("captions", "mindtoburn", "--video", rec["videoId"], "--file", str(md/f"subtitles.{lang}.srt"), "--lang", lang)
        rec["captions"][lang] = "ok " + datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ") if re.search(r"SUMMARY.*(ok|uploaded|inserted|caption)", out, re.I) and not re.search(r"error|fail", out, re.I) else "FAILED: " + out[-200:]
        up.write_text(json.dumps(rec, ensure_ascii=False, indent=1))
    if "en" not in rec["localizations"]:
        out = yt("localize", "mindtoburn", "--video", rec["videoId"], "--lang", "en", "--meta", str(md/"en.json"))
        rec["localizations"] = {"defaultLanguage": "vi", "en": json.loads((md/"en.json").read_text())["title"]} if not re.search(r"error|fail", out, re.I) else {"FAILED": out[-200:]}
        up.write_text(json.dumps(rec, ensure_ascii=False, indent=1))
print("UPLOADS DONE")
