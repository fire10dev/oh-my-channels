// Case-file overlays for the TBH1 Short: stamp, crops of paper figures, dossier, dot grid, neck diagram, map, scale.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { fontFamily, usePop } from "./kit";

export const K = { red: "#e0372e", bone: "#ece6d8", quartz: "#f4f1ea", night: "#0e1013", steel: "#4a525c" };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Red rubber stamp that thuds in. */
export const Stamp: React.FC<{ at: number; top: number; size?: number; children: React.ReactNode }> = ({ at, top, size = 92, children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", opacity: p }}>
      <span
        style={{
          display: "inline-block",
          transform: `rotate(-4deg) scale(${1.8 - 0.8 * p})`,
          border: `10px solid ${K.red}`,
          color: K.red,
          fontFamily,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.05,
          padding: "14px 40px",
          borderRadius: 16,
          background: "rgba(10,10,12,.55)",
          textAlign: "center",
        }}
      >
        {children}
      </span>
    </div>
  );
};

/** Shows the sub-rectangle `rect` [x,y,w,h] (source pixels) of an image inside a box, with a slow push-in. */
export const Crop: React.FC<{
  src: string;
  rect: [number, number, number, number];
  box: [number, number, number, number];
  start?: number;
  dur: number;
  zoom?: number;
  frame?: boolean;
}> = ({ src, rect, box, start = 0, dur, zoom = 1.08, frame = true }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [start, start + dur], [1, zoom], clamp);
  const [x, y, w, h] = rect;
  const [L, T, W, H] = box;
  const s = Math.max(W / w, H / h) * z;
  return (
    <div
      style={{
        position: "absolute",
        left: L,
        top: T,
        width: W,
        height: H,
        overflow: "hidden",
        borderRadius: 20,
        boxShadow: frame ? `0 0 0 6px ${K.bone}, 0 20px 60px rgba(0,0,0,.6)` : undefined,
        background: "#000",
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          transformOrigin: "0 0",
          transform: `translate(${W / 2 - (x + w / 2) * s}px, ${H / 2 - (y + h / 2) * s}px) scale(${s})`,
        }}
      />
    </div>
  );
};

/** Typed dossier lines. */
export const Dossier: React.FC<{ at: number; top: number; rows: [string, string][]; gap?: number }> = ({ at, top, rows, gap = 14 }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 90,
        right: 90,
        background: "rgba(236,230,216,.96)",
        borderRadius: 20,
        padding: "26px 36px",
        fontFamily,
        color: K.night,
        boxShadow: "0 20px 60px rgba(0,0,0,.6)",
      }}
    >
      {rows.map(([k, v], i) => {
        const t0 = at + i * gap;
        const n = Math.floor(interpolate(f, [t0, t0 + 12], [0, v.length], clamp));
        return (
          <div key={k} style={{ display: "flex", gap: 20, fontSize: 46, lineHeight: 1.45, opacity: f >= t0 ? 1 : 0 }}>
            <span style={{ width: 250, fontWeight: 500, color: "#5b5247" }}>{k}</span>
            <span style={{ fontWeight: 800 }}>{v.slice(0, n)}</span>
          </div>
        );
      })}
    </div>
  );
};

/** 615 dots: grey, 25 light up as quartz, one turns red. */
export const DotGrid: React.FC<{ at: number; quartzAt: number; oneAt: number }> = ({ at, quartzAt, oneAt }) => {
  const f = useCurrentFrame();
  const cols = 25;
  const cell = 30;
  const x0 = (1080 - cols * cell) / 2 + cell / 2;
  const quartz = new Set(Array.from({ length: 25 }, (_, i) => Math.floor(random(`q${i}`) * 615)));
  const one = 412;
  quartz.add(one);
  const q = interpolate(f, [quartzAt, quartzAt + 10], [0, 1], clamp);
  const o = interpolate(f, [oneAt, oneAt + 8], [0, 1], clamp);
  const pulse = 1 + 0.35 * Math.max(0, Math.sin((f - oneAt) / 4)) * o;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 615 }, (_, i) => {
        const cx = x0 + (i % cols) * cell;
        const cy = 380 + Math.floor(i / cols) * cell;
        const show = interpolate(f, [at + (i % 60) * 0.3, at + (i % 60) * 0.3 + 6], [0, 1], clamp);
        const isQ = quartz.has(i);
        const isOne = i === one;
        const fill = isOne && o > 0 ? K.red : isQ && q > 0 ? K.quartz : K.steel;
        const r = isOne ? 8 * pulse * (o > 0 ? 1.7 : 1) : isQ ? 8 + 3 * q : 8;
        return <circle key={i} cx={cx} cy={cy} r={r} fill={fill} opacity={show * (isQ || isOne ? 1 : 1 - 0.5 * q)} />;
      })}
    </svg>
  );
};

