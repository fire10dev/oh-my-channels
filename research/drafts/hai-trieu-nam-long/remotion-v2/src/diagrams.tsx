// Drawn explainers for "Hai Triệu Năm" (1920x1080): globe from the flat Blue Marble map, starfield, year-calendar, time bars, campfire illustration, ladder vs tree, Jupiter moons.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { C, clamp, fade, fontFamily, usePop } from "./kit";

const W = 1920, H = 1080;
const lab = { fontFamily, paintOrder: "stroke", stroke: "rgba(0,0,0,.85)", strokeWidth: 8, strokeLinejoin: "round" } as const;

export const Stars: React.FC<{ n?: number; seed?: string }> = ({ n = 260, seed = "s" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #0d1b2e 0%, #03060c 70%)" }}>
      <svg width={W} height={H}>
        {Array.from({ length: n }, (_, i) => {
          const r = random(`${seed}r${i}`) * 1.8 + 0.4;
          const tw = 0.55 + 0.45 * Math.sin(f * 0.08 + i);
          return <circle key={i} cx={random(`${seed}x${i}`) * W} cy={random(`${seed}y${i}`) * H} r={r} fill="#fff" opacity={(0.3 + 0.7 * random(`${seed}o${i}`)) * tw} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Rotating globe: the equirectangular Blue Marble map scrolled inside a shaded circle. */
export const Globe: React.FC<{ r: number; cx?: number; cy?: number; spin?: number; lon0?: number; glow?: boolean }> = ({ r, cx = W / 2, cy = H / 2, spin = 0.35, lon0 = 0.55, glow = true }) => {
  const f = useCurrentFrame();
  const w = 4 * r; // map is 2:1, height = 2r
  const x = -((lon0 * w + f * spin * (r / 300)) % w);
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", boxShadow: glow ? `0 0 ${r * 0.25}px ${r * 0.06}px rgba(120,190,255,.45)` : undefined }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("img/s01-earth-blue-marble.png")})`, backgroundSize: `${w}px ${2 * r}px`, backgroundPosition: `${x}px 0px`, backgroundRepeat: "repeat-x" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 36% 32%, rgba(255,255,255,.18) 0%, rgba(255,255,255,0) 35%, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 80%, rgba(0,0,0,.92) 100%)" }} />
    </div>
  );
};

/** Year calendar of Earth's history: 12 month cells + markers that pop at given frames. */
export type CalMark = { at: number; m: number; d: number; label: string; color?: string; low?: boolean };
export const YearCalendar: React.FC<{ at: number; marks: CalMark[]; top?: number; dim?: number }> = ({ at, marks, top = 150, dim = 1 }) => {
  const p = usePop(at, 16);
  const f = useCurrentFrame();
  const M = ["Th1", "Th2", "Th3", "Th4", "Th5", "Th6", "Th7", "Th8", "Th9", "Th10", "Th11", "Th12"];
  const L = 120, R = 1800, cw = (R - L) / 12, y0 = top + 210;
  const xOf = (m: number, d: number) => L + (m - 1) * cw + ((d - 0.5) / 31) * cw;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: p * dim }}>
      <svg width={W} height={H}>
        {M.map((m, i) => (
          <g key={m}>
            <rect x={L + i * cw + 3} y={y0} width={cw - 6} height={90} rx={12} fill={i === 11 ? "rgba(242,193,78,.35)" : "rgba(253,248,238,.14)"} stroke="rgba(255,255,255,.5)" strokeWidth={2} />
            <text x={L + i * cw + cw / 2} y={y0 + 58} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff" {...lab}>{m}</text>
          </g>
        ))}
        {marks.map((k, i) => {
          const q = interpolate(f, [k.at, k.at + 10], [0, 1], clamp);
          const x = xOf(k.m, k.d);
          const up = i % 2 === 0;
          const ly = up ? y0 - 30 : y0 + 150 + (k.low ? 52 : 0);
          return (
            <g key={i} opacity={q}>
              <line x1={x} y1={up ? y0 - 10 : y0 + 100} x2={x} y2={up ? y0 : y0 + 90} stroke={k.color ?? C.sand} strokeWidth={6} />
              <circle cx={x} cy={y0 + 45} r={12 * q} fill={k.color ?? C.sand} stroke="#000" strokeWidth={2} />
              <text x={Math.min(Math.max(x, 260), 1660)} y={ly} textAnchor="middle" fontSize={36} fontWeight={800} fill={k.color ?? C.sand} {...lab}>{k.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Digital clock for 31/12 counting toward midnight. */
export const EveClock: React.FC<{ at: number; time: string; label: string; top?: number; color?: string }> = ({ at, time, label, top = 300, color = C.sand }) => {
  const p = usePop(at, 12);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", fontFamily, opacity: p, transform: `scale(${0.85 + 0.15 * p})` }}>
      <div style={{ display: "inline-block", background: "rgba(5,10,16,.85)", border: `5px solid ${color}`, borderRadius: 30, padding: "18px 50px", boxShadow: "0 20px 60px rgba(0,0,0,.6)" }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#fff" }}>31 tháng 12</div>
        <div style={{ fontSize: 150, fontWeight: 800, color, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{time}</div>
      </div>
      <div style={{ marginTop: 18, fontSize: 48, fontWeight: 800, color: "#fff", textShadow: "0 4px 18px #000" }}>{label}</div>
    </div>
  );
};

/** Horizontal deep-time bars (million years ago, right = today). */
export type Bar = { from: number; to: number; label: string; color: string; at: number; icon?: string };
export const TimeBars: React.FC<{ bars: Bar[]; max: number; top?: number; unit?: string; ticks?: number[]; rowH?: number }> = ({ bars, max, top = 220, unit = "triệu năm trước", ticks = [], rowH = 110 }) => {
  const f = useCurrentFrame();
  const L = 160, R = 1760;
  const x = (ma: number) => R - (ma / max) * (R - L);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <rect x={L - 40} y={top - 70} width={R - L + 80} height={bars.length * rowH + 150} rx={30} fill="rgba(5,10,16,.72)" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} y1={top - 20} x2={x(t)} y2={top + bars.length * rowH} stroke="rgba(255,255,255,.25)" strokeWidth={2} strokeDasharray="6 8" />
          <text x={x(t)} y={top + bars.length * rowH + 44} textAnchor="middle" fontSize={30} fontWeight={700} fill="#fff" {...lab}>{t === 0 ? "nay" : t.toLocaleString("vi-VN")}</text>
        </g>
      ))}
      <text x={R} y={top - 32} textAnchor="end" fontSize={28} fontWeight={700} fill="rgba(255,255,255,.8)" {...lab}>{unit}</text>
      {bars.map((b, i) => {
        const q = interpolate(f, [b.at, b.at + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const x1 = x(b.from), x2 = x(b.to);
        const wd = Math.max(8, (x2 - x1) * q);
        const y = top + i * rowH;
        const est = b.label.length * 22;
        const gap = b.icon ? 110 : 18;
        const mode = x2 + gap + est < W - 30 ? "after" : x1 - gap - est > 40 ? "before" : "inside";
        const pop = interpolate(f, [b.at + 4, b.at + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });
        const bob = Math.sin((f - b.at) / 9 + i) * 4;
        return (
          <g key={i} opacity={Math.min(1, q * 3)}>
            <rect x={x1} y={y} width={wd} height={56} rx={14} fill={b.color} />
            {mode === "inside"
              ? <text x={x1 + 22} y={y + 42} textAnchor="start" fontSize={40} fontWeight={800} fill={C.ink} fontFamily={fontFamily}>{b.label}</text>
              : <text x={mode === "before" ? x1 - gap : x1 + wd + gap} y={y + 42} textAnchor={mode === "before" ? "end" : "start"} fontSize={40} fontWeight={800} fill="#fff" {...lab}>{b.label}</text>}
            {b.icon && mode !== "inside" && (() => {
              const ix = mode === "before" ? x1 - 52 : x1 + wd + 56;
              return <text x={ix} y={y + 28 + bob} textAnchor="middle" dominantBaseline="central" fontSize={80} transform={`translate(${ix} ${y + 28}) scale(${pop}) translate(${-ix} ${-(y + 28)})`}>{b.icon}</text>;
            })()}
          </g>
        );
      })}
    </svg>
  );
};

/** Campfire illustration (drawn): flames, glow, sparks, seated silhouettes. Labelled as illustration by the scene. */
export const Campfire: React.FC<{ zoom?: number; people?: boolean }> = ({ zoom = 1, people = true }) => {
  const f = useCurrentFrame();
  const cx = W / 2, base = 760;
  const flame = (k: number, w: number, h: number, col: string) => {
    const s = Math.sin(f * 0.35 + k * 1.7), s2 = Math.sin(f * 0.53 + k);
    const tipX = cx + s * w * 0.35 + (k - 2) * 30, tipY = base - h * (0.9 + 0.1 * s2);
    return <path key={col + k} d={`M ${cx - w + (k - 2) * 30} ${base} C ${cx - w * 0.8 + (k - 2) * 30} ${base - h * 0.5}, ${tipX - 20} ${tipY + h * 0.3}, ${tipX} ${tipY} C ${tipX + 20} ${tipY + h * 0.3}, ${cx + w * 0.8 + (k - 2) * 30} ${base - h * 0.5}, ${cx + w + (k - 2) * 30} ${base} Z`} fill={col} />;
  };
  const glow = 0.85 + 0.15 * Math.sin(f * 0.4);
  const person = (x: number, s: number, flip: boolean) => (
    <g transform={`translate(${x},${base + 40}) scale(${flip ? -s : s},${s})`} fill="#0a0604">
      <ellipse cx={0} cy={-210} rx={42} ry={50} />
      <path d="M -70 0 C -80 -120, -60 -160, 0 -165 C 60 -160, 80 -110, 90 -40 L 150 -30 L 150 0 Z" />
    </g>
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "radial-gradient(ellipse at 50% 70%, #3a1a08 0%, #120804 45%, #040203 80%)" }}>
      <svg width={W} height={H} style={{ transform: `scale(${zoom})`, transformOrigin: "50% 65%" }}>
        <defs>
          <radialGradient id="glow"><stop offset="0%" stopColor="#ffb347" stopOpacity={0.75 * glow} /><stop offset="100%" stopColor="#ff6a00" stopOpacity={0} /></radialGradient>
        </defs>
        <ellipse cx={cx} cy={base - 60} rx={700} ry={420} fill="url(#glow)" />
        <ellipse cx={cx} cy={base + 70} rx={900} ry={120} fill="#1d0e06" />
        {people && <>{person(cx - 520, 1.05, false)}{person(cx + 520, 1.1, true)}{person(cx - 300, 0.75, false)}{person(cx + 310, 0.7, true)}</>}
        <rect x={cx - 200} y={base - 10} width={400} height={34} rx={17} fill="#3b2412" transform={`rotate(-8 ${cx} ${base})`} />
        <rect x={cx - 200} y={base - 10} width={400} height={34} rx={17} fill="#4a2d16" transform={`rotate(9 ${cx} ${base})`} />
        {[0, 1, 2, 3, 4].map((k) => flame(k, 120, 330 - Math.abs(k - 2) * 70, "#ff5a1f"))}
        {[1, 2, 3].map((k) => flame(k, 80, 240 - Math.abs(k - 2) * 60, "#ffb02e"))}
        {flame(2, 45, 150, "#fff1a8")}
        {Array.from({ length: 24 }, (_, i) => {
          const t = ((f * 1.6 + i * 37) % 160) / 160;
          const sx = cx + (random(`sp${i}`) - 0.5) * 260 + Math.sin(f * 0.1 + i) * 30 * t;
          return <circle key={i} cx={sx} cy={base - 200 - t * 520} r={3 + 2 * random(`sr${i}`)} fill="#ffd27a" opacity={1 - t} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Wrong idea: a straight ladder of steps, then a red X. */
export const Ladder: React.FC<{ at: number; xAt: number }> = ({ at, xAt }) => {
  const f = useCurrentFrame();
  const steps = ["vi khuẩn", "cá", "bò sát", "khỉ", "NGƯỜI"];
  const x = usePop(xAt, 9);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      {steps.map((s, i) => {
        const q = interpolate(f, [at + i * 6, at + i * 6 + 10], [0, 1], clamp);
        const bx = 260 + i * 290, by = 700 - i * 110;
        return (
          <g key={s} opacity={q}>
            <rect x={bx} y={by} width={260} height={90} rx={16} fill={i === 4 ? C.sand : "rgba(253,248,238,.92)"} />
            <text x={bx + 130} y={by + 60} textAnchor="middle" fontSize={40} fontWeight={800} fill={C.ink} fontFamily={fontFamily}>{s}</text>
            {i < 4 && <path d={`M ${bx + 230} ${by - 10} L ${bx + 300} ${by - 70}`} stroke="#fff" strokeWidth={8} markerEnd="" />}
          </g>
        );
      })}
      <g opacity={x} transform={`translate(960 460) scale(${0.6 + 0.4 * x})`}>
        <line x1={-330} y1={-280} x2={330} y2={280} stroke="#e23b3b" strokeWidth={42} strokeLinecap="round" />
        <line x1={330} y1={-280} x2={-330} y2={280} stroke="#e23b3b" strokeWidth={42} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Small cladogram: human + chimp share an ancestor; gorilla further out. */
export const MiniTree: React.FC<{ at: number; nodeAt: number }> = ({ at, nodeAt }) => {
  const f = useCurrentFrame();
  const d = interpolate(f, [at, at + 30], [0, 1], clamp);
  const n = usePop(nodeAt, 12);
  const line = (p: string, k: number) => <path d={p} stroke={C.ink} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, Math.max(0, d * 1.6 - k * 0.3))} />;
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <rect x={260} y={130} width={1400} height={680} rx={34} fill="rgba(253,248,238,.97)" />
      {line("M 960 760 L 960 640", 0)}
      {line("M 960 640 L 600 640 L 600 300", 0.5)}
      {line("M 960 640 L 1180 640 L 1180 470", 0.5)}
      {line("M 1180 470 L 1020 470 L 1020 300", 1)}
      {line("M 1180 470 L 1340 470 L 1340 300", 1)}
      <g fontFamily={fontFamily} fontWeight={800} fontSize={44} textAnchor="middle" fill={C.ink} opacity={d}>
        <text x={600} y={270}>khỉ đột</text>
        <text x={1020} y={270}>tinh tinh</text>
        <text x={1340} y={270} fill="#c0392b">người</text>
      </g>
      <g opacity={n}>
        <circle cx={1180} cy={470} r={26} fill={C.sand} stroke={C.ink} strokeWidth={6} />
        <text x={1150} y={540} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={C.ink}>tổ tiên chung</text>
        <text x={1150} y={584} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="#555">≈ 5–13 triệu năm trước</text>
      </g>
      <text x={300} y={790} fontFamily={fontFamily} fontWeight={700} fontSize={26} fill="#777">Sơ đồ đơn giản hóa, không theo tỷ lệ</text>
    </svg>
  );
};

/** Jupiter with four moons orbiting (Galileo 1610). */
export const Jupiter: React.FC<{ at: number; cx?: number; cy?: number }> = ({ at, cx = 1380, cy = 470 }) => {
  const f = useCurrentFrame();
  const p = usePop(at, 14);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: p }}>
      <circle cx={cx} cy={cy} r={330} fill="rgba(5,10,20,.82)" />
      {[150, 200, 250, 300].map((r, i) => {
        const a = (f - at) * (0.06 / (i + 1)) + i * 1.9;
        return (
          <g key={r}>
            <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.28} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth={2} />
            <circle cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r * 0.28} r={11} fill="#f4f0e0" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={80} fill="#d9a066" />
      {[-40, -15, 10, 35].map((y, i) => <rect key={y} x={cx - 80} y={cy + y} width={160} height={12} fill={i % 2 ? "#b5733f" : "#e8c294"} opacity={0.8} clipPath="circle(80px)" />)}
      <text x={cx} y={cy + 270} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff" {...lab}>Sao Mộc và 4 mặt trăng (sơ đồ)</text>
    </svg>
  );
};

/** Wavy layers stacking up (stromatolite growth), drawn. */
export const Layers: React.FC<{ at: number; n?: number; box: [number, number, number, number] }> = ({ at, n = 9, box }) => {
  const f = useCurrentFrame();
  const [l, t, w, h] = box;
  const shown = Math.floor(interpolate(f, [at, at + 60], [0, n], clamp));
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <rect x={l} y={t} width={w} height={h} rx={26} fill="rgba(253,248,238,.95)" />
      {Array.from({ length: shown }, (_, i) => {
        const y = t + h - 60 - i * ((h - 120) / n);
        const pts = Array.from({ length: 21 }, (_, k) => `${l + 40 + (k / 20) * (w - 80)},${y - Math.sin((k / 20) * Math.PI) * (40 + i * 6)}`).join(" L ");
        return <path key={i} d={`M ${pts}`} stroke={i % 2 ? "#7a5c3a" : "#3e8a5a"} strokeWidth={12} fill="none" strokeLinecap="round" />;
      })}
      <text x={l + w / 2} y={t + 56} textAnchor="middle" fontSize={32} fontWeight={800} fill={C.ink} fontFamily={fontFamily}>Sơ đồ: thảm vi khuẩn + bùn, từng lớp</text>
    </svg>
  );
};

/** Pin + pulsing ring on a full-frame flat map (x, y as 0..1 of the map). */
export const MapPin: React.FC<{ at: number; x: number; y: number; label: string; mapW: number; mapH: number; left: number; top: number }> = ({ at, x, y, label, mapW, mapH, left, top }) => {
  const f = useCurrentFrame();
  const p = usePop(at, 10);
  const px = left + x * mapW, py = top + y * mapH;
  const ring = ((f - at) % 30) / 30;
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: p }}>
      <circle cx={px} cy={py} r={20 + ring * 70} fill="none" stroke={C.coral} strokeWidth={6} opacity={1 - ring} />
      <circle cx={px} cy={py} r={16} fill={C.coral} stroke="#fff" strokeWidth={5} />
      <text x={px + 34} y={py - 24} fontSize={44} fontWeight={800} fill="#fff" {...lab}>{label}</text>
    </svg>
  );
};

/** Diagonal streak (asteroid) flying into a point. */
export const Streak: React.FC<{ at: number; len: number; x: number; y: number }> = ({ at, len, x, y }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const flash = interpolate(f, [at + len, at + len + 4, at + len + 20], [0, 1, 0], clamp);
  const sx = x - 900 * (1 - t), sy = y - 500 * (1 - t);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs><linearGradient id="tail" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffb347" stopOpacity={0} /><stop offset="100%" stopColor="#fff3c4" /></linearGradient></defs>
        {t > 0 && t < 1 && <><line x1={sx - 260} y1={sy - 145} x2={sx} y2={sy} stroke="url(#tail)" strokeWidth={16} strokeLinecap="round" /><circle cx={sx} cy={sy} r={14} fill="#fff" /></>}
      </svg>
      <AbsoluteFill style={{ background: "#fff2cc", opacity: flash * 0.8 }} />
    </AbsoluteFill>
  );
};

/** Rapid photo montage: one image every `every` frames (for hooks / recaps). */
export const Montage: React.FC<{ srcs: string[]; every: number; start?: number }> = ({ srcs, every, start = 0 }) => {
  const f = useCurrentFrame();
  const i = Math.max(0, Math.min(srcs.length - 1, Math.floor((f - start) / every)));
  const local = f - start - i * every;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={staticFile(srcs[i])} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.08 + local * 0.004})`, filter: "brightness(.8)" }} />
      <AbsoluteFill style={{ background: "#fff", opacity: interpolate(local, [0, 4], [0.5, 0], clamp) }} />
    </AbsoluteFill>
  );
};

export { fade };
