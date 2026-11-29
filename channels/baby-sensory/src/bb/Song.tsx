// Mẫu dựng chung cho 10 bài Beebubeebo: nền đen, sàn phản chiếu, sprite Blender (4 nét mặt),
// chuyển động khớp BPM. Mỗi bài = 1 cấu hình trong videos.ts. Không cắt cảnh: nhân vật vào/ra.
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export type Motion = "bounce" | "sway" | "sleep" | "wake" | "bob" | "orbit" | "high" | "fall" | "wave" | "spin" | "peek" | "grey";
export type Actor = {
  who: string; // tên sprite: giot-pink, thanhlong, dau, chuoi, cam, vietquat, duahau…
  x: number; // tâm ngang (px)
  size: number; // cạnh khung sprite (px)
  in: number; // giây vào
  out?: number; // giây ra
  motion: Motion[]; // [chuyển động mặc định, …]; chuyển theo `switchAt`
  switchAt?: number[]; // giây đổi sang motion kế tiếp
  phase?: number; // lệch pha nhịp 0..1
  flip?: boolean;
};
export type Accent = "zzz" | "bell" | "stars" | "leaf" | "cake" | "waves" | "glow" | "bush" | "rings" | "moon";
export type SongCfg = { id: string; audio: string; bpm: number; seconds: number; accents: Accent[]; actors: Actor[]; floor?: number };

const FLOOR = 900;
const EXPR = ["open", "oh", "happy", "open", "wink", "oh"] as const;

