// Long engine "Sơn Tinh – Thủy Tinh" (1920x1080): scenes from narration.json + script.json (extra seconds, chapters), captions, chapter tag + progress bar, looped music bed with ducking.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import narrationJson from "./narration.json";
import script from "../script.json";
import { C, Captions, Scrim, fontFamily } from "./kit";

type Phrase = { text: string; start: number; end: number };
type Narr = { id: number; audio: string; duration: number; phrases: Phrase[] };
export const narration = narrationJson as Narr[];
export const FPS = 30;
export const T = (sec: number) => Math.round(sec * FPS);
const EXTRA = script.extra as Record<string, number>;
/** Scenes cut from the edit but kept in script/narration so scene ids (and ph() refs) stay stable. */
export const SKIP = new Set<number>((script as { skip?: number[] }).skip ?? []);
export const sceneFrames = narration.map((s) => (SKIP.has(s.id) ? 0 : T(s.duration + (EXTRA[String(s.id)] ?? 0))));
export const sceneStart = sceneFrames.map((_, i) => sceneFrames.slice(0, i).reduce((a, b) => a + b, 0));
export const totalFrames = sceneFrames.reduce((a, b) => a + b, 0);
/** Scene-local frame at which phrase `i` (0-based) of scene `id` (1-based) starts. */
export const ph = (id: number, i: number) => {
  const p = narration[id - 1].phrases;
  return T(p[Math.min(i, p.length - 1)].start);
};
export type Scene = React.FC<{ d: number }>;
export const chapters = (script.chapters as { from: number; title: string }[]).map((c, i, a) => ({ ...c, start: sceneStart[c.from - 1], end: i + 1 < a.length ? sceneStart[a[i + 1].from - 1] : totalFrames }));

// Music (v2.3): hook S1–S3 = "Cave Cold Case" (Flow Music, from the Tràng An shorts) as suspense, hard-cut ~0.5 s before the flip;
// from S4 on = "Did You Know?" (Flow Music) bed looped by tools/make_bed.py (396.67 s), trimmed at its head so its ending lands on the last frame.
const BED = T(396.67);
export const FLIP = sceneStart[3];
const XF = 18; // suspense → bed crossfade (frames), centred on the flip
const SUSP_END = FLIP + XF / 2;
const MUSIC_DELAY = Math.max(FLIP - XF / 2, totalFrames - BED);
const MUSIC_TRIM = Math.max(0, BED - (totalFrames - MUSIC_DELAY));
const speech: boolean[] = (() => {
  const on = new Array(totalFrames).fill(false);
  narration.forEach((s, i) => !SKIP.has(s.id) && s.phrases.forEach((p) => { for (let f = T(p.start - 0.1); f < T(p.end + 0.15); f++) on[sceneStart[i] + f] = true; }));
  return on;
})();
const musicVol = (() => {
  const raw = speech.map((v) => (v ? 0.15 : 0.34));
  const k = 8;
  return raw.map((_, i) => {
    let a = 0, n = 0;
    for (let j = i - k; j <= i + k; j++) if (j >= 0 && j < raw.length) { a += raw[j]; n++; }
    return (a / n) * Math.min(1, Math.max(0, i - MUSIC_DELAY) / XF, (totalFrames - i) / 10);
  });
})();

const suspVol = (() => {
  const raw = speech.slice(0, SUSP_END).map((v) => (v ? 0.32 : 0.6));
  return raw.map((_, i) => {
    let a = 0, n = 0;
    for (let j = i - 6; j <= i + 6; j++) if (j >= 0 && j < raw.length) { a += raw[j]; n++; }
    return (a / n) * Math.min(1, i / 6, (SUSP_END - i) / (XF + 6));
  });
})();

const ChapterBar: React.FC = () => {
  const f = useCurrentFrame();
  const ci = chapters.findIndex((c) => f >= c.start && f < c.end);
  const c = chapters[Math.max(ci, 0)];
  const o = interpolate(f, [c.start + 4, c.start + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: 1920, background: "rgba(255,255,255,.18)" }}>
        <div style={{ height: 8, width: (f / totalFrames) * 1920, background: C.sand }} />
        {chapters.slice(1).map((x) => <div key={x.from} style={{ position: "absolute", top: 0, left: (x.start / totalFrames) * 1920 - 2, width: 4, height: 8, background: C.ink }} />)}
      </div>
      {ci > 0 && (
        <div style={{ position: "absolute", left: 36, top: 26, opacity: o, transform: `translateX(${(1 - o) * -20}px)`, fontFamily, fontWeight: 800, fontSize: 26, color: "#fff", background: "rgba(0,0,0,.55)", padding: "7px 18px", borderRadius: 12 }}>
          <span style={{ color: C.sand }}>{ci}/{chapters.length - 1}</span> · {c.title}
        </div>
      )}
    </>
  );
};

export const makeLong = (scenes: Scene[]): React.FC => () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <Sequence from={0} durationInFrames={SUSP_END} layout="none">
        <Audio src={staticFile("music/suspense.mp3")} volume={(f) => suspVol[f] ?? 0} />
      </Sequence>
      <Sequence from={MUSIC_DELAY} layout="none">
        <Audio src={staticFile("music/bed.mp3")} trimBefore={MUSIC_TRIM} volume={(f) => musicVol[f + MUSIC_DELAY] ?? 0} />
      </Sequence>
      {scenes.map((S, i) => {
        const n = narration[i];
        if (SKIP.has(n.id)) return null;
        return (
          <Sequence key={n.id} name={`Cảnh ${n.id}`} from={sceneStart[i]} durationInFrames={sceneFrames[i]}>
            <S d={sceneFrames[i]} />
            <Scrim />
            <Captions phrases={n.phrases} />
            <Audio src={staticFile(n.audio)} />
          </Sequence>
        );
      })}
      <ChapterBar />
    </AbsoluteFill>
  );
};