/** Neck vertebrae with an extra cervical rib that lights up, and a point flying in from behind the shoulder. */
export const NeckRib: React.FC<{ at: number; ribAt: number; hitAt: number }> = ({ at, ribAt, hitAt }) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [at, at + 30], [1, 0], clamp);
  const rib = interpolate(f, [ribAt, ribAt + 12], [0, 1], clamp);
  const fly = interpolate(f, [hitAt, hitAt + 10], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const glow = 0.6 + 0.4 * Math.sin(f / 3);
  const px = 960 - 300 * fly;
  const py = 700 + 330 * fly;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g stroke={K.bone} strokeWidth={10} fill="none" strokeLinecap="round">
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={480} y={520 + i * 90} width={120} height={70} rx={18} pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
        ))}
        <path d="M600 1160 C 760 1190, 840 1260, 880 1380" pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
        <path d="M480 1160 C 320 1190, 240 1260, 200 1380" pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
      </g>
      <path d="M600 1080 C 700 1090, 760 1130, 790 1190" stroke={K.red} strokeWidth={16} fill="none" strokeLinecap="round" opacity={rib * glow + rib * 0.2} />
      <text x={830} y={1290} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={K.red} opacity={rib}>
        xương sườn cổ
      </text>
      <text x={430} y={500} fontFamily={fontFamily} fontWeight={700} fontSize={40} fill={K.bone} opacity={1 - draw} textAnchor="end">
        đốt sống cổ
      </text>
      {fly > 0 && (
        <g transform={`translate(${px} ${py}) rotate(132)`}>
          <polygon points="0,-34 14,22 -14,22" fill={K.quartz} stroke={K.night} strokeWidth={3} />
        </g>
      )}
      {fly >= 1 && <circle cx={660} cy={1030} r={60 + 20 * glow} fill="none" stroke={K.red} strokeWidth={6} />}
    </svg>
  );
};

