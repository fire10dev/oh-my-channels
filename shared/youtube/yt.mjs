#!/usr/bin/env node
// YouTube Data API v3 for every channel in oh-my-channels. No dependencies. See README.md.
//
//   node shared/youtube/yt.mjs auth   <channel>     # once per channel: consent in the browser, pick that channel's Brand Account
//   node shared/youtube/yt.mjs whoami <channel>     # channels.list mine=true → real channel name + id
//   node shared/youtube/yt.mjs upload <channel> --file x.mp4 --meta x.json (--private | --now | --at "YYYY-MM-DD HH:MM") [--confirm]
//   node shared/youtube/yt.mjs captions <channel> --video ID --file x.srt --lang vi [--confirm]     # captions.insert (needs youtube.force-ssl)
//   node shared/youtube/yt.mjs localize <channel> --video ID --lang en --meta en.json [--default vi] [--confirm]  # title/description translation
//
// Without --confirm nothing is uploaded (dry run). Upload prints one line: SUMMARY <channel> <url|-> <status>.
// Secrets live outside the repo: $YT_CONFIG_DIR or ~/.config/oh-my-channels/youtube/
//   client_secret.json (OAuth client, type Desktop, shared) and <channel>.json (refresh token, mode 600).
// Quota: videos.insert has its own bucket, 100 uploads/day by default (reset 00:00 Pacific).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import crypto from 'node:crypto';
import {execFile} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import dns from 'node:dns';
import net from 'node:net';

// This Mac: undici fetch times out on Google's IPv6/first address (curl works). Prefer IPv4, give each address 2 s.
dns.setDefaultResultOrder('ipv4first');
net.setDefaultAutoSelectFamilyAttemptTimeout(2000);

export const SCOPES = [
  'https://www.googleapis.com/auth/youtube.upload',
  'https://www.googleapis.com/auth/youtube.readonly',
  'https://www.googleapis.com/auth/youtube', // thumbnails.set
  'https://www.googleapis.com/auth/youtube.force-ssl', // captions.insert
];
export const CONFIG_DIR = process.env.YT_CONFIG_DIR || path.join(os.homedir(), '.config', 'oh-my-channels', 'youtube');
const LOG = path.join(process.env.TMPDIR || '/tmp', 'yt-upload.log');
const log = (...a) => { try { fs.appendFileSync(LOG, `${new Date().toISOString()} ${a.join(' ')}\n`); } catch {} };

// ---------- pure helpers (tested) ----------
export function parseArgs(argv) {
  const [cmd, channel, ...rest] = argv;
  const flags = {}, opts = {};
  for (let i = 0; i < rest.length; i++) {
    const m = rest[i].match(/^--(.+)$/);
    if (!m) continue;
    if (['file', 'meta', 'at', 'video', 'lang', 'default'].includes(m[1])) opts[m[1]] = rest[++i];
    else flags[m[1]] = true;
  }
  return {cmd, channel, flags, opts};
}

export function tokenFile(channel, dir = CONFIG_DIR) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(channel || '')) throw new Error(`bad channel name "${channel}" (use the folder name, e.g. vibe-music)`);
  return path.join(dir, `${channel}.json`);
}

export function validateMeta(m) {
  const e = [];
  if (typeof m.title !== 'string' || !m.title.trim()) e.push('title missing');
  else if ([...m.title].length > 100) e.push(`title ${[...m.title].length} chars > 100`);
  if (typeof m.description !== 'string') e.push('description must be a string');
  if (/[<>]/.test(`${m.title ?? ''}${m.description ?? ''}`)) e.push('title/description contain < or > (rejected by API)');
  if (m.tags !== undefined && !(Array.isArray(m.tags) && m.tags.every((t) => typeof t === 'string'))) e.push('tags must be an array of strings');
  if (typeof m.categoryId !== 'string' || !/^\d+$/.test(m.categoryId)) e.push('categoryId must be a numeric string, e.g. "27"');
  if (typeof m.selfDeclaredMadeForKids !== 'boolean') e.push('selfDeclaredMadeForKids must be true/false');
  if (typeof m.containsSyntheticMedia !== 'boolean') e.push('containsSyntheticMedia must be true/false');
  return e;
}

