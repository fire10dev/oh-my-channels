#!/usr/bin/env python3
"""news_scan.py [--days 60] [--out file.md] — quét RSS báo khoa học (VN + quốc tế), lọc tin hợp định hướng MINDTOBURN:
nghịch lý địa chất / khảo cổ / loài mới / tự nhiên gắn với Việt Nam (hoặc Đông Nam Á lục địa).

Chấm điểm: tin có địa danh VN được ưu tiên; tin Đông Nam Á được giữ ở nhóm 2. Chỉ dùng stdlib.
"""
import argparse, gzip, html, re, ssl, sys, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'

FEEDS = {
    # Việt Nam
    'VnExpress Khoa học': 'https://vnexpress.net/rss/khoa-hoc.rss',
    'VnExpress Du lịch': 'https://vnexpress.net/rss/du-lich.rss',
    'Tuổi Trẻ Khoa học': 'https://tuoitre.vn/rss/khoa-hoc.rss',
    'Thanh Niên Đời sống': 'https://thanhnien.vn/rss/doi-song.rss',
    'VietnamPlus Khoa học': 'https://www.vietnamplus.vn/rss/khoahoc-307.rss',
    'Dân Trí Khoa học': 'https://dantri.com.vn/rss/khoa-hoc.rss',
    'VietNamNet Khoa học': 'https://vietnamnet.vn/rss/cong-nghe.rss',
    'Nhân Dân Khoa học': 'https://nhandan.vn/rss/khoahoc-congnghe.rss',
    'VnExpress International': 'https://e.vnexpress.net/rss/news.rss',
    'VnExpress Intl Travel': 'https://e.vnexpress.net/rss/travel.rss',
    'Tuổi Trẻ News': 'https://tuoitrenews.vn/rss',
    # Quốc tế
    'Live Science': 'https://www.livescience.com/feeds/all',
    'Phys.org Archaeology': 'https://phys.org/rss-feed/science-news/archaeology-fossils/',
    'Phys.org Earth': 'https://phys.org/rss-feed/earth-news/earth-sciences/',
    'Phys.org Biology': 'https://phys.org/rss-feed/biology-news/plants-animals/',
    'ScienceDaily Fossils': 'https://www.sciencedaily.com/rss/fossils_ruins.xml',
    'ScienceDaily Earth': 'https://www.sciencedaily.com/rss/earth_climate.xml',
    'ScienceDaily Animals': 'https://www.sciencedaily.com/rss/plants_animals.xml',
    'Sci.News Archaeology': 'https://www.sci.news/archaeology/feed',
    'Sci.News Paleontology': 'https://www.sci.news/paleontology/feed',
    'Sci.News Geology': 'https://www.sci.news/othersciences/geophysics/feed',
    'Sci.News Biology': 'https://www.sci.news/biology/feed',
    'Smithsonian': 'https://www.smithsonianmag.com/rss/latest_articles/',
    'Heritage Daily': 'https://www.heritagedaily.com/feed',
    'Ancient Origins': 'https://www.ancient-origins.net/rss.xml',
    'Arkeonews': 'https://arkeonews.net/feed/',
    'Mongabay': 'https://news.mongabay.com/feed/',
    'The Conversation Science': 'https://theconversation.com/global/topics/science-1158/articles.atom',
    'Nature News': 'https://www.nature.com/nature.rss',
    'Science News': 'https://www.sciencenews.org/feed',
    'New Scientist': 'https://www.newscientist.com/feed/home/',
    'ZooKeys': 'https://zookeys.pensoft.net/rss.php',
}

VN = r"vietnam|việt nam|viet nam|hà giang|ha giang|đồng văn|dong van|ninh bình|ninh binh|tràng an|trang an|hạ long|ha long|phong nha|sơn đoòng|son doong|quảng bình|quang binh|cao bằng|cao bang|lạng sơn|lang son|tây nguyên|central highlands|đắk nông|dak nong|đắk lắk|dak lak|lâm đồng|lam dong|kon tum|gia lai|nghệ an|nghe an|hà tĩnh|ha tinh|thanh hóa|thanh hoa|quảng nam|quang nam|hội an|hoi an|huế|hue|đà nẵng|da nang|phú yên|phu yen|bình định|binh dinh|khánh hòa|khanh hoa|côn đảo|con dao|phú quốc|phu quoc|an giang|óc eo|oc eo|mekong|mê kông|sông hồng|red river|bạch đằng|bach dang|cúc phương|cuc phuong|hoàng liên|hoang lien|fansipan|lào cai|lao cai|sơn la|son la|điện biên|dien bien|hòa bình|hoa binh|hoabinhian|hòa bình|bắc giang|quảng ninh|quang ninh|hải phòng|cát bà|cat ba|trường sơn|truong son|annamite|vũ quang|vu quang|saola|sao la|hoàng sa|trường sa|biển đông|south china sea|gulf of tonkin|vịnh bắc bộ|tonkin|đông sơn|dong son|sa huỳnh|sa huynh|champa|chăm pa|mỹ sơn|my son"
SEA = r"laos|lào|cambodia|campuchia|thailand|thái lan|myanmar|indochina|đông dương|southeast asia|đông nam á|borneo|sumatra|java|sulawesi|philippines|yunnan|vân nam|guangxi|quảng tây|malaysia|indonesia"
TOPIC = r"fossil|hóa thạch|archaeolog|khảo cổ|cave|hang động|hang |karst|đá vôi|limestone|species|loài|geolog|địa chất|volcan|núi lửa|dung nham|lava|meteor|thiên thạch|tektite|skeleton|bộ xương|hài cốt|ancient|cổ đại|tiền sử|prehistor|stone age|đồ đá|dinosaur|khủng long|primate|linh trưởng|gibbon|vượn|langur|voọc|turtle|rùa|crocodile|cá sấu|newt|kỳ giông|snail|ốc|orchid|lan |frog|ếch|earthquake|động đất|tsunami|sea level|nước biển dâng|coral|san hô|shipwreck|tàu đắm|bronze|đồng thau|trống đồng|drum|tomb|mộ|relic|di vật|cổ vật|artifact|hiện vật|unesco|geopark|công viên địa chất|discover|phát hiện|mystery|bí ẩn|extinct|tuyệt chủng|rediscover|tái phát hiện|DNA|genome"
NOISE = r"smartphone|điện thoại|iphone|ai chip|chatgpt|bitcoin|crypto|bóng đá|football|showbiz|giá vàng|chứng khoán|stock"


