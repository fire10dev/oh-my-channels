// Science diagrams for the Doomsday Shorts. All drawn here (no outside images). viewBox 1080×900.
import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { brain } from "./brain";

export const C = { cream: "#f5f0e5", green: "#237a52", orange: "#f59e0b", ink: "#18362d", mint: "#52be81", earth: "#3f8fc4", red: "#c8452f", paper: "#fffaf0" };
export const FONT = "Quicksand";
type V = Record<string, string | number | undefined> & { k: string };
type P = { v: V; f: number; d: number };

const cl = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => 1 - Math.pow(1 - cl(x), 3);
const T: React.FC<{ x: number; y: number; s?: number; c?: string; w?: number; children: React.ReactNode; o?: number }> = ({ x, y, s = 56, c = C.ink, w = 700, children, o = 1 }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} fontFamily={FONT} textAnchor="middle" opacity={o}>{children}</text>
);
const Label: React.FC<{ text?: string | number; f: number; y?: number }> = ({ text, f, y = 840 }) => {
  if (!text) return null;
  const s = String(text); const w = Math.max(260, s.length * 34 + 80); const o = ease(f / 12);
  return (
    <g opacity={o} transform={`translate(540 ${y + (1 - o) * 30})`}>
      <rect x={-w / 2} y={-52} width={w} height={84} rx={42} fill={C.orange} />
      <T x={0} y={4} s={48} c={C.ink}>{s}</T>
    </g>
  );
};
const Earth: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = C.earth }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={c} stroke={C.ink} strokeWidth={6} />
    <path d={`M${x - r * 0.5} ${y - r * 0.3} q${r * 0.3} ${-r * 0.3} ${r * 0.55} 0 t${r * 0.3} ${r * 0.35} q${-r * 0.4} ${r * 0.3} ${-r * 0.7} ${r * 0.1}z`} fill={C.mint} stroke={C.ink} strokeWidth={4} />
    <ellipse cx={x + r * 0.3} cy={y + r * 0.45} rx={r * 0.22} ry={r * 0.12} fill={C.mint} stroke={C.ink} strokeWidth={3} />
  </g>
);
const seeded = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Collide: React.FC<P> = ({ v, f, d }) => {
  const p = ease(f / (d * 0.85)); const gap = interpolate(p, [0, 1], [330, 175]);
  return (<g><Earth x={540 - gap} y={420} r={150} /><Earth x={540 + gap} y={420} r={150} c="#5fa7d6" />
    <path d={`M${540 - 40} 420 h80`} stroke={C.orange} strokeWidth={10} strokeLinecap="round" opacity={0.3 + 0.7 * Math.abs(Math.sin(f / 5))} />
    <Label text={v.label} f={f} /></g>);
};
const Title: React.FC<P> = ({ v, f }) => {
  const { fps } = useVideoConfig(); const s = spring({ frame: f, fps, config: { damping: 12 } });
  const txt = String(v.text); const size = Math.min(150, Math.floor(1500 / txt.length));
  return (<g transform={`translate(540 420) scale(${0.6 + 0.4 * s})`}>
    <rect x={-480} y={-150} width={960} height={260} rx={60} fill={C.green} />
    <T x={0} y={size * 0.32} s={size} c="#fff">{txt}</T>
    {v.sub ? <T x={0} y={230} s={56} c={C.ink} w={600}>{v.sub}</T> : null}
  </g>);
};
const EarthMoon: React.FC<P> = ({ v, f, d }) => {
  const p = ease(f / (d * 0.5)); const bulge = 1 + 0.08 * Math.sin(f / 8);
  return (<g><ellipse cx={260} cy={420} rx={190 * bulge} ry={175} fill="#9fd0ee" opacity={0.6} /><Earth x={260} y={420} r={150} />
    <circle cx={880} cy={420} r={48} fill="#e7e2d4" stroke={C.ink} strokeWidth={6} />
    <line x1={420} y1={600} x2={420 + 420 * p} y2={600} stroke={C.ink} strokeWidth={6} strokeDasharray="18 14" />
    <T x={640} y={680} s={60}>{v.label}</T></g>);
};
const Bars: React.FC<P> = ({ v, f, d }) => {
  const p = ease(f / (d * 0.6)); const r = Number(v.ratio); const max = 560; const a = Math.max(14, max / Math.max(r, 1)); const b = max;
  return (<g>
    <rect x={180} y={720 - a * p} width={260} height={a * p} rx={24} fill={C.mint} stroke={C.ink} strokeWidth={6} />
    <rect x={640} y={720 - b * p} width={260} height={b * p} rx={24} fill={C.orange} stroke={C.ink} strokeWidth={6} />
    <T x={310} y={790} s={44} w={600}>{v.a}</T><T x={770} y={790} s={44} w={600}>{v.b}</T>
    <T x={770} y={720 - b * p - 30} s={76} o={cl((p - 0.6) * 3)}>{v.label}</T></g>);
};
const Roche: React.FC<P> = ({ v, f, d }) => {
  const p = cl(f / (d * 0.9)); const gap = interpolate(p, [0, 0.6], [320, 200], { extrapolateRight: "clamp" });
  const st = 1 + 0.5 * cl((p - 0.35) / 0.3); const br = cl((p - 0.65) / 0.3);
  return (<g>
    <circle cx={540} cy={420} r={330} fill="none" stroke={C.orange} strokeWidth={8} strokeDasharray="24 18" />
    {br < 0.05 ? (<><ellipse cx={540 - gap} cy={420} rx={130 * st} ry={130 / st} fill={C.earth} stroke={C.ink} strokeWidth={6} />
      <ellipse cx={540 + gap} cy={420} rx={130 * st} ry={130 / st} fill="#5fa7d6" stroke={C.ink} strokeWidth={6} /></>) :
      Array.from({ length: 46 }, (_, i) => { const side = i % 2 ? 1 : -1; const a = seeded(i) * Math.PI * 2; const rr = 40 + 160 * br * seeded(i + 9);
        return <circle key={i} cx={540 + side * gap + Math.cos(a) * rr} cy={420 + Math.sin(a) * rr * 0.7} r={10 + 18 * seeded(i + 3)} fill={side > 0 ? "#5fa7d6" : C.earth} stroke={C.ink} strokeWidth={3} />; })}
    <Label text={v.label} f={f} /></g>);
};
const Debris: React.FC<P> = ({ f }) => (<g>{Array.from({ length: 70 }, (_, i) => { const a = seeded(i) * 6.28 + f / (40 + 30 * seeded(i + 1)); const r = 60 + 300 * seeded(i + 2);
  return <circle key={i} cx={540 + Math.cos(a) * r} cy={420 + Math.sin(a) * r * 0.55} r={6 + 16 * seeded(i + 5)} fill={seeded(i + 7) > 0.5 ? C.orange : C.red} stroke={C.ink} strokeWidth={2} />; })}
  <circle cx={540} cy={420} r={70} fill={C.orange} opacity={0.5 + 0.3 * Math.sin(f / 4)} /></g>);