export function parseAt(s, now = new Date()) {
  const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/);
  if (!m) throw new Error('--at must be "YYYY-MM-DD HH:MM" (+07)');
  const d = new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:00+07:00`);
  if (d < new Date(now.getTime() + 15 * 60e3)) throw new Error('--at must be ≥15 min in the future');
  return d.toISOString();
}

export function buildBody(m, mode, publishAt) {
  return {
    snippet: {title: m.title, description: m.description, ...(m.tags && {tags: m.tags}), categoryId: m.categoryId},
    status: {
      privacyStatus: mode === 'public' ? 'public' : 'private',
      ...(mode === 'schedule' && {publishAt}),
      selfDeclaredMadeForKids: m.selfDeclaredMadeForKids,
      containsSyntheticMedia: m.containsSyntheticMedia,
    },
  };
}

export const authUrl = ({clientId, port, challenge, state}) =>
  'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
    client_id: clientId, redirect_uri: `http://127.0.0.1:${port}`, response_type: 'code',
    scope: SCOPES.join(' '), access_type: 'offline', prompt: 'consent',
    code_challenge: challenge, code_challenge_method: 'S256', state,
  });

export function saveToken(channel, data, dir = CONFIG_DIR) {
  fs.mkdirSync(dir, {recursive: true, mode: 0o700});
  const f = tokenFile(channel, dir);
  fs.writeFileSync(f, JSON.stringify(data, null, 2), {mode: 0o600});
  fs.chmodSync(f, 0o600);
  return f;
}

export function readToken(channel, dir = CONFIG_DIR) {
  const f = tokenFile(channel, dir);
  if (!fs.existsSync(f)) throw new Error(`not authorised — run: node shared/youtube/yt.mjs auth ${channel}`);
  return JSON.parse(fs.readFileSync(f, 'utf8'));
}

// ---------- OAuth (installed app, loopback + PKCE) ----------
const client = (dir = CONFIG_DIR) => {
  const f = path.join(dir, 'client_secret.json');
  if (!fs.existsSync(f)) throw new Error(`missing ${f} (OAuth client JSON, type Desktop)`);
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  return j.installed || j.web;
};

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

export const accessToken = async (channel) =>
  (await tokenRequest({grant_type: 'refresh_token', refresh_token: readToken(channel).refresh_token})).access_token;

export async function whoami(channel, at) {
  const r = await fetch('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', {
    headers: {authorization: `Bearer ${at || await accessToken(channel)}`},
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`channels.list ${r.status}: ${j.error?.message}`);
  return (j.items || []).map((c) => ({id: c.id, title: c.snippet.title, handle: c.snippet.customUrl}));
}

export async function auth(channel, {open = true} = {}) {
  tokenFile(channel); // validate name before opening the browser
  const c = client();
  const b64u = (b) => b.toString('base64url');
  const verifier = b64u(crypto.randomBytes(32));
  const challenge = b64u(crypto.createHash('sha256').update(verifier).digest());
  const state = b64u(crypto.randomBytes(8));
  let port;
  const got = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => { srv.close(); reject(new Error('timeout 10 min')); }, 600e3);
    const srv = http.createServer((req, res) => {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (u.pathname !== '/') { res.end(); return; }
      res.end('Done. You can close this tab.');
      srv.close(); clearTimeout(timer);
      if (u.searchParams.get('state') !== state) reject(new Error('state mismatch'));
      else if (u.searchParams.get('error')) reject(new Error(u.searchParams.get('error')));
      else resolve({code: u.searchParams.get('code'), port});
    }).listen(0, '127.0.0.1', () => {
      port = srv.address().port;
      const url = authUrl({clientId: c.client_id, port, challenge, state});
      console.log(`Consent for "${channel}": pick that channel's Brand Account.\nAUTH_URL ${url}`);
      if (open) execFile('open', [url], () => {});
    });
  });
  const t = await tokenRequest({grant_type: 'authorization_code', code: got.code, code_verifier: verifier, redirect_uri: `http://127.0.0.1:${got.port}`});
  if (!t.refresh_token) throw new Error('no refresh_token returned');
  const ch = (await whoami(channel, t.access_token))[0];
  const f = saveToken(channel, {refresh_token: t.refresh_token, scope: t.scope, channelId: ch?.id, channelTitle: ch?.title, savedAt: new Date().toISOString()});
  console.log(`OK ${channel} → ${ch ? `${ch.title} (${ch.id})` : 'NO CHANNEL on this account'}; token ${f}`);
}

