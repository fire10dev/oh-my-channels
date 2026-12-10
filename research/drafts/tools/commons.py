# Wikimedia Commons helper for Shorts: search CC/PD files, download at width 2000, write CREDITS.tsv.
# Usage: commons.py search "<query>" [n]          -> title | license | artist | WxH
#        commons.py get <draft-dir> key="File:Name.jpg" ...   -> <draft>/img/<key>.jpg + CREDITS.tsv (appends/replaces keys)
import sys, json, re, time, html, pathlib, urllib.parse, urllib.request
API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "shorts-research-script/1.0 (personal, low volume)"}

def call(params, tries=5):
    url = API + "?" + urllib.parse.urlencode({**params, "format": "json"})
    for k in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return json.load(r)
        except Exception as e:
            print("  retry", k, str(e)[:80], file=sys.stderr); time.sleep(10 * (k + 1))
    raise SystemExit("API failed: " + url)

def fetch(url, dest, tries=2):
    for k in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90) as r:
                dest.write_bytes(r.read()); return
        except Exception as e:
            print("  retry", k, str(e)[:80], file=sys.stderr); time.sleep(10 * (k + 1))
    raise SystemExit("download failed: " + url)

clean = lambda s: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s or ""))).strip()

def info(titles, width=1920):  # 1920 is a standard Commons thumb step; odd widths get bucketed up to 3840 and throttled (429)
    d = call({"action": "query", "titles": "|".join(titles), "prop": "imageinfo", "iiprop": "url|size|extmetadata|mime", "iiurlwidth": width})
    out = {}
    norm = {n["to"]: n["from"] for n in d["query"].get("normalized", [])}
    for p in d["query"]["pages"].values():
        if "imageinfo" not in p: out[norm.get(p["title"], p["title"])] = None; continue
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        out[norm.get(p["title"], p["title"])] = {"title": p["title"], "thumb": ii.get("thumburl") or ii["url"], "w": ii["width"], "h": ii["height"], "mime": ii.get("mime"),
            "license": clean(m.get("LicenseShortName", {}).get("value")), "artist": clean(m.get("Artist", {}).get("value"))[:90],
            "page": ii.get("descriptionurl")}
    return out

if sys.argv[1] == "search":
    q = sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 15
    d = call({"action": "query", "list": "search", "srsearch": q, "srnamespace": 6, "srlimit": n})
    titles = [s["title"] for s in d["query"]["search"]]
    if titles:
        inf = info(titles, 400)
        for t in titles:
            i = inf.get(t)
            if i: print(f'{t} | {i["license"]} | {i["artist"][:40]} | {i["w"]}x{i["h"]} | {i["mime"]}')
elif sys.argv[1] == "get":
    root = pathlib.Path(sys.argv[2]); (root / "img").mkdir(parents=True, exist_ok=True)
    tsv = root / "CREDITS.tsv"; rows = {}
    if tsv.exists():
        for line in tsv.read_text().splitlines()[1:]:
            c = line.split("\t"); rows[c[0]] = c
    for arg in sys.argv[3:]:
        key, title = arg.split("=", 1)
        if key in rows and any((root / "img" / (key + e)).exists() for e in (".jpg", ".png")): continue
        i = info([title])[title]
        if not i: print("MISSING", title); continue
        if "upload.wikimedia.org" in i["thumb"]:  # smaller than 1920: API returns the ORIGINAL, which is throttled hard (429, retry-after 600) -> ask for a standard thumb step below its width
            step = max([w for w in (1280, 960, 500) if w < i["w"]], default=0)
            if step: i["thumb"] = info([title], step)[title]["thumb"]
        ext = ".png" if i["mime"] in ("image/png", "image/svg+xml") else ".jpg"
        try: fetch(i["thumb"], root / "img" / (key + ext))
        except SystemExit as e: print("FAILED", key, e, flush=True); continue
        rows[key] = [key, i["title"], i["license"], i["artist"], i["page"]]
        print(key + ext, "|", i["license"], "|", i["artist"], "|", f'{i["w"]}x{i["h"]}', flush=True)
        time.sleep(3)
        tsv.write_text("key\tfile\tlicense\tartist\tsource\n" + "".join("\t".join(r) + "\n" for r in rows.values()))
    tsv.write_text("key\tfile\tlicense\tartist\tsource\n" + "".join("\t".join(r) + "\n" for r in rows.values()))
