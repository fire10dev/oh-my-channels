// Landscape (1920x1080) building blocks for the TBH1 Long: photo motion, captions, HUD, chips, cards.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/BeVietnamPro";

export const { fontFamily } = loadFont("normal", { weights: ["500", "700", "800"], subsets: ["vietnamese", "latin"] });

export const K = { red: "#e0372e", bone: "#ece6d8", quartz: "#f4f1ea", night: "#0e1013", steel: "#4a525c", gold: "#ffd36b", sea: "#2a9fc9", ok: "#6fd08c" };
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const fade = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], clamp);
export const label = { fontFamily, paintOrder: "stroke", stroke: "rgba(0,0,0,.85)", strokeWidth: 8, strokeLinejoin: "round" } as const;

export const usePop = (at: number, damping = 13) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: { damping, stiffness: 150 } });
};

type Mv = { scale?: number; x?: number; y?: number };
/** Full-frame photo with Ken Burns motion. x/y are % offsets. */
export const KenBurns: React.FC<{ src: string; dur: number; start?: number; from?: Mv; to?: Mv; dim?: number; blur?: number; pos?: string }> = ({ src, dur, start = 0, from = {}, to = {}, dim = 0, blur = 0, pos = "center" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const l = (a = 0, b = 0) => a + (b - a) * p;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: K.night }}>
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `translate(${l(from.x, to.x)}%, ${l(from.y, to.y)}%) scale(${l(from.scale ?? 1.05, to.scale ?? 1.15)})`, filter: blur ? `blur(${blur}px)` : undefined }} />
      {dim > 0 && <AbsoluteFill style={{ backgroundColor: `rgba(5,8,12,${dim})` }} />}
    </AbsoluteFill>
  );
};

