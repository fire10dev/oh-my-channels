// Contact sheet: one still per scene (mid-scene) for each Short. usage: node sheet.mjs <outdir> [S1 S2 ...]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2]; const only = process.argv.slice(3);
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const data = JSON.parse(fs.readFileSync("public/data.json", "utf8"));
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
for (const id of Object.keys(data).sort()) {
  if (only.length && !only.includes(id)) continue;
  const comp = await selectComposition({ serveUrl, id, browserExecutable, inputProps: { data: data[id] } });
  for (const [i, s] of data[id].scenes.entries()) {
    const frame = Math.round(((s.start + s.end) / 2) * 30);
    await renderStill({ serveUrl, composition: comp, frame, output: `${out}/${id}-${String(i + 1).padStart(2, "0")}.png`, scale: 0.25, browserExecutable, inputProps: { data: data[id] } });
  }
  console.log(id, "done");
}
