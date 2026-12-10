// Long engine "Hai Triệu Năm" (1920x1080): scenes from narration.json + script.json (extra seconds, chapters), captions, chapter tag + progress bar, looped music bed with ducking.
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
export const sceneFrames = narration.map((s) => T(s.duration + (EXTRA[String(s.id)] ?? 0)));
export const sceneStart = sceneFrames.map((_, i) => sceneFrames.slice(0, i).reduce((a, b) => a + b, 0));
export const totalFrames = sceneFrames.reduce((a, b) => a + b, 0);
/** Scene-local frame at which phrase `i` (0-based) of scene `id` (1-based) starts. */
export const ph = (id: number, i: number) => {
  const p = narration[id - 1].phrases;
  return T(p[Math.min(i, p.length - 1)].start);
};
export type Scene = React.FC<{ d: number }>;
export const chapters = (script.chapters as { from: number; title: string }[]).map((c, i, a) => ({ ...c, start: sceneStart[c.from - 1], end: i + 1 < a.length ? sceneStart[a[i + 1].from - 1] : totalFrames }));

// Music: "Did You Know?" (Google Flow Music, same track as the Đồng Văn Long), looped by tools/make_bed.py into a 396.67 s bed (music/bed.mp3). Delayed/trimmed so its ending lands on the last frame.
const BED = T(396.67);
const MUSIC_DELAY = Math.max(0, totalFrames - BED);
const MUSIC_TRIM = Math.max(0, BED - totalFrames);
const speech: boolean[] = (() => {
  const on = new Array(totalFrames).fill(false);
  narration.forEach((s, i) => s.phrases.forEach((p) => { for (let f = T(p.start - 0.1); f < T(p.end + 0.15); f++) on[sceneStart[i] + f] = true; }));
  return on;
})();
const musicVol = (() => {
  const raw = speech.map((v) => (v ? 0.15 : 0.34));
  const k = 8;
  return raw.map((_, i) => {
    let a = 0, n = 0;
    for (let j = i - k; j <= i + k; j++) if (j >= 0 && j < raw.length) { a += raw[j]; n++; }
    return (a / n) * Math.min(1, (i - MUSIC_DELAY) / 20, (totalFrames - i) / 10);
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
      <Sequence from={MUSIC_DELAY} layout="none">
        <Audio src={staticFile("music/bed.mp3")} trimBefore={MUSIC_TRIM} volume={(f) => musicVol[f + MUSIC_DELAY] ?? 0} />
      </Sequence>
      {scenes.map((S, i) => {
        const n = narration[i];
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
