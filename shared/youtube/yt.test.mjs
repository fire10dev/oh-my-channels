// node --test shared/youtube/
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  parseArgs, validateMeta, parseAt, buildBody, authUrl, tokenFile, saveToken, readToken, uploadVideo, SCOPES, captionBody, localizedSnippet,
} from './yt.mjs';

const meta = {
  title: 'Hello', description: 'Desc', tags: ['a', 'b'], categoryId: '27',
  selfDeclaredMadeForKids: false, containsSyntheticMedia: true,
};

test('parseArgs: command, channel, flags, options', () => {
  const a = parseArgs(['upload', 'vibe-music', '--file', 'x.mp4', '--meta', 'x.json', '--private', '--confirm']);
  assert.equal(a.cmd, 'upload');
  assert.equal(a.channel, 'vibe-music');
  assert.equal(a.opts.file, 'x.mp4');
  assert.equal(a.opts.meta, 'x.json');
  assert.equal(a.flags.private, true);
  assert.equal(a.flags.confirm, true);
  assert.equal(a.flags.now, undefined);
});

test('parseArgs: --at takes the quoted value', () => {
  assert.equal(parseArgs(['upload', 'x', '--at', '2026-12-01 09:00']).opts.at, '2026-12-01 09:00');
});

test('tokenFile: rejects path-like channel names', () => {
  assert.throws(() => tokenFile('../evil', '/tmp/c'), /channel/);
  assert.throws(() => tokenFile('', '/tmp/c'), /channel/);
  assert.equal(tokenFile('tiny-leg-theory-vi', '/tmp/c'), '/tmp/c/tiny-leg-theory-vi.json');
});

test('validateMeta: accepts a full valid meta', () => {
  assert.deepEqual(validateMeta(meta), []);
});

test('validateMeta: title rules', () => {
  assert.match(validateMeta({...meta, title: 'x'.repeat(101)}).join(), /title.*100/);
  assert.match(validateMeta({...meta, title: 'a <b>'}).join(), /< or >/);
  assert.match(validateMeta({...meta, title: ''}).join(), /title/);
});

test('validateMeta: description must not contain < >, kids + synthetic must be declared', () => {
  assert.match(validateMeta({...meta, description: 'x > y'}).join(), /< or >/);
  const {selfDeclaredMadeForKids, ...noKids} = meta;
  assert.match(validateMeta(noKids).join(), /selfDeclaredMadeForKids/);
  const {containsSyntheticMedia, ...noAi} = meta;
  assert.match(validateMeta(noAi).join(), /containsSyntheticMedia/);
  assert.match(validateMeta({...meta, tags: 'a,b'}).join(), /tags/);
  assert.match(validateMeta({...meta, categoryId: 27}).join(), /categoryId/);
});

test('parseAt: +07 local time to UTC ISO, ≥15 min ahead', () => {
  const now = new Date('2026-11-21T00:00:00Z');
  assert.equal(parseAt('2026-11-21 09:00', now), '2026-11-21T02:00:00.000Z');
  assert.throws(() => parseAt('2026-11-21 07:10', now), /15 min/); // 00:10Z
  assert.throws(() => parseAt('21/11/2026 9h', now), /YYYY-MM-DD HH:MM/);
});

test('buildBody: private / public / scheduled', () => {
  const p = buildBody(meta, 'private');
  assert.equal(p.status.privacyStatus, 'private');
  assert.equal(p.status.publishAt, undefined);
  assert.deepEqual(p.snippet, {title: 'Hello', description: 'Desc', tags: ['a', 'b'], categoryId: '27'});
  assert.equal(p.status.selfDeclaredMadeForKids, false);
  assert.equal(p.status.containsSyntheticMedia, true);
  assert.equal(buildBody(meta, 'public').status.privacyStatus, 'public');
  const s = buildBody(meta, 'schedule', '2026-12-01T02:00:00.000Z');
  assert.equal(s.status.privacyStatus, 'private');
  assert.equal(s.status.publishAt, '2026-12-01T02:00:00.000Z');
});