const Impact: React.FC<P> = ({ v, f, d }) => {
  const p = ease(f / (d * 0.55)); const hit = p > 0.97; const fl = hit ? cl(1 - (f - d * 0.55) / 20) : 0;
  return (<g><circle cx={600} cy={430} r={190} fill={C.orange} stroke={C.ink} strokeWidth={6} />
    <circle cx={interpolate(p, [0, 1], [80, 390])} cy={interpolate(p, [0, 1], [150, 330])} r={95} fill={C.red} stroke={C.ink} strokeWidth={6} />
    <T x={interpolate(p, [0, 1], [80, 390])} y={interpolate(p, [0, 1], [150, 330]) + 14} s={40} c="#fff">Theia</T>
    <circle cx={430} cy={340} r={260 * (1 - fl) + 40} fill="#fff4c2" opacity={fl} /><Label text={v.label} f={f} /></g>);
};
const MoonForm: React.FC<P> = ({ f, d }) => {
  const p = ease(f / (d * 0.8));
  return (<g><Earth x={360} y={430} r={150} />
    {Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * 6.28 + f / 50; const r = 300; const tx = 820, ty = 300;
      const x = 360 + Math.cos(a) * r, y = 430 + Math.sin(a) * r * 0.45;
      return <circle key={i} cx={x + (tx - x) * p} cy={y + (ty - y) * p} r={9} fill="#d9d2c0" stroke={C.ink} strokeWidth={2} opacity={1 - p * 0.9} />; })}
    <circle cx={820} cy={300} r={80 * p} fill="#e7e2d4" stroke={C.ink} strokeWidth={6} /></g>);
};
const Rocks: React.FC<P> = ({ v, f }) => {
  const o = ease(f / 15);
  const rock = (x: number, c: string) => <path d={`M${x - 150} 470 q20 -150 150 -160 q140 10 150 140 q-20 110 -150 110 q-140 0 -150 -90z`} fill={c} stroke={C.ink} strokeWidth={6} />;
  return (<g opacity={o}>{rock(270, "#cfc8b8")}{rock(810, "#b9b2a2")}<T x={540} y={470} s={140} c={C.green}>=</T>
    <T x={270} y={680} s={44} w={600}>{v.a}</T><T x={810} y={680} s={44} w={600}>{v.b}</T></g>);
};
const Mantle: React.FC<P> = ({ v, f, d }) => {
  const p = ease(f / (d * 0.5)); const g = v.glow ? 0.6 + 0.4 * Math.sin(f / 6) : 1;
  return (<g><circle cx={540} cy={430} r={360} fill="#f3b562" stroke={C.ink} strokeWidth={6} />
    <circle cx={540} cy={430} r={200} fill="#e0823a" stroke={C.ink} strokeWidth={4} /><circle cx={540} cy={430} r={110} fill="#c8452f" />
    <path d="M330 470 q40 -70 110 -40 q10 60 -40 90z" fill={C.green} opacity={p * g} stroke={C.ink} strokeWidth={4} />
    <path d="M650 300 q70 -20 100 40 q-40 50 -100 30z" fill={C.green} opacity={p * g} stroke={C.ink} strokeWidth={4} />
    <circle cx={540} cy={430} r={360} fill="none" stroke={C.ink} strokeWidth={10} /><Label text={v.label} f={f} /></g>);
};
const Bubbles: React.FC<P> = ({ v, f, d }) => {
  const p = ease(f / (d * 0.7));
  return (<g>{Array.from({ length: v.touch ? 2 : 9 }, (_, i) => { const x = v.touch ? 540 + (i ? 1 : -1) * 160 * (1.4 - 0.4 * p) : 120 + seeded(i) * 840; const y = v.touch ? 420 : 140 + seeded(i + 4) * 560;
    const r = v.touch ? 170 : (50 + 90 * seeded(i + 8)) * (0.4 + 0.6 * p);
    return <circle key={i} cx={x} cy={y} r={r} fill={i === 0 ? C.orange : C.mint} fillOpacity={0.35} stroke={C.ink} strokeWidth={5} />; })}
    {v.touch && p > 0.9 ? <circle cx={540} cy={420} r={30 + 10 * Math.sin(f / 3)} fill="#fff4c2" /> : null}<Label text={v.label} f={f} /></g>);
};
const Cmb: React.FC<P> = ({ v, f }) => (<g>
  <clipPath id="ell"><ellipse cx={540} cy={420} rx={470} ry={260} /></clipPath>
  <g clipPath="url(#ell)"><rect x={60} y={150} width={960} height={540} fill="#e9b04c" />
    {Array.from({ length: 160 }, (_, i) => <circle key={i} cx={70 + seeded(i) * 940} cy={160 + seeded(i + 1) * 520} r={14 + 30 * seeded(i + 2)} fill={seeded(i + 3) > 0.5 ? "#d9773a" : "#6fb3c9"} opacity={0.55} />)}
    {v.cold ? <circle cx={700} cy={500} r={70} fill="#2f6fa0" opacity={0.85} /> : null}</g>
  <ellipse cx={540} cy={420} rx={470} ry={260} fill="none" stroke={C.ink} strokeWidth={6} />
  {v.ring ? <circle cx={400} cy={380} r={95} fill="none" stroke={C.green} strokeWidth={12} opacity={ease(f / 20)} /> : null}
  {v.cold ? <circle cx={700} cy={500} r={100 + 6 * Math.sin(f / 5)} fill="none" stroke={C.orange} strokeWidth={10} /> : null}
  <Label text={v.label} f={f} /></g>);
