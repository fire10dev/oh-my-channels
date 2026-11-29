import React from "react";
import { Series, Audio, staticFile, CalculateMetadataFunction, interpolate, useVideoConfig } from "remotion";
import { T } from "./theme";
import { BigNumber, Quote, DocCard, Clipping, BarChart, Timeline, Versus, Checklist, ChapterTitle } from "./templates/Cards";
import { MapScene } from "./templates/MapScene";
import { Still, CharLayer } from "./templates/Still";

/* Pilot runner: a scenes JSON (src/data/<id>.json) + timing.json from the TTS script -> one video. */
export type Scene = {
  id: string;
  chapter: string;
  clock: string;
  lines: string[];
  source?: string;
  visual: { t: string; props: Record<string, any> };
};
export type Timing = { id: string; audio: number; bg: string | null };
export type PilotProps = { vid: string; scenes: Scene[]; timing: Timing[]; music?: string; musicVol?: number };

export const TAIL = 0.35; // s of air after each scene's VO

const CARDS: Record<string, React.FC<any>> = {
  BigNumber, Quote, DocCard, Clipping, BarChart, Timeline, Versus, Checklist, ChapterTitle, map: MapScene,
};

const CHAR: Record<string, string> = {
  "01": "01-orange-scarf", "02": "02-headlamp", "03": "03-red-glasses", "04": "04-hard-hat",
  "05": "05-go-bag", "08": "08-folded-map", "09": "09-headphones", "10": "10-red-beanie",
};
// x positions for 1..3 cut-outs in the simple lower-right third of the backgrounds
const SLOTS: Record<number, { x: number; h: number }[]> = {
  1: [{ x: 1440, h: 540 }],
  2: [{ x: 1260, h: 480 }, { x: 1540, h: 470 }],
  3: [{ x: 1100, h: 450 }, { x: 1340, h: 460 }, { x: 1580, h: 450 }],
};

export const frames = (t: Timing, fps: number) => Math.ceil((t.audio + TAIL) * fps);

const Visual: React.FC<{ s: Scene; bg: string | null; vid: string }> = ({ s, bg, vid }) => {
  const hud = { chapter: s.chapter, clock: s.clock, source: s.source };
  const { t, props } = s.visual;
  if (t === "still") {
    const cast: string[] = props.cast ?? [];
    const chars: CharLayer[] = cast.slice(0, 3).map((c, i) => ({
      src: `chars/cut/${CHAR[c]}.png`, ...SLOTS[cast.length][i], flip: i > 0 && i === cast.length - 1, delay: 6 + i * 8,
    }));
    return <Still {...hud} src={`${vid}/bg/${bg ?? "b01"}.png`} mode="paper" chars={chars} caption={props.caption} />;
  }
  const C = CARDS[t];
  if (!C) throw new Error(`unknown visual ${t} in ${s.id}`);
  return <C {...hud} {...props} />;
};

const Music: React.FC<{ src: string; vol: number }> = ({ src, vol }) => {
  const { durationInFrames: D, fps } = useVideoConfig();
  return (
    <Audio
      src={staticFile(src)}
      loop
      volume={(f) => vol * interpolate(f, [0, fps * 2, D - fps * 3, D], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
    />
  );
};

export const Pilot: React.FC<PilotProps> = ({ vid, scenes, timing, music, musicVol = 0.08 }) => {
  const byId = new Map(timing.map((t) => [t.id, t]));
  return (
    <>
      <Series>
        {scenes.map((s) => {
          const t = byId.get(s.id) ?? { id: s.id, audio: 4, bg: null };
          return (
            <Series.Sequence key={s.id} durationInFrames={frames(t, T.fps)} name={s.id}>
              <Visual s={s} bg={t.bg} vid={vid} />
              <Audio src={staticFile(`${vid}/vo/${s.id}.wav`)} />
            </Series.Sequence>
          );
        })}
      </Series>
      {music ? <Music src={music} vol={musicVol} /> : null}
    </>
  );
};

export const pilotMetadata: CalculateMetadataFunction<PilotProps> = async ({ props }) => {
  const timing: Timing[] = props.timing.length
    ? props.timing
    : (await (await fetch(staticFile(`${props.vid}/timing.json`))).json()).scenes;
  const byId = new Map(timing.map((t) => [t.id, t]));
  const total = props.scenes.reduce((n, s) => n + frames(byId.get(s.id) ?? { id: s.id, audio: 4, bg: null }, T.fps), 0);
  return { durationInFrames: total, props: { ...props, timing } };
};

/* Thumbnail: strait map + host 01 + big question. Render as still with --scale 0.6667 -> 1280×720. */
export const Thumb: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", inset: 0, background: T.bg }}>
    <MapScene
      focus={["Iran"]}
      frameOn={["Iran", "Oman", "United Arab Emirates", "Qatar"]}
      markers={[{ at: [56.4, 26.6], label: "HORMUZ" }]}
      rings={[{ at: [56.4, 26.6], km: 90 }]}
    />
    <div
      style={{
        position: "absolute", left: 70, top: 90, width: 1150, fontFamily: T.sans, fontWeight: 700,
        fontSize: 178, lineHeight: 0.98, color: T.ink, textShadow: `10px 10px 0 ${T.panel}`, letterSpacing: -4,
      }}
    >
      {text.split("|").map((l, i) => (
        <div key={i} style={{ color: i === 1 ? T.sun : T.ink }}>{l}</div>
      ))}
    </div>
    <img
      src={staticFile("chars/cut/01-orange-scarf.png")}
      style={{
        position: "absolute", right: -60, bottom: -30, height: 820, transform: "scaleX(-1)",
        filter: `drop-shadow(0 0 4px ${T.paper}) drop-shadow(0 0 4px ${T.paper}) drop-shadow(0 0 10px ${T.paper})`,
      }}
    />
  </div>
);