// ---------- upload (resumable) ----------
export async function uploadVideo({file, body, accessToken: at, fetch: f = fetch}) {
  const bytes = fs.readFileSync(file);
  const type = file.toLowerCase().endsWith('.mov') ? 'video/quicktime' : 'video/mp4';
  const init = await f('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
    method: 'POST',
    headers: {authorization: `Bearer ${at}`, 'content-type': 'application/json; charset=UTF-8', 'x-upload-content-length': String(bytes.length), 'x-upload-content-type': type},
    body: JSON.stringify(body),
  });
  if (!init.ok) throw new Error(`init ${init.status}: ${(await init.text()).replace(/\s+/g, ' ').slice(0, 300)}`);
  const put = await f(init.headers.get('location'), {method: 'PUT', headers: {'content-type': type}, body: bytes});
  const j = await put.json().catch(() => ({}));
  if (!put.ok || !j.id) throw new Error(`upload ${put.status}: ${JSON.stringify(j).slice(0, 300)}`);
  return j;
}

const USAGE = `usage: yt.mjs auth <channel> [--no-open] | whoami <channel> |
       upload <channel> --file x.mp4 --meta x.json (--private | --now | --at "YYYY-MM-DD HH:MM") [--confirm] |
       captions <channel> --video ID --file x.srt --lang vi [--confirm] |
       localize <channel> --video ID --lang en --meta en.json [--default vi] [--confirm]`;

// ---------- captions + localizations (need the youtube / youtube.force-ssl scopes: re-run auth if missing) ----------
export function captionBody({videoId, language, srt, boundary}) {
  const meta = JSON.stringify({snippet: {videoId, language, name: '', isDraft: false}});
  return Buffer.concat([
    Buffer.from(`--${boundary}\r\ncontent-type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${boundary}\r\ncontent-type: application/octet-stream\r\n\r\n`),
    srt,
    Buffer.from(`\r\n--${boundary}--`),
  ]);
}

export function localizedSnippet(cur, {lang, title, description, defaultLanguage}) {
  const snippet = {title: cur.snippet.title, description: cur.snippet.description, categoryId: cur.snippet.categoryId, defaultLanguage: cur.snippet.defaultLanguage || defaultLanguage};
  if (cur.snippet.tags) snippet.tags = cur.snippet.tags;
  return {id: cur.id, snippet, localizations: {...(cur.localizations || {}), [lang]: {title, description}}};
}

async function api(at, url, init = {}) {
  const r = await fetch(url, {...init, headers: {authorization: `Bearer ${at}`, ...(init.headers || {})}});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${r.status}: ${j.error?.message || JSON.stringify(j).slice(0, 300)}`);
  return j;
}

async function captionsCmd(channel, {video, file, lang}, confirm) {
  if (!video || !file || !lang) throw new Error('captions needs --video --file --lang');
  const srt = fs.readFileSync(file);
  const at = await accessToken(channel);
  const existing = await api(at, `https://www.googleapis.com/youtube/v3/captions?part=snippet&videoId=${video}`);
  const same = (existing.items || []).filter((c) => c.snippet.language === lang);
  if (!confirm) return `DRY-RUN captions ${lang} ${path.basename(file)} → ${video}; existing ${lang} tracks: ${same.length}; add --confirm`;
  const boundary = crypto.randomBytes(12).toString('hex');
  const j = await api(at, 'https://www.googleapis.com/upload/youtube/v3/captions?part=snippet&uploadType=multipart', {
    method: 'POST', headers: {'content-type': `multipart/related; boundary=${boundary}`}, body: captionBody({videoId: video, language: lang, srt, boundary}),
  });
  log('captions', channel, video, lang, j.id);
  return `captions ${lang} uploaded (${j.id})${same.length ? `; note: ${same.length} older ${lang} track(s) still exist` : ''}`;
}

