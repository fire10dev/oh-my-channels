// Paste-free helpers for the AI Studio playground (run via the built-in browser's javascript tool).
// 1) Settings (Run settings panel open): keyboard on mat-select works where clicks misfire.
//    ar.focus(); dispatch keydown ArrowDown until text is "9:16"; same for Resolution "2K". Output format: "Images only". Grounding off.
// 2) window.__gen(name, prompt): types prompt, clicks Run, waits for a new blob/data image > 600px, stores Blob in window.__store[name].
//    The JS tool times out at 45 s → start a queue (window.__runQueue) and poll window.__log. "No image generated" happens: retry with a reworded prompt.
// 3) Export: top-level form POST multipart to tools/receive_images.py (127.0.0.1:8765/upload). An iframe target does NOT work (CSP).
//    Navigation resets run settings → redo step 1 for the next video.
// Images arrive as JPEG 1536x2752; tools resize with `sips -Z 2200`.
// 4) Rate limit (2026-11-08): the error appears as a chat turn "You've reached your rate limit". Both 2.1 and Lite hit it;
//    it did not clear within 4 h → treat as daily. A worker that retries must stop on it, not mark the item as timeout.
// 5) Long chats (>20 turns) slow down / time out → open a new chat every ~15 images (navigation resets settings; save the queue in sessionStorage).
// 6) 2026-11-08 morning: AI Studio says "You've reached your quota for the day" (toast, not a chat turn) → worker must also check body text.
//    Gemini web as fallback does NOT work for export: CSP form-action blocks POST to 127.0.0.1; window.name is cleared on cross-site
//    navigation; lh3.googleusercontent.com/gg/... image URLs 302 without login cookies; blob: URLs are revoked (use canvas→toBlob).
//    Gemini preview is only 572x1024. Playwright profile login is refused by Google ("This browser or app may not be secure") → tools/imagegen
//    only usable with an API key path. Don't retry these.

// ---- Worker that works (2026-11-09, L001 16:9 run: ~25 s per 2K image) ----
// Settings first: mat-select 'Aspect ratio' → 16:9 (or 9:16), 'Resolution' → 2K, "Images only", turn OFF the
// "Grounding with Google Search" switch (role=switch). Landing page has sample <img> blobs → snapshot images per call.
// Pitfalls seen: the Stop button text includes an icon name → test /\bStop\b/; never send while running (prompts merge).
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
window.__store = {}; window.__log = [];
const L = (m) => window.__log.push(new Date().toTimeString().slice(0, 8) + ' ' + m);
const bigImgs = () => [...document.images].filter((i) => /^(blob:|data:)/.test(i.src) && i.naturalWidth > 600);
const limited = () => /reached your (rate limit|quota)/i.test(document.body.innerText);
const running = () => [...document.querySelectorAll('button')].some((b) => b.offsetParent && /\bStop\b/.test(b.textContent));
const runBtn = () => [...document.querySelectorAll('button')].find((b) => b.offsetParent && /\bRun\b/.test(b.textContent) && !/\bStop\b/.test(b.textContent));
const seen = new Set();
const sig = (n) => { const c = document.createElement('canvas'); c.width = 16; c.height = 9; c.getContext('2d').drawImage(n, 0, 0, 16, 9); return Array.from(c.getContext('2d').getImageData(0, 0, 16, 9).data).join(','); };
window.__gen = async (name, prompt) => {
  let w = 0; while (running() && w++ < 120) await sleep(1000);
  bigImgs().forEach((i) => seen.add(sig(i))); // NOT src: AI Studio re-renders old images with new blob URLs
  const ta = document.querySelector('textarea');
  ta.focus(); ta.value = prompt; ta.dispatchEvent(new Event('input', {bubbles: true})); await sleep(600);
  const run = runBtn(); if (!run || run.disabled) return 'no-run-button';
  run.click(); await sleep(3000);
  const t0 = Date.now();
  while (Date.now() - t0 < 240000) {
    await sleep(2000);
    if (limited()) return 'LIMIT';
    if (running()) continue;
    const fresh = bigImgs().filter((i) => !seen.has(sig(i)));
    const n = fresh[fresh.length - 1]; // newest turn is last
    if (n) {
      seen.add(sig(n));
      const c = document.createElement('canvas'); c.width = n.naturalWidth; c.height = n.naturalHeight;
      c.getContext('2d').drawImage(n, 0, 0);
      window.__store[name] = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.92));
      return 'ok ' + n.naturalWidth + 'x' + n.naturalHeight;
    }
    if (Date.now() - t0 > 20000) return 'no-image';
  }
  return 'timeout';
};
window.__runQueue = async (q) => { // q = [[file.jpg, prompt], …]; poll window.__log with 40 s awaits
  for (const [name, prompt] of q) {
    if (window.__store[name]) continue;
    let r = await window.__gen(name, prompt);
    if (r === 'no-image' || r === 'timeout') r = await window.__gen(name, prompt + ' Output exactly one image.');
    L(name + ' ' + r);
    if (r === 'LIMIT' || r === 'no-run-button') { L('stop: ' + r); break; }
    await sleep(1500);
  }
  L('done; stored ' + Object.keys(window.__store).length);
};
window.__export = () => { // top-level form POST → receive_images.py (navigates away from AI Studio)
  const f = Object.assign(document.createElement('form'), {method: 'POST', action: 'http://127.0.0.1:8765/upload', enctype: 'multipart/form-data'});
  const inp = Object.assign(document.createElement('input'), {type: 'file', name: 'f', multiple: true});
  const dt = new DataTransfer();
  for (const [n, b] of Object.entries(window.__store)) dt.items.add(new File([b], n, {type: 'image/jpeg'}));
  inp.files = dt.files; f.appendChild(inp); document.body.appendChild(f); setTimeout(() => f.submit(), 100);
  return inp.files.length;
};
