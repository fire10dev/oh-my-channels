// Upload the Đồng Văn Short to MINDTOBURN via YouTube Data API v3 (videos.insert, resumable). No dependencies.
//
//   node tools/upload.mjs auth                      # once: consent in the browser, pick the MINDTOBURN account
//   node tools/upload.mjs up                        # dry run: show title/description/settings
//   node tools/upload.mjs up --confirm --private    # upload, stays private
//   node tools/upload.mjs up --confirm --now        # upload public now
//   node tools/upload.mjs up --confirm --at "2026-12-08 19:00"   # private + publishAt (+07)
//
// Credentials: ~/.config/oh-my-channels/youtube/client_secret.json (shared OAuth client, Desktop app).
// Token: ~/.config/oh-my-channels/youtube/mindtoburn.json. Upload refuses unless the token's channel title is MINDTOBURN.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import crypto from 'node:crypto';
import {execFile} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VIDEO = path.join(ROOT, 'remotion', 'out', 'dong-van-short-v2.mp4');
const META = path.join(ROOT, 'metadata', 'short.md');
const DONE = path.join(ROOT, 'metadata', 'uploaded.json');
const CFG = path.join(os.homedir(), '.config', 'oh-my-channels', 'youtube');
const SECRET = path.join(CFG, 'client_secret.json');
const TOKEN = path.join(CFG, 'mindtoburn.json');
const CHANNEL_RE = /mind\s*to\s*burn/i;
const SCOPE = 'https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly';

const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);
const opt = (n) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : undefined; };
const cmd = argv[0];

const client = () => {
  if (!fs.existsSync(SECRET)) throw new Error(`missing ${SECRET} (Google Cloud → OAuth client ID → Desktop app → download JSON)`);
  const j = JSON.parse(fs.readFileSync(SECRET, 'utf8'));
  return j.installed || j.web;
};
const b64u = (b) => b.toString('base64url');
async function tokenRequest(params) {
  const c = client();
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: {'content-type': 'application/x-www-form-urlencoded'},
    body: new URLSearchParams({client_id: c.client_id, client_secret: c.client_secret, ...params}),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`token: ${j.error_description || j.error}`);
  return j;
}
async function myChannel(at) {
  const r = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', {headers: {authorization: `Bearer ${at}`}});
  const j = await r.json();
  if (!r.ok) throw new Error(`channels: ${JSON.stringify(j.error?.message || j)}`);
  return j.items?.[0] ? {id: j.items[0].id, title: j.items[0].snippet.title} : {id: '', title: ''};
}

async function auth() {
  const c = client();
  const verifier = b64u(crypto.randomBytes(32));
  const challenge = b64u(crypto.createHash('sha256').update(verifier).digest());
  const state = b64u(crypto.randomBytes(8));
  let PORT = 0;
  const code = await new Promise((resolve, reject) => {
    const srv = http.createServer((req, res) => {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (u.pathname !== '/') { res.end(); return; }
      res.end('Done. You can close this tab.');
      srv.close();
      if (u.searchParams.get('state') !== state) reject(new Error('state mismatch'));
      else if (u.searchParams.get('error')) reject(new Error(u.searchParams.get('error')));
      else resolve(u.searchParams.get('code'));
    }).listen(0, '127.0.0.1', () => {
      PORT = srv.address().port;
      const url = 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
        client_id: c.client_id, redirect_uri: `http://127.0.0.1:${PORT}`, response_type: 'code',
        scope: SCOPE, access_type: 'offline', prompt: 'select_account consent',
        code_challenge: challenge, code_challenge_method: 'S256', state,
      });
      console.log(`Consent page: pick the account/Brand Account "MINDTOBURN". If no browser opens:\n${url}`);
      execFile('open', [url], () => {});
    });
    setTimeout(() => reject(new Error('timeout 10 min')), 600e3);
  });
  const t = await tokenRequest({grant_type: 'authorization_code', code, code_verifier: verifier, redirect_uri: `http://127.0.0.1:${PORT}`});
  if (!t.refresh_token) throw new Error('no refresh_token returned');
  const me = await myChannel(t.access_token);
  fs.mkdirSync(CFG, {recursive: true});
  fs.writeFileSync(TOKEN, JSON.stringify({refresh_token: t.refresh_token, scope: t.scope, channelId: me.id, channelTitle: me.title, savedAt: new Date().toISOString()}, null, 2), {mode: 0o600});
  console.log(`OK ${TOKEN} → ${me.title} ${me.id}${CHANNEL_RE.test(me.title) ? '' : '  ⚠ not MINDTOBURN (wrong account picked, run auth again)'}`);
}

