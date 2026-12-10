// Reusable building blocks for science Shorts: photo motion, captions, chips, badges.
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/BeVietnamPro";

export const { fontFamily } = loadFont("normal", {
  weights: ["500", "700", "800"],
  subsets: ["vietnamese", "latin"],
});

export const C = {
  ink: "#0b1418",
  sea: "#1fb5d6",
  sand: "#f2c14e",
  coral: "#ff6b5b",
  paper: "#fdf8ee",
};

type Move = {
  from?: { scale?: number; x?: number; y?: number };
  to?: { scale?: number; x?: number; y?: number };
};

/** Photo with Ken Burns motion. x/y are % offsets of the frame. */
export const KenBurns: React.FC<
  Move & {
    src: string;
    start?: number;
    dur: number;
    dim?: number;
    blur?: number;
    objectPosition?: string;
  }
> = ({ src, from = {}, to = {}, start = 0, dur, dim = 0, blur = 0, objectPosition = "center" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const lerp = (a = 0, b = 0) => a + (b - a) * p;
  const s = lerp(from.scale ?? 1.08, to.scale ?? 1.2);
  const x = lerp(from.x ?? 0, to.x ?? 0);
  const y = lerp(from.y ?? 0, to.y ?? 0);
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: C.ink }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          transform: `translate(${x}%, ${y}%) scale(${s})`,
          filter: blur ? `blur(${blur}px)` : undefined,
        }}
      />
      {dim > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(5,12,16,${dim})` }} />}
    </AbsoluteFill>
  );
};

/** Fade a child in at `at` frames (and optionally out). */
export const FadeIn: React.FC<{ at?: number; len?: number; out?: number; children: React.ReactNode }> = ({
  at = 0,
  len = 10,
  out,
  children,
}) => {
  const f = useCurrentFrame();
  let o = interpolate(f, [at, at + len], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (out !== undefined) o *= interpolate(f, [out, out + len], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const usePop = (at: number, damping = 12) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: { damping, stiffness: 140 } });
};

/** Rounded label chip that pops in. */
export const Chip: React.FC<{
  at: number;
  top: number;
  left?: number;
  color?: string;
  size?: number;
  children: React.ReactNode;
}> = ({ at, top, left = 80, color = C.sand, size = 44, children }) => {
  const p = usePop(at);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        transform: `scale(${p})`,
        transformOrigin: "left center",
        opacity: p,
        background: color,
        color: C.ink,
        fontFamily,
        fontWeight: 800,
        fontSize: size,
        padding: "14px 30px",
        borderRadius: 999,
        boxShadow: "0 10px 30px rgba(0,0,0,.35)",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </div>
  );
};

/** Small photo credit, bottom-left above the YouTube UI zone. */
export const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      left: 40,
      top: 1560,
      fontFamily,
      fontWeight: 500,
      fontSize: 22,
      color: "rgba(255,255,255,.75)",
      textShadow: "0 1px 4px rgba(0,0,0,.9)",
    }}
  >
    {text}
  </div>
);

type Phrase = { text: string; start: number; end: number };

/** Phrase-synced caption; the active phrase pops, words reveal left to right. */
export const Captions: React.FC<{ phrases: Phrase[]; top?: number }> = ({ phrases, top = 1180 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const cur = phrases.find((p, i) => t >= p.start - 0.05 && t < (phrases[i + 1]?.start ?? 1e9) - 0.05);
  if (!cur) return null;
  const words = cur.text.split(" ");
  const local = t - cur.start;
  const per = (cur.end - cur.start) / words.length;
  const pop = spring({ frame: f - Math.round(cur.start * fps), fps, config: { damping: 14, stiffness: 180 } });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 70,
        right: 70,
        textAlign: "center",
        fontFamily,
        fontWeight: 800,
        fontSize: 66,
        lineHeight: 1.2,
        transform: `scale(${0.9 + 0.1 * pop})`,
      }}
    >
      {words.map((w, i) => {
        const on = local >= i * per - 0.02;
        return (
          <span
            key={i}
            style={{
              color: on ? "#fff" : "rgba(255,255,255,.45)",
              WebkitTextStroke: "2px rgba(0,0,0,.6)",
              textShadow: "0 4px 18px rgba(0,0,0,.85)",
              marginRight: 16,
              display: "inline-block",
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** Big headline text block. */
export const Headline: React.FC<{ at: number; top: number; size?: number; color?: string; children: React.ReactNode }> = ({
  at,
  top,
  size = 96,
  color = "#fff",
  children,
}) => {
  const p = usePop(at, 14);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 80,
        right: 80,
        textAlign: "center",
        fontFamily,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.1,
        color,
        opacity: p,
        transform: `translateY(${(1 - p) * 40}px)`,
        textShadow: "0 6px 24px rgba(0,0,0,.8)",
      }}
    >
      {children}
    </div>
  );
};

/** Bottom gradient so captions stay readable over any photo. */
export const Scrim: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "linear-gradient(180deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,.7) 75%, rgba(0,0,0,.85) 100%)",
    }}
  />
);
