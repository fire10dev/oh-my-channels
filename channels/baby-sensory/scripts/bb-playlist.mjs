// Tạo playlist (nếu chưa có cùng tên) và thêm video theo thứ tự. Dùng token yt.mjs của kênh.
// node scripts/bb-playlist.mjs <channel> "<title>" "<description>" <videoId>...
import {accessToken} from '/Users/nino/Projects/FIRE10.DEV/REPO/oh-my-channels-yt/shared/youtube/yt.mjs';
const [channel, title, description, ...ids] = process.argv.slice(2);
const at = await accessToken(channel);
const api = async (method, path, body) => {
  const r = await fetch(`https://www.googleapis.com/youtube/v3/${path}`, {method, headers: {Authorization: `Bearer ${at}`, 'Content-Type': 'application/json'}, body: body && JSON.stringify(body)});
  const j = await r.json(); if (!r.ok) throw new Error(`${method} ${path} ${r.status} ${JSON.stringify(j.error?.message)}`); return j;
};
const mine = await api('GET', 'playlists?part=snippet&mine=true&maxResults=50');
let pl = mine.items.find((p) => p.snippet.title === title);
if (!pl) pl = await api('POST', 'playlists?part=snippet,status', {snippet: {title, description, defaultLanguage: 'en'}, status: {privacyStatus: 'public'}});
const have = new Set(((await api("GET", `playlistItems?part=contentDetails&maxResults=50&playlistId=${pl.id}`).catch(() => ({items: []}))).items).map((i) => i.contentDetails.videoId));
for (const v of ids) {
  if (have.has(v)) { console.log('skip', v); continue; }
  for (let k = 0; ; k++) { // video vừa upload cần vài chục giây mới thêm được
    try { await api('POST', 'playlistItems?part=snippet', {snippet: {playlistId: pl.id, resourceId: {kind: 'youtube#video', videoId: v}}}); break; }
    catch (e) { if (k >= 20 || !/404/.test(e.message)) throw e; await new Promise((r) => setTimeout(r, 30000)); }
  }
  console.log('added', v);
}
console.log('PLAYLIST', `https://www.youtube.com/playlist?list=${pl.id}`);