test('authUrl: offline + consent + PKCE + both scopes', () => {
  const u = new URL(authUrl({clientId: 'cid', port: 5555, challenge: 'ch', state: 'st'}));
  const q = u.searchParams;
  assert.equal(q.get('access_type'), 'offline');
  assert.equal(q.get('prompt'), 'consent');
  assert.equal(q.get('code_challenge_method'), 'S256');
  assert.equal(q.get('redirect_uri'), 'http://127.0.0.1:5555');
  assert.deepEqual(q.get('scope').split(' '), SCOPES);
  assert.ok(SCOPES.includes('https://www.googleapis.com/auth/youtube.upload'));
  assert.ok(SCOPES.includes('https://www.googleapis.com/auth/youtube.readonly'));
});

test('saveToken: file mode 600, readToken round-trips', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'yt-'));
  const f = saveToken('vibe-music', {refresh_token: 'r1'}, dir);
  assert.equal(fs.statSync(f).mode & 0o777, 0o600);
  assert.equal(readToken('vibe-music', dir).refresh_token, 'r1');
  assert.throws(() => readToken('baby-sensory', dir), /yt.mjs auth baby-sensory/);
});

test('uploadVideo: resumable init then PUT bytes, returns video', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'yt-'));
  const file = path.join(dir, 'v.mp4');
  fs.writeFileSync(file, Buffer.alloc(1234, 1));
  const calls = [];
  const fakeFetch = async (url, init) => {
    calls.push({url, init});
    if (calls.length === 1) return new Response(null, {status: 200, headers: {location: 'https://upload.example/session'}});
    calls[1].bytes = init.body.length;
    return Response.json({id: 'VID123', status: {uploadStatus: 'uploaded', privacyStatus: 'private'}});
  };
  const v = await uploadVideo({file, body: buildBody(meta, 'private'), accessToken: 'AT', fetch: fakeFetch});
  assert.equal(v.id, 'VID123');
  assert.match(calls[0].url, /uploadType=resumable&part=snippet,status/);
  assert.equal(calls[0].init.headers.authorization, 'Bearer AT');
  assert.equal(calls[0].init.headers['x-upload-content-length'], '1234');
  assert.equal(JSON.parse(calls[0].init.body).snippet.title, 'Hello');
  assert.equal(calls[1].url, 'https://upload.example/session');
  assert.equal(calls[1].init.method, 'PUT');
  assert.equal(calls[1].bytes, 1234);
});

test('uploadVideo: init error surfaces status + body', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'yt-'));
  const file = path.join(dir, 'v.mp4');
  fs.writeFileSync(file, 'x');
  const fakeFetch = async () => new Response('{"error":{"message":"quotaExceeded"}}', {status: 403});
  await assert.rejects(uploadVideo({file, body: {}, accessToken: 'AT', fetch: fakeFetch}), /init 403.*quotaExceeded/);
});

test('captionBody wraps json + srt in multipart/related', () => {
  const b = captionBody({videoId: 'abc', language: 'en', srt: Buffer.from('1\n00:00:00,000 --> 00:00:01,000\nHi\n'), boundary: 'XX'}).toString();
  assert.match(b, /^--XX\r\ncontent-type: application\/json/);
  assert.match(b, /"videoId":"abc","language":"en"/);
  assert.match(b, /Hi\n\r\n--XX--$/);
});

test('localizedSnippet keeps snippet, sets default language, merges localizations', () => {
  const cur = {id: 'v', snippet: {title: 'T', description: 'D', categoryId: '27', tags: ['a']}, localizations: {fr: {title: 'F', description: 'f'}}};
  const b = localizedSnippet(cur, {lang: 'en', title: 'E', description: 'e', defaultLanguage: 'vi'});
  assert.deepEqual(b.snippet, {title: 'T', description: 'D', categoryId: '27', defaultLanguage: 'vi', tags: ['a']});
  assert.deepEqual(Object.keys(b.localizations), ['fr', 'en']);
  assert.equal(localizedSnippet({...cur, snippet: {...cur.snippet, defaultLanguage: 'en'}}, {lang: 'en', title: 'E', description: 'e', defaultLanguage: 'vi'}).snippet.defaultLanguage, 'en');
});