const Grid: React.FC<P> = ({ v, f }) => (<g>{Array.from({ length: 12 }, (_, i) => { const x = 150 + (i % 4) * 260, y = 120 + Math.floor(i / 4) * 230; const o = ease((f - i * 3) / 10);
  return <g key={i} opacity={o}><rect x={x - 110} y={y - 90} width={220} height={180} rx={30} fill={v.repeat ? (i % 3 === 0 ? C.orange : C.mint) : i === 5 ? C.orange : C.mint} fillOpacity={0.5} stroke={C.ink} strokeWidth={5} />
    {v.repeat ? <g fill={C.ink}><circle cx={x - 40} cy={y - 20} r={14} /><circle cx={x + 30} cy={y + 25} r={14} /><circle cx={x + 40} cy={y - 35} r={10} /></g> : <Earth x={x} y={y} r={50} />}</g>; })}
  <Label text={v.label} f={f} /></g>);
const Tower: React.FC<P> = ({ f }) => (<g>{[4, 3, 2, 1].map((n, i) => { const o = ease((f - i * 5) / 10); const hi = n === 1;
  return <g key={n} opacity={o}><rect x={240 + i * 10} y={100 + i * 170} width={600 - i * 20} height={140} rx={30} fill={hi ? C.orange : C.mint} fillOpacity={hi ? 1 : 0.45} stroke={C.ink} strokeWidth={5} />
    <T x={540} y={190 + i * 170} s={56}>{`Tầng ${n}`}</T></g>; })}</g>);
