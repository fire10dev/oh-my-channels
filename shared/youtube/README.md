# shared/youtube — đăng video bằng YouTube Data API v3

`yt.mjs`: một lệnh cho mọi kênh, Node thuần, không dependency. Test: `node --test shared/youtube/`.

```bash
node shared/youtube/yt.mjs auth   <kênh>        # 1 lần/kênh: consent trong trình duyệt, chọn đúng Brand Account
node shared/youtube/yt.mjs whoami <kênh>        # in tên kênh + channelId thật của token
node shared/youtube/yt.mjs upload <kênh> --file x.mp4 --meta x.json --private [--confirm]
node shared/youtube/yt.mjs upload <kênh> --file x.mp4 --meta x.json --now [--confirm]
node shared/youtube/yt.mjs upload <kênh> --file x.mp4 --meta x.json --at "2026-12-01 09:00" [--confirm]   # giờ +07, ≥15 phút nữa
node shared/youtube/yt.mjs captions <kênh> --video ID --file x.srt --lang vi [--confirm]          # tải phụ đề (captions.insert)
node shared/youtube/yt.mjs localize <kênh> --video ID --lang en --meta en.json [--default vi] [--confirm]  # title + mô tả bản dịch
```

- Thiếu `--confirm` thì chỉ dry-run: kiểm tra meta, file, token rồi dừng.
- Kết quả là một dòng `SUMMARY <kênh> <url|-> <status>`; log ghi ở `$TMPDIR/yt-upload.log`.
- Quota: `videos.insert` dùng bucket riêng, 100 lần/ngày, reset lúc 00:00 giờ Pacific.

## meta.json

```json
{
  "title": "≤100 ký tự, không < >",
  "description": "không < >",
  "tags": ["a", "b"],
  "categoryId": "27",
  "selfDeclaredMadeForKids": false,
  "containsSyntheticMedia": true
}
```

## Secret (ngoài repo)

`~/.config/oh-my-channels/youtube/` (đổi được bằng `YT_CONFIG_DIR`), thư mục 700, file 600:
- `client_secret.json`: OAuth client loại Desktop, project Google Cloud `oh-my-channels-yt`, dùng chung cho mọi kênh.
- `<kênh>.json`: refresh_token + channelId, do `auth` ghi ra.

Scope: `youtube.upload` + `youtube.readonly`.

## Kênh → channelId

Consent bằng tài khoản **chủ kênh** (fire10.dev hoặc raiangich), không dùng tài khoản chỉ có vai trò Manager trên YouTube:
OAuth không chọn được kênh theo quyền Manager, token sẽ rơi vào kênh cá nhân của tài khoản đó.

| Kênh (tên token) | YouTube | channelId | Chọn khi consent |
|---|---|---|---|
| `vibe-music` | VibeMusicMaker @vibe.musicmaker | `UC5yczuAXQkFdHjdkTXHWfcw` | fire10.dev → Dev Fire10 (kênh chính) |
| `off-limits-life` | Off Limits Life @offlimitslife | `UCyMWnWUQnsp6LF0DOryD6sw` | fire10.dev → Brand Account Off Limits Life |
| `tiny-leg-theory` | Tiny Leg Theory @tinylegtheory | `UCBMvtVdXKCoSfSIFGzU09zQ` | fire10.dev → Brand Account Tiny Leg Theory |
| `tiny-leg-theory-vi` | Lý Thuyết Chân Que @lythuyetchanque | `UCyE7U6QCSx3NGPknQp9ciEQ` | fire10.dev → Brand Account Lý Thuyết Chân Que |
| `rice-and-empires` | Rice & Empires @riceandempires | `UCXbGfWFVpLWxtpJk5CmgmCg` | raiangich → Brand Account Rice & Empires |
| `ma-no-ke` | Ma Nó Kể @manokechuyen | `UCVU0SAILw3M8AqP2-JYFQxw` | raiangich → Brand Account Ma Nó Kể |
| `baby-sensory` | Beebubeebo @beebubeebo | `UCj395-N8FiER9jEtyiyNMAQ` | raiangich → Brand Account Beebubeebo |

## Phụ đề + bản dịch (captions / localize)
- Cần scope `youtube` + `youtube.force-ssl`. Token cấp trước 2026-12-08 chỉ có upload + readonly → chạy lại `auth <kênh>` (chọn đúng Brand Account) rồi mới dùng được.
- `localize` đặt `defaultLanguage` (mặc định `vi`) nếu video chưa có, giữ nguyên title/mô tả/tags gốc, thêm bản dịch vào `localizations`. `en.json` = `{"title", "description"}`.
- Mạng: `yt.mjs` tự đặt `dns.setDefaultResultOrder('ipv4first')` + `net.setDefaultAutoSelectFamilyAttemptTimeout(2000)` (máy này undici fetch timeout tới Google, curl vẫn chạy). Không cần NODE_OPTIONS nữa.
