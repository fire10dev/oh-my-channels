// After upload: set thumbnail, add to playlist "Khoa học vui", then print status/localizations/captions for verification.
// Usage: node research/drafts/son-tinh-long/tools/yt_post.mjs <videoId> [--thumb path.jpg] [--playlist ID] [--check-only]
import fs from 'node:fs';
import { accessToken } from '../../../../shared/youtube/yt.mjs';

const [vid, ...rest] = process.argv.slice(2);
const opt = (k, d) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : d; };
const thumb = opt('--thumb'), playlist = opt('--playlist', 'PLGYA5610vezA'), checkOnly = rest.includes('--check-only');
if (!vid) throw new Error('videoId required');
const at = await accessToken('mindtoburn');
const H = { Authorization: `Bearer ${at}` };
const api = 'https://www.googleapis.com/youtube/v3';
const j = async (r) => { const x = await r.json(); if (!r.ok) throw new Error(`${r.status} ${JSON.stringify(x).slice(0, 300)}`); return x; };

if (!checkOnly && thumb) {
  try {
    const r = await fetch(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${vid}&uploadType=media`, { method: 'POST', headers: { ...H, 'Content-Type': 'image/jpeg' }, body: fs.readFileSync(thumb) });
    console.log('THUMB', r.status, r.ok ? 'ok' : (await r.text()).slice(0, 300));
  } catch (e) { console.log('THUMB FAIL', e.message); }
}
if (!checkOnly) {
  const items = await j(await fetch(`${api}/playlistItems?part=snippet&maxResults=50&playlistId=${playlist}`, { headers: H }));
  if (items.items.some((i) => i.snippet.resourceId.videoId === vid)) console.log('PLAYLIST already contains', vid);
  else {
    const r = await j(await fetch(`${api}/playlistItems?part=snippet`, { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ snippet: { playlistId: playlist, resourceId: { kind: 'youtube#video', videoId: vid } } }) }));
    console.log('PLAYLIST added item', r.id);
  }
}
const v = await j(await fetch(`${api}/videos?part=status,snippet,contentDetails,localizations&id=${vid}`, { headers: H }));
const x = v.items[0];
console.log('STATUS', JSON.stringify({ privacyStatus: x.status.privacyStatus, publishAt: x.status.publishAt ?? null, uploadStatus: x.status.uploadStatus, title: x.snippet.title, defaultLanguage: x.snippet.defaultLanguage, duration: x.contentDetails.duration, localizations: Object.keys(x.localizations ?? {}), thumb: x.snippet.thumbnails?.maxres?.url ?? x.snippet.thumbnails?.high?.url }));
const c = await j(await fetch(`${api}/captions?part=snippet&videoId=${vid}`, { headers: H }));
console.log('CAPTIONS', JSON.stringify(c.items.map((i) => ({ lang: i.snippet.language, status: i.snippet.status, kind: i.snippet.trackKind }))));
const pl = await j(await fetch(`${api}/playlistItems?part=snippet&maxResults=50&playlistId=${playlist}`, { headers: H }));
console.log('IN_PLAYLIST', pl.items.some((i) => i.snippet.resourceId.videoId === vid));