const Clone: React.FC<P> = ({ f }) => { const o = ease(f / 15); return (<g>
  <g dangerouslySetInnerHTML={{ __html: brain(300, 420, 300, (f % 90) / 90, "story", 0, 1, f / 30) }} />
  <g opacity={o} dangerouslySetInnerHTML={{ __html: brain(780, 420, 300, (f % 90) / 90, "aha", 0, -1, f / 30 + 1) }} />
  <T x={780} y={700} s={48} o={o}>bản sao?</T></g>); };
const Power: React.FC<P> = ({ f }) => { const o = ease(f / 12); return (<g opacity={o}>
  <T x={470} y={520} s={250}>10</T><T x={690} y={360} s={120} c={C.green}>10</T><T x={820} y={290} s={80} c={C.orange}>28</T><T x={540} y={700} s={64} w={600}>mét</T></g>); };
const Well: React.FC<P> = ({ v, f, d }) => {
  const p = v.roll ? ease((f - d * 0.25) / (d * 0.4)) : 0; const bx = interpolate(p, [0, 1], [330, 760]); const by = p < 0.5 ? interpolate(p, [0, 0.5], [500, 430]) : interpolate(p, [0.5, 1], [430, 690]);
  return (<g><path d="M80 380 Q200 380 260 450 Q330 540 400 450 Q470 380 560 420 Q660 470 700 640 Q760 760 840 640 Q900 470 1000 380" fill="none" stroke={C.ink} strokeWidth={10} />
    <circle cx={bx} cy={by - 38} r={38} fill={C.orange} stroke={C.ink} strokeWidth={6} />
    <T x={330} y={640} s={40} w={600}>vũ trụ của ta?</T><T x={770} y={830} s={40} w={600}>ổn định hơn</T>
    {v.roll && p > 0.95 ? <circle cx={770} cy={650} r={60 + (f - d * 0.65) * 9} fill={C.red} fillOpacity={0.25} stroke={C.red} strokeWidth={6} /> : null}</g>);
};
const BubbleGrow: React.FC<P> = ({ f, d }) => { const r = interpolate(f, [0, d], [20, 640]);
  return (<g>{Array.from({ length: 50 }, (_, i) => { const x = 60 + seeded(i) * 960, y = 60 + seeded(i + 2) * 760; const gone = Math.hypot(x - 540, y - 420) < r;
    return <circle key={i} cx={x} cy={y} r={6 + 6 * seeded(i + 4)} fill={C.orange} opacity={gone ? 0 : 1} />; })}
    <circle cx={540} cy={420} r={r} fill={C.ink} fillOpacity={0.85} stroke={C.red} strokeWidth={10} /></g>); };
const Timeline: React.FC<P> = ({ f, d }) => { const p = ease(f / (d * 0.7)); return (<g>
  <rect x={100} y={300} width={22} height={90} rx={8} fill={C.green} /><T x={300} y={260} s={44} w={600}>13,8 tỷ năm</T>
  <rect x={100} y={500} width={880 * p} height={90} rx={20} fill={C.orange} /><T x={540} y={680} s={48}>thời gian chờ: còn dài hơn rất rất nhiều →</T></g>); };
