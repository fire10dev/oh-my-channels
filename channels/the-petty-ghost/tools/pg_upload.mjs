#!/usr/bin/env node
// pg_upload.mjs <ep-dir> <plan.json> [--confirm] — upload 1 tập Petty Ghost hẹn giờ (private + publishAt), thumb cho LONG, phụ đề .en.srt.
// plan.json: {"long": "2026-12-01T00:00:00Z", "sh1": "...", ...} (UTC). Thiếu --confirm = dry-run. Ghi id vào <ep-dir>/metadata/uploaded.json.
import fs from 'node:fs';
import path from 'node:path';
const {validateMeta, buildBody, accessToken, uploadVideo} = await import('/Users/nino/Projects/FIRE10.DEV/REPO/oh-my-channels-yt/shared/youtube/yt.mjs');
const [ep, planF, ...rest] = process.argv.slice(2);
const confirm = rest.includes('--confirm');
const plan = JSON.parse(fs.readFileSync(planF, 'utf8'));
const M = path.join(ep, 'metadata');
const upf = path.join(M, 'uploaded.json');
const up = fs.existsSync(upf) ? JSON.parse(fs.readFileSync(upf, 'utf8')) : {};
const items = Object.entries(plan).map(([k, at]) => {
  const meta = JSON.parse(fs.readFileSync(path.join(M, `${k}.json`), 'utf8'));
  meta.selfDeclaredMadeForKids = meta.madeForKids ?? false;
  meta.containsSyntheticMedia = true;
  const file = k === 'long' ? path.join(ep, 'long/render', `${meta.code}.mp4`) : path.join(ep, 'shorts', k, `${meta.code}.mp4`);
  const thumb = k === 'long' ? path.join(M, 'thumbnails/thumb-B.jpg') : null;
  const srt = path.join(M, `${k}.en.srt`);
  const errs = [...validateMeta(meta), ...[file, thumb, srt].filter((f) => f && !fs.existsSync(f)).map((f) => `missing ${f}`)];
  if (new Date(at) < new Date(Date.now() + 3600e3)) errs.push(`publishAt ${at} quá gần/đã qua`);
  return {k, at, meta, file, thumb, srt, errs};
});
const bad = items.filter((i) => i.errs.length);
if (bad.length) { for (const i of bad) console.log('FAIL', i.k, i.errs); process.exit(2); }
for (const i of items) console.log(`${confirm ? 'GO ' : 'DRY'} ${i.meta.code} → ${i.at} (${new Date(i.at).toLocaleString('en-US', {timeZone: 'America/New_York'})} ET) ${(fs.statSync(i.file).size / 1e6).toFixed(0)}MB "${i.meta.title}"${up[i.meta.code] ? ' [có rồi ' + up[i.meta.code] + ']' : ''}`);
if (!confirm) process.exit(0);
const at = await accessToken('petty-ghost');
const api = (u, init) => fetch(`https://www.googleapis.com${u}`, {...init, headers: {Authorization: `Bearer ${at}`, ...(init?.headers || {})}});
for (const i of items) {
  let id = up[i.meta.code];
  if (!id) {
    const body = buildBody(i.meta, 'schedule', i.at);
    Object.assign(body.snippet, {defaultLanguage: 'en', defaultAudioLanguage: 'en'});
    id = (await uploadVideo({file: i.file, body, accessToken: at})).id;
    up[i.meta.code] = id; fs.writeFileSync(upf, JSON.stringify(up, null, 1));
    console.log(`OK ${i.meta.code} https://youtu.be/${id}`);
  }
  if (i.thumb) { const r = await api(`/upload/youtube/v3/thumbnails/set?videoId=${id}&uploadType=media`, {method: 'POST', headers: {'Content-Type': 'image/jpeg'}, body: fs.readFileSync(i.thumb)}); console.log(`  thumb ${r.status}`); }
  const b = 'cap' + Date.now();
  const payload = Buffer.concat([Buffer.from(`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({snippet: {videoId: id, language: 'en', name: 'English'}})}\r\n--${b}\r\nContent-Type: application/octet-stream\r\n\r\n`), fs.readFileSync(i.srt), Buffer.from(`\r\n--${b}--`)]);
  const r = await api('/upload/youtube/v3/captions?part=snippet&uploadType=multipart', {method: 'POST', headers: {'Content-Type': `multipart/related; boundary=${b}`}, body: payload});
  console.log(`  caption ${r.status}${r.ok ? '' : ' ' + (await r.text()).slice(0, 150)}`);
  const s = await (await api(`/youtube/v3/videos?part=status&id=${id}`)).json();
  console.log(`  status ${s.items?.[0]?.status?.privacyStatus} publishAt=${s.items?.[0]?.status?.publishAt}`);
}