const Sprite: React.FC<{ a: Actor; t: number; f: number; fps: number; bpm: number; idx: number; endFade: number }> = ({ a, t, f, fps, bpm, idx, endFade }) => {
  const beat = (t * bpm) / 60 + (a.phase ?? 0);
  const ph = ((beat % 1) + 1) % 1;
  const k = (a.switchAt ?? []).filter((s) => t >= s).length;
  const m = a.motion[Math.min(k, a.motion.length - 1)];
  const enter = spring({ frame: f - a.in * fps, fps, config: { damping: 11, stiffness: 120 } });
  const exit = a.out ? interpolate(t, [a.out - 0.8, a.out], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const vis = Math.min(enter, exit);
  if (vis <= 0.001) return null;
  let y = 0, rot = 0, sx = 1, sy = 1, dx = 0, depth = 1, filter = "";
  const hop = Math.sin(Math.PI * ph);
  const squash = Math.exp(-ph * 12) * 0.12;
  const bar = beat / 4;
  switch (m) {
    case "bounce": y = -hop * 40; sx = 1 + squash; sy = 1 - squash + hop * 0.04; rot = 6 * Math.sin(Math.PI * bar); break;
    case "high": { const amp = 30 + Math.min(1, t / 140) * 110; y = -hop * amp; sx = 1 + squash * 1.4; sy = 1 - squash * 1.4 + hop * 0.06; break; }
    case "sway": rot = 9 * Math.sin(Math.PI * beat / 2); y = -Math.abs(Math.sin(Math.PI * beat / 2)) * 12; break;
    case "bob": y = 14 * Math.sin(Math.PI * beat / 2 + idx); rot = 7 * Math.sin(Math.PI * beat / 4 + idx); break;
    case "sleep": { const br = Math.sin((2 * Math.PI * t) / 3.2); sx = 1 + 0.03 * br; sy = 1 - 0.025 * br; rot = -14; y = 10; break; }
    case "wake": { const w = Math.min(1, (t - (a.switchAt?.[k - 1] ?? 0)) / 0.6); rot = -14 * (1 - w); y = -hop * 34 * w; sx = 1 + squash; sy = 1 - squash; break; }
    case "orbit": { const ang = (2 * Math.PI * beat) / 16 + (a.phase ?? 0) * 2 * Math.PI; dx = 330 * Math.cos(ang); depth = 0.8 + 0.2 * Math.sin(ang); y = -hop * 20 - 40 * Math.sin(ang); break; }
    case "fall": { const cyc = (beat % 16) / 16; const down = cyc > 0.8 ? Math.sin(((cyc - 0.8) / 0.2) * Math.PI) : 0; rot = 75 * down * (idx % 2 ? 1 : -1); y = down * 60 - (1 - down) * hop * 24; const ang = (2 * Math.PI * beat) / 16 + idx * 2.1; dx = 70 * Math.cos(ang); break; }
    case "wave": rot = 14 * Math.sin(Math.PI * beat); y = -hop * 16; break;
    case "spin": sx = Math.cos(Math.PI * beat / 4) * 0.25 + 0.75; y = -hop * 28; break;
    case "peek": { const cyc = (beat % 16) / 16; const up = cyc > 0.6 ? Math.min(1, (cyc - 0.6) / 0.08) : 0; dx = -up * 330; y = -up * hop * 30; break; }
    case "grey": filter = "grayscale(1) brightness(0.55)"; rot = 4 * Math.sin(Math.PI * beat / 2); break;
  }
  // nét mặt: đổi mỗi ~4 s; chớp mắt 5 frame mỗi ~3,3 s; hát thì "oh" theo phách lẻ
  let expr: string = EXPR[Math.floor(t / 4 + idx * 1.7) % EXPR.length];
  if (m === "sleep") expr = "happy";
  else if (((f + idx * 37) % 100) < 5) expr = "happy";
  const size = a.size * depth;
  const src = staticFile(`sprites/${a.who}-${expr}.png`);
  const left = a.x + dx - size / 2;
  const top = FLOOR - size * 0.92;
  const tf = `translateY(${y}px) rotate(${rot}deg) scale(${sx * vis * (a.flip ? -1 : 1)},${sy * vis})`;
  const shadowW = size * 0.55 * (1 + y / 400);
  return (
    <>
      <div style={{ position: "absolute", left: a.x + dx - shadowW / 2, top: FLOOR - 12, width: shadowW, height: 24, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,255,255,0.10), rgba(255,255,255,0))", opacity: vis * endFade }} />
      {/* bóng phản chiếu dưới sàn */}
      <div style={{ position: "absolute", left, top: FLOOR, width: size, height: size * 0.5, overflow: "hidden", opacity: 0.22 * vis * endFade, WebkitMaskImage: "linear-gradient(rgba(0,0,0,1), rgba(0,0,0,0))", zIndex: Math.round(depth * 10) }}>
        <Img src={src} style={{ width: size, height: size, transform: `translateY(${-size * 0.08 - y}px) scaleY(-1) rotate(${-rot}deg) scaleX(${a.flip ? -1 : 1})`, filter }} />
      </div>
      <Img src={src} style={{ position: "absolute", left, top, width: size, height: size, transform: tf, transformOrigin: "50% 92%", filter, opacity: endFade, zIndex: Math.round(depth * 10) }} />
    </>
  );
};

const Accents: React.FC<{ cfg: SongCfg; t: number; f: number }> = ({ cfg, t, f }) => {
  const beat = (t * cfg.bpm) / 60;
  const out: React.ReactNode[] = [];
  const S = cfg.seconds;
  for (const ac of cfg.accents) {
    if (ac === "stars" || ac === "moon")
      for (let i = 0; i < 40; i++) {
        const x = (i * 467) % 1920, y = (i * 211) % 520 + 30;
        const tw = 0.35 + 0.35 * Math.sin(t * 1.3 + i * 2.7); // nhấp nháy chậm < 1 lần/giây
        out.push(<div key={`s${i}`} style={{ position: "absolute", left: x, top: y, width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: "50%", background: i % 4 ? "#FFF6C8" : "#BFE3FF", opacity: tw, boxShadow: "0 0 12px #FFF6C8" }} />);
      }
    if (ac === "moon") {
      const o = interpolate(t, [S * 0.75, S * 0.85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      out.push(<div key="moon" style={{ position: "absolute", left: 1560, top: 90, width: 170, height: 170, borderRadius: "50%", boxShadow: "-34px 18px 0 0 #FFE89A", opacity: o, filter: "drop-shadow(0 0 30px rgba(255,232,154,0.5))" }} />);
    }
    if (ac === "zzz") {
      const o = interpolate(t, [8, 10, S * 0.42, S * 0.45], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      for (let i = 0; i < 3; i++) {
        const p = ((t / 3 + i / 3) % 1);
        out.push(<div key={`z${i}`} style={{ position: "absolute", left: 1080 + p * 160, top: 420 - p * 260, fontSize: 60 + p * 50, fontFamily: "Arial Rounded MT Bold, Arial", fontWeight: 900, color: "#BFD8FF", opacity: o * (1 - p) }}>z</div>);
      }
    }
    if (ac === "bell") {
      const sw = 22 * Math.sin(Math.PI * beat);
      out.push(<svg key="bell" viewBox="-60 -70 120 140" style={{ position: "absolute", left: 300, top: 150, width: 170, height: 200, transform: `rotate(${sw}deg)`, transformOrigin: "50% 0%" }}>
        <defs><radialGradient id="bg" cx="35%" cy="35%"><stop offset="0" stopColor="#FFF4B0" /><stop offset="0.5" stopColor="#FFC93C" /><stop offset="1" stopColor="#C98A00" /></radialGradient></defs>
        <circle cx={0} cy={-58} r={8} fill="#C98A00" />
        <path d="M-40,30 C-40,-20 -28,-50 0,-52 C28,-50 40,-20 40,30 L50,40 L-50,40 Z" fill="url(#bg)" />
        <circle cx={0} cy={48} r={11} fill="#E8A300" />
      </svg>);
    }
    if (ac === "glow") {
      const p = 0.55 + 0.25 * Math.sin((2 * Math.PI * beat) / 4);
      out.push(<div key="glow" style={{ position: "absolute", left: 960 - 420, top: 300, width: 840, height: 640, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,120,190,0.45), rgba(255,120,190,0))", opacity: p }} />);
    }
    if (ac === "leaf") {
      const cyc = (beat % 16) / 16; const open = cyc > 0.6 ? Math.min(1, (cyc - 0.6) / 0.08) : 0;
      out.push(<svg key="leaf" viewBox="-200 -300 400 600" style={{ position: "absolute", left: 1210, top: 330, width: 420, height: 630, zIndex: 30, transform: `rotate(${-open * 42}deg)`, transformOrigin: "50% 100%" }}>
        <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor="#2E9B4A" /><stop offset="1" stopColor="#6BD66B" /></linearGradient></defs>
        <path d="M0,290 C-190,120 -170,-170 0,-290 C170,-170 190,120 0,290 Z" fill="url(#lg)" />
        <path d="M0,290 L0,-260" stroke="#1F7A35" strokeWidth={10} fill="none" />
        {[-180, -90, 0, 90, 180].map((yy) => <path key={yy} d={`M0,${yy} q-70,-40 -120,-30 M0,${yy} q70,-40 120,-30`} stroke="#1F7A35" strokeWidth={6} fill="none" />)}
      </svg>);
    }
    if (ac === "cake") {
      const g = interpolate(t, [10, S * 0.8], [0.35, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const tier = Math.ceil(g * 3);
      out.push(<svg key="cake" viewBox="-200 -300 400 300" style={{ position: "absolute", left: 960 - 260, top: FLOOR - 390, width: 520, height: 390, zIndex: 5 }}>
        {[0, 1, 2].slice(0, tier).map((i) => <g key={i}><rect x={-160 + i * 40} y={-80 - i * 80} width={320 - i * 80} height={80} rx={22} fill={["#FFD9A8", "#FFB7CE", "#FFF1F5"][i]} /><path d={`M${-160 + i * 40},${-80 - i * 80 + 14} q20,26 40,0 q20,26 40,0 q20,26 40,0 q20,26 40,0 q20,26 40,0 q20,26 40,0 q20,26 40,0 q20,26 40,0`} fill="none" stroke="#FF5C8A" strokeWidth={10} strokeLinecap="round" /></g>)}
        {tier === 3 && <g><rect x={-6} y={-290} width={12} height={50} rx={5} fill="#7FC8FF" /><ellipse cx={0} cy={-300} rx={10} ry={16} fill="#FFC93C" opacity={0.6 + 0.3 * Math.sin(t * 2)} /></g>}
      </svg>);
    }
    if (ac === "waves")
      for (let r = 0; r < 3; r++) {
        const pts = Array.from({ length: 25 }, (_, i) => `${i * 80},${30 * Math.sin(i * 0.8 + (beat * Math.PI) / 2 + r)}`).join(" L");
        out.push(<svg key={`w${r}`} viewBox="0 -60 1920 160" style={{ position: "absolute", left: 0, top: FLOOR - 40 + r * 55, width: 1920, height: 160, zIndex: 40 + r, opacity: 0.5 - r * 0.1 }}><path d={`M0,100 L${pts} L1920,100 Z`} fill={["#2F7FE0", "#2468C4", "#1B4F99"][r]} /></svg>);
      }
    if (ac === "bush")
      out.push(<svg key="bush" viewBox="-200 -160 400 170" style={{ position: "absolute", left: 960 - 330, top: FLOOR - 285, width: 660, height: 290, zIndex: 9 }}>
        {[[-110, -50, 80], [0, -90, 100], [110, -50, 80], [-50, -20, 80], [60, -20, 80]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={["#2E9B4A", "#3FB35A", "#2E9B4A", "#36A852", "#36A852"][i]} />)}
        {[[-90, -70], [-20, -120], [50, -80], [120, -40], [-130, -20]].map(([x, y], i) => <circle key={`b${i}`} cx={x} cy={y} r={13} fill="#5B3A9E" />)}
      </svg>);
    if (ac === "rings") {
      for (let i = 0; i < 6; i++) {
        const a = (2 * Math.PI * i) / 6 + beat / 8;
        out.push(<div key={`r${i}`} style={{ position: "absolute", left: 960 + 640 * Math.cos(a) - 30, top: 380 + 200 * Math.sin(a) - 30, width: 60, height: 60, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #FFD1E4, #FF4F9A)", opacity: 0.8 }} />);
      }
    }
  }
  return <>{out}</>;
};

export const Song: React.FC<{ cfg: SongCfg }> = ({ cfg }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const endFade = interpolate(t, [cfg.seconds - 3, cfg.seconds - 0.2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const startFade = interpolate(t, [0, 0.8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile(cfg.audio)} />
      <AbsoluteFill style={{ opacity: Math.min(endFade, startFade) }}>
        {/* sàn: vệt sáng mờ */}
        <div style={{ position: "absolute", left: 0, top: FLOOR, width: 1920, height: 180, background: "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(120,120,160,0.18), rgba(0,0,0,0))" }} />
        <Accents cfg={cfg} t={t} f={f} />
        {cfg.actors.map((a, i) => <Sprite key={i} a={a} t={t} f={f} fps={fps} bpm={cfg.bpm} idx={i} endFade={1} />)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