const Clock: React.FC<P> = ({ f }) => { const a = -f * 8; return (<g><circle cx={540} cy={420} r={300} fill={C.paper} stroke={C.ink} strokeWidth={10} />
  {Array.from({ length: 12 }, (_, i) => <line key={i} x1={540 + Math.cos(i * 0.5236) * 250} y1={420 + Math.sin(i * 0.5236) * 250} x2={540 + Math.cos(i * 0.5236) * 280} y2={420 + Math.sin(i * 0.5236) * 280} stroke={C.ink} strokeWidth={8} />)}
  <line x1={540} y1={420} x2={540 + Math.sin((a * Math.PI) / 180) * 220} y2={420 - Math.cos((a * Math.PI) / 180) * 220} stroke={C.orange} strokeWidth={14} strokeLinecap="round" />
  <line x1={540} y1={420} x2={540 + Math.sin((a * Math.PI) / 2160) * 150} y2={420 - Math.cos((a * Math.PI) / 2160) * 150} stroke={C.ink} strokeWidth={18} strokeLinecap="round" />
  <path d="M790 140 a300 300 0 0 0 -120 -60" stroke={C.green} strokeWidth={14} fill="none" markerEnd="" /><T x={830} y={110} s={64} c={C.green}>↺</T></g>); };
const Gps: React.FC<P> = ({ v, f }) => { const a = f / 60; const sx = 540 + Math.cos(a) * 380, sy = 470 + Math.sin(a) * 250;
  return (<g><ellipse cx={540} cy={470} rx={380} ry={250} fill="none" stroke={C.ink} strokeWidth={4} strokeDasharray="14 12" /><Earth x={540} y={470} r={140} />
    <g transform={`translate(${sx} ${sy})`}><rect x={-30} y={-24} width={60} height={48} rx={8} fill={C.orange} stroke={C.ink} strokeWidth={5} /><rect x={-110} y={-14} width={70} height={28} fill={C.green} stroke={C.ink} strokeWidth={4} /><rect x={40} y={-14} width={70} height={28} fill={C.green} stroke={C.ink} strokeWidth={4} /></g>
    <Label text={v.label} f={f} y={120} /></g>); };
const Wormhole: React.FC<P> = ({ v, f }) => (<g>
  {Array.from({ length: 9 }, (_, i) => { const y = 160 + i * 70; const w = 40 + Math.pow(Math.abs(i - 4), 2) * 26; return <ellipse key={i} cx={540} cy={y} rx={w} ry={18 + Math.abs(i - 4) * 3} fill="none" stroke={i === 4 ? C.orange : C.green} strokeWidth={6} />; })}
  <circle cx={540} cy={160 + ((f * 6) % 560)} r={18} fill={C.orange} stroke={C.ink} strokeWidth={4} />
  <Label text={v.label} f={f} /></g>);
const Party: React.FC<P> = ({ v, f }) => (<g>
  <rect x={190} y={420} width={700} height={40} rx={18} fill={C.green} stroke={C.ink} strokeWidth={5} /><rect x={230} y={460} width={20} height={200} fill={C.ink} /><rect x={830} y={460} width={20} height={200} fill={C.ink} />
  {[300, 470, 640, 800].map((x, i) => <g key={i}><rect x={x - 45} y={540} width={90} height={20} rx={8} fill={C.orange} stroke={C.ink} strokeWidth={4} /><rect x={x - 45} y={420 - 140} width={18} height={140} fill="none" /></g>)}
  {[330, 520, 710].map((x, i) => <g key={i}><path d={`M${x - 22} 330 h44 l-10 60 h-24z`} fill="#fff6c9" stroke={C.ink} strokeWidth={4} /><line x1={x} y1={390} x2={x} y2={420} stroke={C.ink} strokeWidth={4} /></g>)}
  <rect x={360} y={120} width={360} height={120} rx={20} fill={C.paper} stroke={C.ink} strokeWidth={5} transform={`rotate(-4 540 180)`} />
  <T x={540} y={175} s={36} w={600}>Chào mừng</T><T x={540} y={220} s={30} w={600}>người du hành thời gian</T>
  {v.empty ? <T x={540} y={740} s={52} c={C.red} o={0.5 + 0.5 * Math.sin(f / 5)}>( không ai đến )</T> : null}
  <Label text={v.label} f={f} y={850} /></g>);
