// Upload one Short to Rice & Empires via YouTube Data API v3 (videos.insert, resumable). No dependencies, runs outside Claude.
//
//   node upload.mjs auth                           # once: owner consents in the browser (pick the Brand Account Rice & Empires)
//   node upload.mjs S006 --private  [--confirm]    # privacyStatus=private (test)
//   node upload.mjs S006 --now      [--confirm]    # public immediately
//   node upload.mjs S006 --at "2026-11-09 09:00" [--confirm]   # private + publishAt (time in +07)
//   options: --file <mp4>
//
// Title/description: `## Publishing` in the episode script (tools/ep.py). Video: <episode>/render/<id>-*.mp4 (not *-raw.mp4).
// Without --confirm nothing is uploaded (dry run: parse + auth check + what would be sent). Stdout: one SUMMARY line.
// OAuth + upload: shared/youtube/yt.mjs (token ~/.config/oh-my-channels/youtube/rice-and-empires.json).
// Quota: videos.insert 100 uploads/day (own bucket).
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {auth, accessToken, buildBody, uploadVideo} from '../../../../shared/youtube/yt.mjs';

const CHANNEL = 'rice-and-empires';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const LOG = path.join(process.env.TMPDIR || '/tmp', 'yt-upload.log');
const log = (...a) => fs.appendFileSync(LOG, `${new Date().toISOString()} ${a.join(' ')}\n`);

const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);
const opt = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : d; };
const cmd = argv[0];

if (cmd === 'auth') { await auth(CHANNEL).catch((e) => { console.log(`FAIL ${e.message}`); process.exit(2); }); process.exit(0); }

// ---------- inputs ----------
const id = (cmd || '').toUpperCase();
if (!/^S\d{3}$/.test(id) || !(flag('private') || flag('now') || opt('at'))) {
  console.log('usage: node upload.mjs auth | S006 (--private | --now | --at "YYYY-MM-DD HH:MM") [--confirm] [--file mp4]');
  process.exit(1);
}
const confirm = flag('confirm');
const mode = opt('at') ? 'schedule' : flag('now') ? 'public' : 'private';
const summary = (status, vid) => console.log(`SUMMARY ${id} ${vid ? `https://youtube.com/shorts/${vid}` : '-'} ${status}`);
const die = (msg) => { log('FATAL', msg); summary(`FAIL ${msg}`); process.exit(2); };

// Episode folder (tools/ep.py): script.md + render/ (standalone short) or long/script.md + long/render/ (LONG).
const epDir = execFileSync('python3', [path.join(REPO, 'tools/ep.py'), id], {encoding: 'utf8'}).trim();
const scriptPath = execFileSync('python3', [path.join(REPO, 'tools/ep.py'), id, 'script'], {encoding: 'utf8'}).trim();
if (!fs.existsSync(scriptPath)) die(`no ${scriptPath}`);
const md = fs.readFileSync(scriptPath, 'utf8');
const sec = md.split(/^## Publishing.*$/m)[1]?.split(/^## /m)[0];
if (!sec) die('no "## Publishing" section');
const title = sec.match(/^Title:\s*\*{0,2}(.+?)\*{0,2}\s*$/m)?.[1]?.trim();
const dStart = sec.search(/^Description:/m);
let desc = dStart >= 0 ? sec.slice(dStart).replace(/^Description:\s*/, '') : '';
desc = desc.split(/^Pinned comment:/m)[0].trim().replace(/^"/, '').replace(/"$/, '').trim();
if (!title || !desc) die('cannot parse Title/Description');
if (title.length > 100) die(`title ${title.length} chars > 100`);
if (/[<>]/.test(title + desc)) die('title/description contain < or > (rejected by API)');

const outDir = [path.join(epDir, 'render'), path.join(epDir, 'long', 'render'), epDir].find((d) => fs.existsSync(d));
const file = opt('file') ||
  path.join(outDir, fs.readdirSync(outDir).filter((f) => f.startsWith(`${id}-`) && f.endsWith('.mp4') && !f.includes('-raw')).sort()[0] || 'MISSING');
if (!fs.existsSync(file)) die(`no video ${outDir}/${id}-*.mp4`);

let publishAt;
if (mode === 'schedule') {
  const m = opt('at').match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/);
  if (!m) die('--at must be "YYYY-MM-DD HH:MM" (+07)');
  const d = new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:00+07:00`);
  if (d < new Date(Date.now() + 15 * 60e3)) die('--at must be ≥15 min in the future');
  publishAt = d.toISOString();
}

const body = buildBody({title, description: desc, categoryId: '27', selfDeclaredMadeForKids: false, containsSyntheticMedia: false},
  mode, publishAt);
const label = {private: 'PRIVATE', public: 'PUBLIC', schedule: `SCHEDULED ${opt('at')} +07 (${publishAt})`}[mode];
const mb = (fs.statSync(file).size / 1e6).toFixed(1);
log(`start ${id} ${label} confirm=${confirm} file=${file} ${mb}MB`);

try {
  const at = await accessToken(CHANNEL); // validates auth even on dry run
  if (!confirm) { summary(`DRY-RUN ${label}; "${title}"; ${path.basename(file)} ${mb} MB; nothing uploaded, add --confirm`); process.exit(0); }
  const j = await uploadVideo({file, body, accessToken: at});
  log('uploaded', j.id, JSON.stringify(j.status));
  summary(`${label}${j.status?.uploadStatus ? ` (${j.status.uploadStatus})` : ''}`, j.id);
} catch (e) {
  log('ERROR', e.stack || e.message);
  summary(`FAIL ${e.message} (see ${LOG})`);
  process.exitCode = 2;
}
