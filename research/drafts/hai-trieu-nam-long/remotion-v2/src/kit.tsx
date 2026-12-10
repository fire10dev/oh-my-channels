// 16:9 building blocks for the Đồng Văn Long: photo motion, captions, chips, credits (landscape port of the Short kit).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/BeVietnamPro";

export const { fontFamily } = loadFont("normal", { weights: ["500", "700", "800"], subsets: ["vietnamese", "latin"] });
export const C = { ink: "#0b1418", sea: "#1fb5d6", seaDeep: "#0c4d6b", sand: "#f2c14e", coral: "#ff6b5b", paper: "#fdf8ee", ok: "#35b36b", rock: "#b9ab8b" };
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const fade = (f: number, at: number, len = 8) => interpolate(f, [at, at + len], [0, 1], clamp);

type Mv = { scale?: number; x?: number; y?: number };
export const KenBurns: React.FC<{ src: string; start?: number; dur: number; dim?: number; blur?: number; pos?: string; from?: Mv; to?: Mv }> = ({ src, from = {}, to = {}, start = 0, dur, dim = 0, blur = 0, pos = "center" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const l = (a = 0, b = 0) => a + (b - a) * p;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: C.ink }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `translate(${l(from.x, to.x)}%, ${l(from.y, to.y)}%) scale(${l(from.scale ?? 1.04, to.scale ?? 1.14)})`, filter: blur ? `blur(${blur}px)` : undefined }} />
      {dim > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(5,12,16,${dim})` }} />}
    </AbsoluteFill>
  );
};

export const FadeIn: React.FC<{ at?: number; len?: number; out?: number; children: React.ReactNode }> = ({ at = 0, len = 8, out, children }) => {
  const f = useCurrentFrame();
  let o = fade(f, at, len);
  if (out !== undefined) o *= 1 - fade(f, out, len);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const usePop = (at: number, damping = 12) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: { damping, stiffness: 140 } });
};

/** Small photo credit, top-right corner (captions own the bottom). */
export const Credit: React.FC<{ text: string; note?: string }> = ({ text, note }) => (
  <div style={{ position: "absolute", right: 36, top: 26, textAlign: "right", fontFamily, fontWeight: 500, fontSize: 22, color: "rgba(255,255,255,.82)", textShadow: "0 1px 5px rgba(0,0,0,.95)" }}>
    {text}
    {note && <div style={{ marginTop: 8, display: "inline-block", background: "rgba(0,0,0,.6)", padding: "5px 14px", borderRadius: 10, fontWeight: 700, fontSize: 22, color: "#fff" }}>{note}</div>}
  </div>
);

/** Full-bleed photo with motion + credit. */
export const Photo: React.FC<{ src: string; d: number; start?: number; credit?: string; note?: string; dim?: number; blur?: number; pos?: string; from?: Mv; to?: Mv }> = ({ src, d, start = 0, credit, note, dim = 0.15, blur, pos, from, to }) => (
  <>
    <KenBurns src={src} start={start} dur={d} dim={dim} blur={blur} pos={pos} from={from} to={to} />
    {credit && <Credit text={credit} note={note} />}
  </>
);

/** Framed photo card at an absolute box, pops in; label under it. */
export const PhotoCard: React.FC<{ src: string; at: number; box: [number, number, number, number]; label?: string; pos?: string; rot?: number; zoom?: number }> = ({ src, at, box, label, pos = "center", rot = 0, zoom = 1 }) => {
  const p = usePop(at, 14);
  const [l, t, w, h] = box;
  return (
    <div style={{ position: "absolute", left: l, top: t, width: w, opacity: p, transform: `scale(${0.8 + 0.2 * p}) rotate(${rot}deg)` }}>
      <div style={{ width: w, height: h, borderRadius: 22, overflow: "hidden", border: "6px solid rgba(253,248,238,.95)", boxShadow: "0 18px 50px rgba(0,0,0,.55)" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})` }} />
      </div>
      {label && <div style={{ marginTop: 12, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 34, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,.9)" }}>{label}</div>}
    </div>
  );
};

export const Chip: React.FC<{ at: number; top: number; left?: number; right?: number; color?: string; size?: number; children: React.ReactNode }> = ({ at, top, left, right, color = C.sand, size = 40, children }) => {
  const p = usePop(at);
  return (
    <div style={{ position: "absolute", top, left: right === undefined ? (left ?? 70) : undefined, right, transform: `scale(${p})`, transformOrigin: right === undefined ? "left center" : "right center", opacity: p, background: color, color: C.ink, fontFamily, fontWeight: 800, fontSize: size, padding: "12px 28px", borderRadius: 999, boxShadow: "0 10px 30px rgba(0,0,0,.4)", whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
};

export const Headline: React.FC<{ at: number; top: number; size?: number; color?: string; left?: number; right?: number; align?: "center" | "left"; pill?: string; children: React.ReactNode }> = ({ at, top, size = 96, color = "#fff", left = 80, right = 80, align = "center", pill, children }) => {
  const p = usePop(at, 14);
  return (
    <div style={{ position: "absolute", top, left, right, textAlign: align, fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.1, color, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, textShadow: pill ? undefined : "0 6px 24px rgba(0,0,0,.85)" }}>
      {pill ? <span style={{ background: pill, padding: "4px 30px 10px", borderRadius: 22, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{children}</span> : children}
    </div>
  );
};

/** Paper panel for text / diagrams. */
export const Panel: React.FC<{ at: number; box: [number, number, number, number]; children: React.ReactNode; pad?: number }> = ({ at, box, children, pad = 30 }) => {
  const p = usePop(at, 16);
  const [l, t, w, h] = box;
  return (
    <div style={{ position: "absolute", left: l, top: t, width: w, height: h, boxSizing: "border-box", padding: pad, borderRadius: 30, background: "rgba(253,248,238,.96)", color: C.ink, fontFamily, opacity: p, transform: `scale(${0.9 + 0.1 * p})`, boxShadow: "0 20px 60px rgba(0,0,0,.5)" }}>
      {children}
    </div>
  );
};

type Phrase = { text: string; start: number; end: number };
/** Phrase-synced caption at the bottom; words light up left to right. */
export const Captions: React.FC<{ phrases: Phrase[] }> = ({ phrases }) => {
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
    <div style={{ position: "absolute", bottom: 54, left: 160, right: 160, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 54, lineHeight: 1.2, transform: `scale(${0.94 + 0.06 * pop})` }}>
      {words.map((w, i) => (
        <span key={i} style={{ color: local >= i * per - 0.02 ? "#fff" : "rgba(255,255,255,.5)", WebkitTextStroke: "2px rgba(0,0,0,.55)", paintOrder: "stroke", textShadow: "0 4px 16px rgba(0,0,0,.9)", marginRight: 14, display: "inline-block" }}>{w}</span>
      ))}
    </div>
  );
};

export const Scrim: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.5) 0%, rgba(0,0,0,0) 16%, rgba(0,0,0,0) 62%, rgba(0,0,0,.72) 84%, rgba(0,0,0,.88) 100%)" }} />
);

export const Night: React.FC<{ a?: string; b?: string }> = ({ a = "#20323b", b = "#0b1418" }) => <AbsoluteFill style={{ background: `linear-gradient(${a}, ${b})` }} />;