// Title / description / tags from metadata/short.md (## Tiêu đề, ## Mô tả, "- Thẻ:" line).
function readMeta() {
  const md = fs.readFileSync(META, 'utf8');
  const sec = (h) => (md.split(new RegExp(`^## ${h}\\s*$`, 'm'))[1] || '').split(/^## /m)[0].trim();
  const title = sec('Tiêu đề');
  const description = sec('Mô tả');
  const tags = (md.match(/^- Thẻ:\s*(.+)$/m)?.[1] || '').split(',').map((t) => t.trim()).filter(Boolean);
  if (!title || !description) throw new Error('title/description not found in metadata/short.md');
  if (title.length > 100) throw new Error(`title ${title.length} > 100 chars`);
  if (description.length > 5000) throw new Error(`description ${description.length} > 5000 chars`);
  if (/[<>]/.test(title + description)) throw new Error('title/description contains < or >');
  return {title, description, tags};
}

async function up() {
  if (!fs.existsSync(VIDEO)) throw new Error(`missing ${VIDEO}`);
  if (fs.existsSync(DONE)) throw new Error(`already uploaded: ${fs.readFileSync(DONE, 'utf8')}`);
  const m = readMeta();
  const at = opt('at');
  const mode = flag('now') ? 'public' : at ? 'scheduled' : 'private';
  let publishAt;
  if (at) {
    publishAt = new Date(at.replace(' ', 'T') + ':00+07:00');
    if (isNaN(publishAt) || publishAt < new Date(Date.now() + 15 * 60e3)) throw new Error(`--at ${at} invalid or < 15 min from now`);
  }
  const body = {
    snippet: {title: m.title, description: m.description, tags: m.tags, categoryId: '28', defaultLanguage: 'vi', defaultAudioLanguage: 'vi'},
    status: {
      privacyStatus: mode === 'public' ? 'public' : 'private',
      ...(publishAt && {publishAt: publishAt.toISOString()}),
      selfDeclaredMadeForKids: false,
      containsSyntheticMedia: true,
    },
  };
  const size = fs.statSync(VIDEO).size;
  console.log(`file  ${VIDEO} (${(size / 1e6).toFixed(1)} MB)\nmode  ${mode}${at ? ` ${at} +07` : ''}\ntitle ${m.title} (${m.title.length})\ntags  ${m.tags.join(', ')}\ndesc  ${m.description.length} chars\nbody.status ${JSON.stringify(body.status)}`);

  if (!fs.existsSync(TOKEN)) {
    if (!flag('confirm')) { console.log('DRY RUN (not authorised yet: node tools/upload.mjs auth)'); return; }
    throw new Error('not authorised — run: node tools/upload.mjs auth');
  }
  const tok = JSON.parse(fs.readFileSync(TOKEN, 'utf8'));
  const access = (await tokenRequest({grant_type: 'refresh_token', refresh_token: tok.refresh_token})).access_token;
  const me = await myChannel(access);
  if (!CHANNEL_RE.test(me.title)) throw new Error(`token is for "${me.title}" ${me.id}, not MINDTOBURN`);
  console.log(`channel OK: ${me.title} ${me.id}`);
  if (!flag('confirm')) { console.log('DRY RUN (add --confirm to upload)'); return; }

  const init = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
    method: 'POST',
    headers: {authorization: `Bearer ${access}`, 'content-type': 'application/json; charset=UTF-8', 'x-upload-content-length': String(size), 'x-upload-content-type': 'video/mp4'},
    body: JSON.stringify(body),
  });
  if (!init.ok) throw new Error(`init ${init.status}: ${(await init.text()).replace(/\s+/g, ' ').slice(0, 400)}`);
  const put = await fetch(init.headers.get('location'), {method: 'PUT', headers: {'content-type': 'video/mp4', 'content-length': String(size)}, body: fs.readFileSync(VIDEO)});
  const j = await put.json().catch(() => ({}));
  if (!put.ok || !j.id) throw new Error(`upload ${put.status}: ${JSON.stringify(j).slice(0, 400)}`);
  const url = `https://youtube.com/shorts/${j.id}`;
  fs.writeFileSync(DONE, JSON.stringify({videoId: j.id, url, channel: me, mode, publishAt: body.status.publishAt || null, at: new Date().toISOString(), status: j.status}, null, 2));
  console.log(`OK ${url} [${j.status?.privacyStatus}/${j.status?.uploadStatus}]`);
}

try {
  if (cmd === 'auth') await auth();
  else if (cmd === 'up') await up();
  else { console.log('usage: node tools/upload.mjs auth | up [--confirm] [--private | --now | --at "YYYY-MM-DD HH:MM"]'); process.exit(1); }
} catch (e) { console.log(`FAIL ${e.message}`); process.exit(2); }