async function localizeCmd(channel, {video, lang, meta, default: def = 'vi'}, confirm) {
  if (!video || !lang || !meta) throw new Error('localize needs --video --lang --meta');
  const m = JSON.parse(fs.readFileSync(meta, 'utf8'));
  if (!m.title || typeof m.description !== 'string' || /[<>]/.test(m.title + m.description) || [...m.title].length > 100) throw new Error('meta needs title (≤100, no < >) and description');
  const at = await accessToken(channel);
  const cur = (await api(at, `https://www.googleapis.com/youtube/v3/videos?part=snippet,localizations&id=${video}`)).items?.[0];
  if (!cur) throw new Error(`video ${video} not found on this channel`);
  const body = localizedSnippet(cur, {lang, title: m.title, description: m.description, defaultLanguage: def});
  if (!confirm) return `DRY-RUN localize ${video} ${lang}: "${m.title}" (default language ${body.snippet.defaultLanguage}); add --confirm`;
  await api(at, 'https://www.googleapis.com/youtube/v3/videos?part=snippet,localizations', {method: 'PUT', headers: {'content-type': 'application/json'}, body: JSON.stringify(body)});
  log('localize', channel, video, lang);
  return `localized ${video} ${lang}: "${m.title}"`;
}

async function main(argv) {
  const {cmd, channel, flags, opts} = parseArgs(argv);
  if (cmd === 'auth') return auth(channel, {open: !flags['no-open']});
  if (cmd === 'whoami') {
    const list = await whoami(channel);
    if (!list.length) console.log(`${channel}: token has no YouTube channel`);
    for (const c of list) console.log(`${channel}\t${c.title}\t${c.id}\t${c.handle || ''}`);
    return;
  }
  if (cmd === 'captions' || cmd === 'localize') {
    try {
      console.log(`SUMMARY ${channel} ${await (cmd === 'captions' ? captionsCmd : localizeCmd)(channel, opts, !!flags.confirm)}`);
    } catch (e) {
      log('ERROR', e.stack || e.message);
      console.log(`SUMMARY ${channel} FAIL ${e.message}${/insufficient|scope|403/i.test(e.message) ? ` — token lacks scope, run: node shared/youtube/yt.mjs auth ${channel}` : ''}`);
      process.exitCode = 2;
    }
    return;
  }
  if (cmd !== 'upload' || !channel || !opts.file || !opts.meta || !(flags.private || flags.now || opts.at)) {
    console.log(USAGE); process.exitCode = 1; return;
  }
  const summary = (status, vid) => console.log(`SUMMARY ${channel} ${vid ? `https://youtu.be/${vid}` : '-'} ${status}`);
  try {
    const mode = opts.at ? 'schedule' : flags.now ? 'public' : 'private';
    const meta = JSON.parse(fs.readFileSync(opts.meta, 'utf8'));
    const errs = validateMeta(meta);
    if (errs.length) throw new Error(`meta: ${errs.join('; ')}`);
    if (!fs.existsSync(opts.file)) throw new Error(`no file ${opts.file}`);
    const publishAt = mode === 'schedule' ? parseAt(opts.at) : undefined;
    const body = buildBody(meta, mode, publishAt);
    const label = {private: 'PRIVATE', public: 'PUBLIC', schedule: `SCHEDULED ${opts.at} +07 (${publishAt})`}[mode];
    const mb = (fs.statSync(opts.file).size / 1e6).toFixed(1);
    log(`start ${channel} ${label} confirm=${!!flags.confirm} file=${opts.file} ${mb}MB`);
    const at = await accessToken(channel); // validates auth even on dry run
    if (!flags.confirm) { summary(`DRY-RUN ${label}; "${meta.title}"; ${path.basename(opts.file)} ${mb} MB; nothing uploaded, add --confirm`); return; }
    const v = await uploadVideo({file: opts.file, body, accessToken: at});
    log('uploaded', channel, v.id, JSON.stringify(v.status));
    summary(`${label}${v.status?.uploadStatus ? ` (${v.status.uploadStatus})` : ''}`, v.id);
  } catch (e) {
    log('ERROR', e.stack || e.message);
    summary(`FAIL ${e.message} (see ${LOG})`);
    process.exitCode = 2;
  }
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main(process.argv.slice(2)).catch((e) => { console.log(`FAIL ${e.message}`); process.exitCode = 2; });
}