const Particles: React.FC<P> = ({ v, f }) => (<g>
  {Array.from({ length: 26 }, (_, i) => { const y = 80 + seeded(i) * 700; const x = ((f * (14 + 10 * seeded(i + 1)) + seeded(i + 2) * 1400) % 1400) - 200;
    return <line key={i} x1={x - 120} y1={y} x2={x} y2={y} stroke={seeded(i + 5) > 0.5 ? C.orange : C.green} strokeWidth={8} strokeLinecap="round" />; })}
  {v.ship ? <g transform="translate(540 430)"><ellipse cx={0} cy={0} rx={190} ry={70} fill={C.paper} stroke={C.ink} strokeWidth={6} /><circle cx={60} cy={-8} r={28} fill="#9fd0ee" stroke={C.ink} strokeWidth={5} /><path d="M-190 0 l-60 -50 v100z" fill={C.orange} stroke={C.ink} strokeWidth={5} /></g> : null}
  <Label text={v.label} f={f} /></g>);
const Eye: React.FC<P> = ({ v, f }) => { const fl = (f % 26) < 4; return (<g>
  <path d="M220 430 Q540 220 860 430 Q540 640 220 430z" fill={C.paper} stroke={C.ink} strokeWidth={8} />
  <path d="M220 430 Q540 600 860 430" fill="none" stroke={C.ink} strokeWidth={10} />{[300, 420, 540, 660, 780].map((x) => <line key={x} x1={x} y1={505} x2={x - 10} y2={560} stroke={C.ink} strokeWidth={6} />)}
  {fl ? <g fill="#fff6a8" stroke={C.orange} strokeWidth={4}><path d="M540 300 l20 50 50 -10 -35 40 35 40 -50 -10 -20 50 -20 -50 -50 10 35 -40 -35 -40 50 10z" /></g> : null}
  {v.ray ? <line x1={80} y1={160 + ((f * 9) % 120)} x2={1000} y2={600 - ((f * 9) % 120)} stroke={C.red} strokeWidth={8} strokeDasharray="30 16" /> : null}</g>); };
const Dna: React.FC<P> = ({ v, f }) => (<g>{Array.from({ length: 18 }, (_, i) => { const y = 100 + i * 38; const ph = i * 0.6 + f / 12; const x1 = 540 + Math.sin(ph) * 170, x2 = 540 - Math.sin(ph) * 170;
  const broken = v.broken && i >= 8 && i <= 10;
  return <g key={i}>{broken ? null : <line x1={x1} y1={y} x2={x2} y2={y} stroke={C.ink} strokeWidth={4} opacity={0.5} />}
    <circle cx={x1 + (broken ? 40 : 0)} cy={y} r={14} fill={C.green} /><circle cx={x2 - (broken ? 40 : 0)} cy={y} r={14} fill={C.orange} /></g>; })}
  {v.broken ? <path d="M380 420 l40 -30 30 40 40 -40 30 40 40 -30" fill="none" stroke={C.red} strokeWidth={10} /> : null}
  <Label text={v.label} f={f} /></g>);
const Bone: React.FC<P> = ({ v, f }) => { const o = ease(f / 12);
  const bone = (y: number, fill: string, dense: boolean) => <g><path d={`M200 ${y} q-60 -60 0 -70 q40 -10 50 30 h580 q10 -40 50 -30 q60 10 0 70 q60 60 0 70 q-40 10 -50 -30 h-580 q-10 40 -50 30 q-60 -10 0 -70z`} fill={fill} stroke={C.ink} strokeWidth={6} />
    {!dense && Array.from({ length: 22 }, (_, i) => <circle key={i} cx={270 + i * 25} cy={y + (i % 2 ? -12 : 14)} r={7} fill={C.cream} />)}</g>;
  return (<g opacity={o}>{bone(260, "#efe6cf", false)}<T x={540} y={180} s={40} w={600}>xương bình thường</T>
    {bone(560, "#d9cba6", true)}<T x={540} y={480} s={40} w={600}>xương đặc (đột biến)</T><Label text={v.label} f={f} /></g>); };
