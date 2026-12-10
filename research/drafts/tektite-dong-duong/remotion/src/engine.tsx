// Generic Short engine: scenes (one per narration entry) + captions + scrim + music ducking. Scene timing comes from narration.json + script.json "extra".
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import narrationJson from "./narration.json";
import script from "../script.json";
import { Captions, Scrim } from "./kit";
import { K } from "./evidence";

type Phrase = { text: string; start: number; end: number };
type Narr = { id: number; audio: string; duration: number; phrases: Phrase[] };
export const narration = narrationJson as Narr[];
export const FPS = 30;
export const T = (sec: number) => Math.round(sec * FPS);
const EXTRA = script.extra as Record<string, number>;
export const sceneFrames = narration.map((s) => T(s.duration + (EXTRA[String(s.id)] ?? 0)));
export const totalFrames = sceneFrames.reduce((a, b) => a + b, 0);
/** Frame (scene-local) at which phrase `i` (0-based) of scene `id` (1-based) starts; clamps to the last phrase. */
export const ph = (id: number, i: number) => {
  const p = narration[id - 1].phrases;
  return T(p[Math.min(i, p.length - 1)].start);
};
export type Scene = React.FC<{ d: number }>;

// Background music: "Cave Cold Case" (Google Flow Music), reused from the TBH1 Short.
const MUSIC_SRC = "music/cave-cold-case.mp3";
const MUSIC_DELAY = T(1.0);
const speech: boolean[] = (() => {
  const on = new Array(totalFrames).fill(false);
  let base = 0;
  narration.forEach((s, i) => {
    s.phrases.forEach((p) => {
      for (let f = T(p.start - 0.1); f < T(p.end + 0.15); f++) on[base + f] = true;
    });
    base += sceneFrames[i];
  });
  return on;
})();
const musicVol = (() => {
  const raw = speech.map((v) => (v ? 0.22 : 0.45));
  const k = 8;
  return raw.map((_, i) => {
    let a = 0, n = 0;
    for (let j = i - k; j <= i + k; j++) if (j >= 0 && j < raw.length) { a += raw[j]; n++; }
    return (a / n) * Math.min(1, (totalFrames - i) / 8);
  });
})();

export const makeShort = (scenes: Scene[]): React.FC => () => {
  let from = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: K.night }}>
      <Sequence from={MUSIC_DELAY} layout="none">
        <Audio src={staticFile(MUSIC_SRC)} volume={(f) => musicVol[f + MUSIC_DELAY] ?? 0} />
      </Sequence>
      {scenes.map((Scene, i) => {
        const d = sceneFrames[i];
        const n = narration[i];
        const el = (
          <Sequence key={n.id} name={`Cảnh ${n.id}`} from={from} durationInFrames={d}>
            <Scene d={d} />
            <Scrim />
            <Captions phrases={n.phrases} />
            <Audio src={staticFile(n.audio)} />
          </Sequence>
        );
        from += d;
        return el;
      })}
    </AbsoluteFill>
  );
};