def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Encoding': 'gzip'})
    raw = urllib.request.urlopen(req, timeout=25, context=ssl.create_default_context()).read()
    return gzip.decompress(raw) if raw[:2] == b'\x1f\x8b' else raw


def text(el, *names):
    for n in names:
        x = el.find(n)
        if x is not None:
            return (x.text or x.get('href') or '').strip()
    return ''


def parse_loose(raw):
    s = raw.decode('utf-8', 'replace')
    for blk in re.findall(r'<(?:item|entry)\b.*?</(?:item|entry)>', s, re.S):
        g = lambda t: (re.search(rf'<{t}[^>]*>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?</{t}>', blk, re.S) or [None, ''])[1]
        link = g('link') or (re.search(r'<link[^>]*href="([^"]+)"', blk) or [None, ''])[1]
        d = g('pubDate') or g('published') or g('updated')
        try:
            dt = parsedate_to_datetime(d) if d and not d[:4].isdigit() else datetime.fromisoformat(d.replace('Z', '+00:00'))
        except Exception:
            dt = None
        desc = re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', g('description') or g('summary'))))[:400]
        yield html.unescape(re.sub('<[^>]+>', '', g('title'))).strip(), link.strip(), desc.strip(), dt


def parse(raw):
    try:
        root = ET.fromstring(raw)
    except ET.ParseError:
        yield from parse_loose(raw); return
    for tag in list(root.iter()):
        if '}' in tag.tag:
            tag.tag = tag.tag.split('}', 1)[1]
    for it in list(root.iter('item')) + list(root.iter('entry')):
        title = html.unescape(re.sub('<[^>]+>', '', text(it, 'title')))
        link = text(it, 'link')
        if not link:
            l = it.find('link'); link = l.get('href', '') if l is not None else ''
        desc = html.unescape(re.sub('<[^>]+>', ' ', text(it, 'description', 'summary', 'content')))[:400]
        d = text(it, 'pubDate', 'published', 'updated', 'date')
        try:
            dt = parsedate_to_datetime(d) if d and not d[:4].isdigit() else datetime.fromisoformat(d.replace('Z', '+00:00'))
            if dt.tzinfo is None: dt = dt.replace(tzinfo=timezone.utc)
        except Exception:
            dt = None
        yield title, link, re.sub(r'\s+', ' ', desc).strip(), dt


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--days', type=int, default=60); ap.add_argument('--out')
    a = ap.parse_args()
    since = datetime.now(timezone.utc) - timedelta(days=a.days)
    hits, seen, status = [], set(), []
    for name, url in FEEDS.items():
        try:
            items = list(parse(get(url)))
            status.append(f'{name}: {len(items)}')
        except Exception as e:
            status.append(f'{name}: FAIL {type(e).__name__}'); continue
        for title, link, desc, dt in items:
            if dt and dt < since: continue
            blob = f'{title} {desc}'.lower()
            if re.search(NOISE, blob) or not re.search(TOPIC, blob): continue
            vn, sea = re.search(VN, blob), re.search(SEA, blob)
            if not (vn or sea): continue
            key = re.sub(r'\W+', '', title.lower())[:60]
            if key in seen: continue
            seen.add(key)
            hits.append({'tier': 1 if vn else 2, 'src': name, 'title': title, 'link': link, 'desc': desc,
                         'date': dt.strftime('%Y-%m-%d') if dt else '?', 'm': (vn or sea).group(0)})
    hits.sort(key=lambda h: (h['tier'], h['date']), reverse=False)
    hits.sort(key=lambda h: h['tier'])
    out = [f'# News scan {datetime.now().strftime("%Y-%m-%d %H:%M")} (+07), {a.days} ngày, {len(hits)} tin\n',
           '## Feeds\n', *[f'- {s}' for s in status], '']
    for tier, label in ((1, 'Nhóm 1 — gắn Việt Nam'), (2, 'Nhóm 2 — Đông Nam Á / lân cận')):
        out.append(f'\n## {label}\n')
        for h in sorted([h for h in hits if h['tier'] == tier], key=lambda h: h['date'], reverse=True):
            out.append(f"- **{h['date']}** [{h['title']}]({h['link']}) — {h['src']} · khớp `{h['m']}`\n  - {h['desc'][:260]}")
    s = '\n'.join(out)
    if a.out:
        open(a.out, 'w').write(s)
    print(s)


if __name__ == '__main__':
    sys.exit(main())
