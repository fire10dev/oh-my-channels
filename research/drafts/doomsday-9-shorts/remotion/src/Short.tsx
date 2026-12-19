import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import "@fontsource/quicksand/600.css";
import "@fontsource/quicksand/700.css";
import { brain } from "./brain";
import { C, FONT, Visual } from "./Visuals";

export const FPS = 30;
type Phrase = { text: string; start: number; end: number };
type Scene = { start: number; end: number; vis: { k: string } & Record<string, string | number>; pose: string; phrases: Phrase[] };
export type ShortData = { id: string; title: string; verdict: string; duration: number; scenes: Scene[]; env: number[]; audio: string };

const POSE: Record<string, string> = { ask: "nod", aha: "aha", wow: "aha", happy: "story", story: "story" };

export const Short: React.FC<{ data: ShortData }> = ({ data }) => {
  const frame = useCurrentFrame(); const t = frame / FPS;
  const si = Math.max(0, data.scenes.findIndex((s, i) => t < s.end || i === data.scenes.length - 1));
  const sc = data.scenes[si]; const f = frame - Math.round(sc.start * FPS); const d = Math.round((sc.end - sc.start) * FPS);
  const ph = sc.phrases.find((p) => t >= p.start - 0.05 && t < p.end + 0.25);
  const voice = data.env[frame] ?? 0;
  const isStamp = sc.vis.k === "stamp";
  const fadeIn = interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const bx = isStamp ? 540 : 170, by = isStamp ? 1520 : 1560, bs = isStamp ? 380 : 230;
  const pose = POSE[sc.pose] ?? "story";
  const bt = pose === "story" ? (frame % 110) / 110 : 0.3;
  return (
    <AbsoluteFill style={{ backgroundColor: C.cream, fontFamily: FONT }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <defs><pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#e4dccb" /></pattern></defs>
        <rect width={1080} height={1920} fill="url(#dots)" />
        <rect x={0} y={0} width={1080 * (t / data.duration)} height={12} fill={C.orange} />
        <g transform="translate(540 120)">
          <rect x={-430} y={-44} width={860} height={80} rx={40} fill={C.green} />
          <text x={0} y={12} textAnchor="middle" fontSize={38} fontWeight={700} fill="#fff" fontFamily={FONT}>AVENGERS: DOOMSDAY · SOI KHOA HỌC</text>
        </g>
        <text x={540} y={260} textAnchor="middle" fontSize={Math.min(70, Math.floor(1900 / data.title.length))} fontWeight={700} fill={C.ink} fontFamily={FONT}>{data.title}</text>
        <g transform="translate(0 360)" opacity={fadeIn}><Visual v={sc.vis} f={f} d={d} /></g>
        <g dangerouslySetInnerHTML={{ __html: brain(bx, by, bs, bt, pose, voice, 1, t) }} />
        <text x={1040} y={1880} textAnchor="end" fontSize={26} fontWeight={600} fill="#9a927f" fontFamily={FONT}>Hình minh họa · không liên kết với Marvel/Disney</text>
      </svg>
      {ph && !isStamp ? (
        <div style={{ position: "absolute", top: 1300, left: 330, right: 50, display: "flex", justifyContent: "center" }}>
          <div style={{ background: C.ink, color: "#fff", fontWeight: 700, fontSize: 58, lineHeight: 1.25, padding: "18px 30px", borderRadius: 28, textAlign: "center" }}>{ph.text}</div>
        </div>
      ) : null}
      <Audio src={staticFile(data.audio)} />
    </AbsoluteFill>
  );
};