const Mountain: React.FC<P> = ({ v, f }) => (<g><path d="M40 760 L330 260 L470 470 L640 180 L1040 760z" fill={C.mint} stroke={C.ink} strokeWidth={8} />
  <path d="M570 300 L640 180 L715 300 Q680 280 640 310 Q600 280 570 300z" fill="#fff" stroke={C.ink} strokeWidth={5} />
  {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={150 + i * 110} cy={150 + 40 * Math.sin(f / 10 + i)} r={10} fill="#9fd0ee" opacity={0.6} />)}
  <T x={880} y={120} s={44} w={600}>ít oxy</T><Label text={v.label} f={f} /></g>);
const Storm: React.FC<P> = ({ v, f }) => { const strike = (f % 40) < 6; return (<g>
  <path d="M240 330 q-30 -140 120 -150 q60 -110 200 -60 q140 -40 180 80 q130 10 110 130z" fill={strike ? "#7c8a8f" : "#4f5d62"} stroke={C.ink} strokeWidth={6} />
  {strike ? <path d="M560 340 l-70 170 h70 l-60 200 160 -250 h-80 l60 -120z" fill="#ffe14d" stroke={C.ink} strokeWidth={5} /> : null}<Label text={v.label} f={f} /></g>); };
const Rocket: React.FC<P> = ({ f, d }) => { const p = ease(f / (d * 0.45)); const ry = interpolate(p, [0, 1], [760, 220]); const strike = p > 0.98 && (f % 20) < 10;
  return (<g><path d="M200 200 q-20 -100 110 -110 q60 -90 200 -50 q120 -30 160 70 q120 10 100 100z" fill="#4f5d62" stroke={C.ink} strokeWidth={6} />
    <line x1={540} y1={800} x2={540} y2={ry + 40} stroke="#b5651d" strokeWidth={5} strokeDasharray={strike ? "0" : "10 8"} />
    <g transform={`translate(540 ${ry})`}><path d="M0 -50 l22 40 v50 h-44 v-50z" fill={C.paper} stroke={C.ink} strokeWidth={4} /><path d="M-14 40 l14 30 14 -30z" fill={C.orange} /></g>
    {strike ? <path d={`M540 230 l-30 120 30 0 -30 150 30 0 -20 300`} fill="none" stroke="#ffe14d" strokeWidth={16} /> : null}
    <rect x={440} y={800} width={200} height={30} fill={C.ink} /></g>); };
const Stamp: React.FC<P> = ({ v, f }) => {
  const { fps } = useVideoConfig(); const s = spring({ frame: f - 4, fps, config: { damping: 9, mass: 0.6 } });
  const txt = String(v.text); const col = txt === "ĐÚNG" ? C.green : txt === "SAI" ? C.red : C.orange; const ink = txt === "GẦN ĐÚNG" ? C.ink : "#fff";
  return (<g transform={`translate(540 400) rotate(-8) scale(${2.2 - 1.2 * s})`} opacity={cl(s * 1.5)}>
    <rect x={-400} y={-140} width={800} height={260} rx={36} fill={col} stroke={C.ink} strokeWidth={10} />
    <rect x={-375} y={-115} width={750} height={210} rx={26} fill="none" stroke={ink} strokeWidth={6} strokeDasharray="20 12" />
    <T x={0} y={txt.length > 5 ? 38 : 48} s={txt.length > 5 ? 130 : 170} c={ink}>{txt}</T></g>);
};

const MAP: Record<string, React.FC<P>> = { collide: Collide, title: Title, earthmoon: EarthMoon, bars: Bars, roche: Roche, debris: Debris, impact: Impact, moonform: MoonForm, rocks: Rocks, mantle: Mantle, bubbles: Bubbles, cmb: Cmb, grid: Grid, tower: Tower, clone: Clone, power: Power, well: Well, bubblegrow: BubbleGrow, timeline: Timeline, clock: Clock, gps: Gps, wormhole: Wormhole, party: Party, particles: Particles, eye: Eye, dna: Dna, bone: Bone, mountain: Mountain, storm: Storm, rocket: Rocket, stamp: Stamp };
export const Visual: React.FC<P> = (p) => { const Comp = MAP[p.v.k] ?? Title; return <Comp {...p} />; };