/** Dark "case board" background with a faint grid. */
export const Bg: React.FC<{ tint?: string }> = ({ tint = "#242a33" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${tint}, #0a0b0e 75%)` }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
  </AbsoluteFill>
);

export const FadeIn: React.FC<{ at?: number; len?: number; out?: number; children: React.ReactNode }> = ({ at = 0, len = 10, out, children }) => {
  const f = useCurrentFrame();
  let o = fade(f, at, len);
  if (out !== undefined) o *= 1 - fade(f, out, len);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

/** Rounded chip that pops in at (x, y). */
export const Chip: React.FC<{ at: number; x: number; y: number; color?: string; fg?: string; size?: number; children: React.ReactNode }> = ({ at, x, y, color = K.bone, fg = K.night, size = 40, children }) => {
  const p = usePop(at);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${p})`, transformOrigin: "left center", opacity: p, background: color, color: fg, fontFamily, fontWeight: 800, fontSize: size, padding: "10px 26px", borderRadius: 999, boxShadow: "0 10px 30px rgba(0,0,0,.45)", whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
};

/** Red rubber stamp that thuds in, centred on (cx, cy). */
export const Stamp: React.FC<{ at: number; cx: number; cy: number; size?: number; color?: string; rot?: number; children: React.ReactNode }> = ({ at, cx, cy, size = 84, color = K.red, rot = -4, children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: cx - 800, width: 1600, top: cy, textAlign: "center", opacity: p, transform: "translateY(-50%)" }}>
      <span style={{ display: "inline-block", transform: `rotate(${rot}deg) scale(${1.8 - 0.8 * p})`, border: `9px solid ${color}`, color, fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.08, padding: "10px 36px", borderRadius: 16, background: "rgba(10,10,12,.62)" }}>{children}</span>
    </div>
  );
};

/** Free text block that slides up at (x, y). */
export const Txt: React.FC<{ at: number; x: number; y: number; w?: number; size?: number; color?: string; weight?: number; align?: "left" | "center" | "right"; children: React.ReactNode }> = ({ at, x, y, w = 800, size = 56, color = "#fff", weight = 800, align = "left", children }) => {
  const p = usePop(at, 15);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: align, fontFamily, fontWeight: weight, fontSize: size, lineHeight: 1.18, color, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, textShadow: "0 4px 18px rgba(0,0,0,.85)" }}>{children}</div>
  );
};

/** Paper dossier card; each row types in at its own frame. */
export const Rows: React.FC<{ x: number; y: number; w?: number; rows: [string, string, number][]; size?: number; kw?: number }> = ({ x, y, w = 760, rows, size = 44, kw = 240 }) => {
  const f = useCurrentFrame();
  const o = fade(f, rows[0][2] - 4, 8);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, background: "rgba(236,230,216,.96)", borderRadius: 18, padding: "22px 34px", fontFamily, color: K.night, boxShadow: "0 20px 60px rgba(0,0,0,.6)", opacity: o }}>
      {rows.map(([k, v, t0]) => {
        const n = Math.floor(interpolate(f, [t0, t0 + 10], [0, v.length], clamp));
        return (
          <div key={k} style={{ display: "flex", gap: 18, fontSize: size, lineHeight: 1.5, opacity: f >= t0 ? 1 : 0.15 }}>
            <span style={{ width: kw, fontWeight: 500, color: "#5b5247", flexShrink: 0 }}>{k}</span>
            <span style={{ fontWeight: 800 }}>{f >= t0 ? v.slice(0, n) : ""}</span>
          </div>
        );
      })}
    </div>
  );
};

/** Photo credit, top-right (bottom is reserved for captions). */
export const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", right: 36, top: 30, maxWidth: 1100, textAlign: "right", fontFamily, fontWeight: 500, fontSize: 21, color: "rgba(255,255,255,.82)", background: "rgba(0,0,0,.45)", padding: "5px 14px", borderRadius: 10 }}>{text}</div>
);

/** Shows the sub-rectangle `rect` [x,y,w,h] (source px) of an image inside `box` [left,top,w,h], slow push-in. */
export const Crop: React.FC<{ src: string; rect: [number, number, number, number]; box: [number, number, number, number]; at?: number; dur: number; zoom?: number; rot?: number; frame?: boolean }> = ({ src, rect, box, at = 0, dur, zoom = 1.08, rot = 0, frame = true }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [at, at + dur], [1, zoom], clamp);
  const p = usePop(at, 16);
  const [x, y, w, h] = rect;
  const [L, T, W, H] = box;
  const s = Math.max(W / w, H / h) * z;
  return (
    <div style={{ position: "absolute", left: L, top: T, width: W, height: H, overflow: "hidden", borderRadius: 18, boxShadow: frame ? `0 0 0 5px ${K.bone}, 0 20px 60px rgba(0,0,0,.6)` : undefined, background: "#000", opacity: p, transform: `scale(${0.94 + 0.06 * p}) rotate(${rot}deg)` }}>
      <Img src={staticFile(src)} style={{ position: "absolute", maxWidth: "none", transformOrigin: "0 0", transform: `translate(${W / 2 - (x + w / 2) * s}px, ${H / 2 - (y + h / 2) * s}px) scale(${s})` }} />
    </div>
  );
};

/** Hosts a portrait-space (1080x1920) component inside the landscape frame. */
export const Port: React.FC<{ x: number; y: number; s?: number; children: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: "0 0" }}>{children}</div>
);

type Phrase = { text: string; start: number; end: number };
/** Phrase-synced caption bar at the bottom; words light up left to right. */
export const Captions: React.FC<{ phrases: Phrase[] }> = ({ phrases }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const cur = phrases.find((p, i) => t >= p.start - 0.05 && t < (phrases[i + 1]?.start ?? 1e9) - 0.05);
  if (!cur) return null;
  const words = cur.text.replace(/A-D-N/g, "ADN").split(" ");
  const per = (cur.end - cur.start) / words.length;
  const pop = spring({ frame: f - Math.round(cur.start * fps), fps, config: { damping: 16, stiffness: 200 } });
  return (
    <div style={{ position: "absolute", left: 160, right: 160, bottom: 54, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 50, lineHeight: 1.2, transform: `scale(${0.94 + 0.06 * pop})` }}>
      <span style={{ background: "rgba(8,9,12,.72)", padding: "8px 26px", borderRadius: 16, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
        {words.map((w, i) => (
          <span key={i} style={{ color: t - cur.start >= i * per - 0.02 ? "#fff" : "rgba(255,255,255,.5)", marginRight: i < words.length - 1 ? 13 : 0, display: "inline-block" }}>{w}</span>
        ))}
      </span>
    </div>
  );
};

/** Top/bottom gradient so HUD and captions stay readable over photos. */
export const Scrim: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 72%, rgba(0,0,0,.7) 100%)" }} />
);