/** Days → months timeline after the hit. */
export const Timeline: React.FC<{ at: number; top: number }> = ({ at, top }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 60], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const steps = ["trúng", "nhiễm trùng", "khớp giả", "vài tháng"];
  return (
    <svg width={1080} height={300} style={{ position: "absolute", top, left: 0 }}>
      <line x1={110} x2={110 + 860 * p} y1={120} y2={120} stroke={K.red} strokeWidth={10} strokeLinecap="round" />
      {steps.map((s, i) => {
        const x = 110 + (860 * i) / 3;
        const on = p >= i / 3 - 0.001;
        return (
          <g key={s} opacity={on ? 1 : 0.25}>
            <circle cx={x} cy={120} r={22} fill={on ? K.red : K.steel} />
            <text x={x} y={200} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill="#fff" style={{ paintOrder: "stroke" }} stroke="#000" strokeWidth={8}>
              {s}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Schematic (not to scale): islands with micropoints pointing at Tràng An. */
// Real map: "Southeast Asia location map.svg" (Wikimedia Commons, public domain), equirectangular, 1920x1474.
// Bounds from Module:Location_map/data/Southeast_Asia. Crop lon 96..130, lat 24..-10 into box (165,300) 750x849.
const MAP = { W: 1920, H: 1474, left: 88.5943828813445, right: 152.9377426065815, top: 31.291864723093358, bottom: -12.375471986864053 };
const CROP = { x: 221, y: 246, w: 1014, h: 1147 };
const BOX = { x: 165, y: 300, w: 750 };
const S = BOX.w / CROP.w;
const geo = (lat: number, lon: number) => ({
  x: BOX.x + (((lon - MAP.left) / (MAP.right - MAP.left)) * MAP.W - CROP.x) * S,
  y: BOX.y + (((MAP.top - lat) / (MAP.top - MAP.bottom)) * MAP.H - CROP.y) * S,
});
const HOME = geo(20.25, 105.9);
const SITES = [
  { name: "Borneo", note: "~10.500 năm", ...geo(1.0, 117.8), dx: -28, dy: 0, anchor: "end" },
  { name: "Sulawesi", note: "~4.800 năm", ...geo(-5.0, 119.7), dx: 30, dy: -26, anchor: "start" },
  { name: "Alor", note: "~12.000 năm", ...geo(-8.3, 124.6), dx: 28, dy: 22, anchor: "start" },
] as const;
const label = { fontFamily, paintOrder: "stroke", stroke: "rgba(0,0,0,.85)", strokeWidth: 8, strokeLinejoin: "round" } as const;

/** Real SEA map: Tràng An pin, then the micropoint sites pop in (times[0]), arrows + distance (times[1]). */
export const IslandMap: React.FC<{ at: number; times: number[] }> = ({ at, times }) => {
  const f = useCurrentFrame();
  const pin = usePop(at);
  const zoom = interpolate(f, [at, at + 90], [1.04, 1], clamp);
  return (
    <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 40%" }}>
      <div style={{ position: "absolute", left: BOX.x, top: BOX.y, width: BOX.w, height: CROP.h * S, overflow: "hidden", borderRadius: 24, boxShadow: "0 0 0 4px rgba(236,230,216,.5)" }}>
        <Img src={staticFile("img/sea-map.png")} style={{ position: "absolute", width: MAP.W * S, left: -CROP.x * S, top: -CROP.y * S, filter: "saturate(.75) brightness(.9)" }} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <text x={HOME.x + 34} y={HOME.y + 56} fontSize={30} fontWeight={800} fill={K.bone} opacity={0.85} style={label}>VIỆT NAM</text>
        <text x={BOX.x + 170} y={BOX.y + 745} fontSize={40} fontWeight={800} fill="#ffd36b" letterSpacing={4} opacity={interpolate(f, [times[0], times[0] + 10], [0, 1], clamp)} style={label}>INDONESIA</text>
        {SITES.map((p, i) => {
          const t0 = times[0] + i * 7;
          const o = interpolate(f, [t0, t0 + 8], [0, 1], clamp);
          const d = interpolate(f, [times[1] + i * 5, times[1] + i * 5 + 22], [1, 0], clamp);
          return (
            <g key={p.name}>
              <path d={`M${p.x} ${p.y} Q ${(p.x + HOME.x) / 2 - 140} ${(p.y + HOME.y) / 2 + 60} ${HOME.x} ${HOME.y + 18}`} stroke={K.quartz} strokeWidth={5} fill="none" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: d }} />
              <g opacity={o}>
                <circle cx={p.x} cy={p.y} r={14} fill="#ffd36b" stroke={K.night} strokeWidth={4} />
                <text x={p.x + p.dx} y={p.y + p.dy} textAnchor={p.anchor} fontSize={42} fontWeight={800} fill="#fff" style={label}>{p.name}</text>
                <text x={p.x + p.dx} y={p.y + p.dy + 38} textAnchor={p.anchor} fontSize={30} fontWeight={600} fill="rgba(255,255,255,.85)" style={label}>{p.note}</text>
              </g>
            </g>
          );
        })}
        <circle cx={HOME.x} cy={HOME.y} r={20 * pin} fill={K.red} stroke="#fff" strokeWidth={4} />
        <text x={HOME.x + 32} y={HOME.y + 14} fontSize={46} fontWeight={800} fill="#fff" opacity={pin} style={label}>Tràng An</text>
        <text x={BOX.x + 320} y={BOX.y + 310} fontSize={48} fontWeight={800} fill={K.red} opacity={interpolate(f, [times[1] + 10, times[1] + 20], [0, 1], clamp)} style={{ ...label, stroke: "rgba(255,255,255,.9)" }}>
          hơn 2.000 km
        </text>
      </svg>
      <div style={{ position: "absolute", left: BOX.x, top: BOX.y + CROP.h * S + 8, fontFamily, fontSize: 22, color: "rgba(255,255,255,.55)" }}>Bản đồ: Wikimedia Commons · Public domain</div>
    </AbsoluteFill>
  );
};

/** The point passes along a chain of hands (circles) toward Tràng An. */
export const HandChain: React.FC<{ at: number; len: number }> = ({ at, len }) => {
  const f = useCurrentFrame();
  const pts = [
    [900, 1060],
    [760, 930],
    [580, 830],
    [440, 700],
    [330, 540],
  ];
  const p = interpolate(f, [at, at + len], [0, pts.length - 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const i = Math.min(pts.length - 2, Math.floor(p));
  const t = p - i;
  const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t;
  const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t - Math.sin(t * Math.PI) * 60;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <polyline points={pts.map((q) => q.join(",")).join(" ")} stroke="rgba(255,255,255,.35)" strokeWidth={4} strokeDasharray="10 12" fill="none" />
      {pts.map(([cx, cy], k) => (
        <g key={k}>
          <circle cx={cx} cy={cy} r={k === pts.length - 1 ? 34 : 44} fill={k === pts.length - 1 ? K.red : "rgba(236,230,216,.92)"} />
          {k < pts.length - 1 && (
            <text x={cx} y={cy + 14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={K.night}>
              {k + 1}
            </text>
          )}
        </g>
      ))}
      <text x={380} y={520} fontFamily={fontFamily} fontWeight={800} fontSize={48} fill="#fff">
        Tràng An
      </text>
      <g transform={`translate(${x} ${y}) rotate(${-30})`}>
        <polygon points="0,-30 13,20 -13,20" fill={K.quartz} stroke={K.red} strokeWidth={4} />
      </g>
    </svg>
  );
};

/** Balance tipping toward "xung đột". */
export const Scale: React.FC<{ at: number; tipAt: number }> = ({ at, tipAt }) => {
  const f = useCurrentFrame();
  const wobble = interpolate(f, [at, tipAt], [0, 1], clamp);
  const tip = interpolate(f, [tipAt, tipAt + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const a = Math.sin(f / 5) * 6 * wobble * (1 - tip) - 12 * tip;
  const rad = (a * Math.PI) / 180;
  const cx = 540;
  const cy = 560;
  const L = 330;
  const lx = cx - L * Math.cos(rad);
  const ly = cy + L * Math.sin(rad);
  const rx = cx + L * Math.cos(rad);
  const ry = cy - L * Math.sin(rad);
  const pan = (x: number, y: number, label: string, hot: boolean) => (
    <g>
      <line x1={x} y1={y} x2={x - 90} y2={y + 170} stroke={K.bone} strokeWidth={5} />
      <line x1={x} y1={y} x2={x + 90} y2={y + 170} stroke={K.bone} strokeWidth={5} />
      <path d={`M${x - 120} ${y + 170} Q ${x} ${y + 250} ${x + 120} ${y + 170} Z`} fill={hot ? K.red : K.steel} />
      <text x={x} y={y + 320} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill={hot ? K.red : "#cfcac0"}>
        {label}
      </text>
    </g>
  );
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={cx} y1={cy} x2={cx} y2={1040} stroke={K.bone} strokeWidth={14} />
      <rect x={cx - 150} y={1030} width={300} height={24} rx={12} fill={K.bone} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={K.bone} strokeWidth={14} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={20} fill={K.bone} />
      {pan(lx, ly, "xung đột", tip > 0.5)}
      {pan(rx, ry, "tai nạn", false)}
    </svg>
  );
};

/** Magnifier lens that sweeps across an image region and enlarges it. */
export const Magnifier: React.FC<{ src: string; at: number; len: number; imgW: number; imgH: number }> = ({ src, at, len, imgW, imgH }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const cx = 300 + 480 * p;
  const cy = 760 + Math.sin(p * Math.PI * 2) * 120;
  const R = 190;
  const base = Math.max(1080 / imgW, 1920 / imgH);
  const z = 2.2;
  const ix = (cx - (1080 - imgW * base) / 2) / base;
  const iy = (cy - (1920 - imgH * base) / 2) / base;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: cx - R, top: cy - R, width: R * 2, height: R * 2, borderRadius: "50%", overflow: "hidden", boxShadow: `0 0 0 14px ${K.bone}, 0 20px 50px rgba(0,0,0,.7)` }}>
        <Img src={staticFile(src)} style={{ position: "absolute", transformOrigin: "0 0", transform: `translate(${R - ix * base * z}px, ${R - iy * base * z}px) scale(${base * z})` }} />
      </div>
      <div style={{ position: "absolute", left: cx + R * 0.62, top: cy + R * 0.62, width: 60, height: 230, background: K.bone, borderRadius: 30, transform: "rotate(-45deg)", transformOrigin: "30px 0" }} />
    </AbsoluteFill>
  );
};
