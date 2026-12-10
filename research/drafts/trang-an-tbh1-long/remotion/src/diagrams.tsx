// Landscape diagrams drawn for the TBH1 Long: location maps, age bar, height compare, roof fall, hafted point, sea level, option cards.
import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { K, clamp, fade, fontFamily, label, usePop } from "./kit";

// Wikimedia location maps are equirectangular: lat/lon -> pixel is linear. Bounds from Module:Location_map/data/<name>.
const MAPS = {
  sea: { src: "img/sea-map.png", W: 1920, H: 1474, left: 88.5943828813445, right: 152.9377426065815, top: 31.291864723093358, bottom: -12.375471986864053 },
  vn: { src: "img/vnmap.png", W: 3840, H: 7518, left: 101.8, right: 110.3, top: 23.8, bottom: 8.2 },
};
export type Pin = { lat: number; lon: number; name: string; note?: string; at: number; color?: string; dx?: number; dy?: number; anchor?: "start" | "end"; size?: number };
export type Arc = { a: [number, number]; b: [number, number]; at: number; bend?: number };

/** Cropped real map with pins that pop in and arcs that draw themselves. */
export const GeoMap: React.FC<{ map: keyof typeof MAPS; lon: [number, number]; lat: [number, number]; box: [number, number, number]; pins: Pin[]; arcs?: Arc[]; credit: string; children?: (geo: (lat: number, lon: number) => { x: number; y: number }) => React.ReactNode }> = ({ map, lon, lat, box, pins, arcs = [], credit, children }) => {
  const f = useCurrentFrame();
  const M = MAPS[map];
  const px = (v: number) => ((v - M.left) / (M.right - M.left)) * M.W;
  const py = (v: number) => ((M.top - v) / (M.top - M.bottom)) * M.H;
  const cx = px(lon[0]), cy = py(lat[0]), cw = px(lon[1]) - cx, ch = py(lat[1]) - cy;
  const [bx, by, bh] = box;
  const S = bh / ch;
  const bw = cw * S;
  const geo = (la: number, lo: number) => ({ x: (px(lo) - cx) * S, y: (py(la) - cy) * S });
  return (
    <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 20, boxShadow: "0 0 0 4px rgba(236,230,216,.55), 0 20px 60px rgba(0,0,0,.6)" }}>
        <Img src={staticFile(M.src)} style={{ position: "absolute", maxWidth: "none", width: M.W * S, left: -cx * S, top: -cy * S, filter: "saturate(.75) brightness(.9)" }} />
      </div>
      <svg width={bw} height={bh} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {arcs.map((r, i) => {
          const A = geo(...r.a), B = geo(...r.b);
          const d = interpolate(f, [r.at, r.at + 24], [1, 0], clamp);
          return <path key={i} d={`M${A.x} ${A.y} Q ${(A.x + B.x) / 2 + (r.bend ?? -120)} ${(A.y + B.y) / 2 + 40} ${B.x} ${B.y}`} stroke={K.quartz} strokeWidth={5} fill="none" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: d }} />;
        })}
        {pins.map((p) => {
          const g = geo(p.lat, p.lon);
          const o = fade(f, p.at, 8);
          const dx = p.dx ?? 24, dy = p.dy ?? 12, sz = p.size ?? 38;
          return (
            <g key={p.name} opacity={o}>
              <circle cx={g.x} cy={g.y} r={13 + 5 * (1 - o)} fill={p.color ?? K.gold} stroke={K.night} strokeWidth={4} />
              <text x={g.x + dx} y={g.y + dy} textAnchor={p.anchor ?? "start"} fontSize={sz} fontWeight={800} fill="#fff" style={label}>{p.name}</text>
              {p.note && <text x={g.x + dx} y={g.y + dy + sz * 0.9} textAnchor={p.anchor ?? "start"} fontSize={sz * 0.7} fontWeight={600} fill="rgba(255,255,255,.88)" style={label}>{p.note}</text>}
            </g>
          );
        })}
        {children?.(geo)}
      </svg>
      <div style={{ position: "absolute", left: 4, top: bh + 8, fontFamily, fontSize: 20, color: "rgba(255,255,255,.6)", whiteSpace: "nowrap" }}>{credit}</div>
    </div>
  );
};

/** Age axis 0–45 with three bone clues that push the estimate up. */
export const AgeBar: React.FC<{ times: [number, number, number, number, number, number] }> = ({ times }) => {
  const f = useCurrentFrame();
  const X = (age: number) => 220 + (age / 45) * 1480;
  const clues = [
    { name: "Răng khôn mọc đủ", val: "> 21 tuổi", age: 21, t: times[0], tv: times[1] },
    { name: "Đầu xương đòn vừa liền", val: "> 30 tuổi", age: 30, t: times[2], tv: times[3] },
    { name: "Đường khớp sọ", val: "≈ 35 tuổi", age: 35.5, t: times[4], tv: times[5] },
  ];
  const fillTo = interpolate(f, [times[1], times[1] + 12, times[3], times[3] + 12, times[5], times[5] + 12], [0, 21, 21, 30, 30, 35.5], clamp);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <line x1={X(0)} x2={X(45)} y1={700} y2={700} stroke={K.steel} strokeWidth={14} strokeLinecap="round" />
      <line x1={X(0)} x2={X(fillTo)} y1={700} y2={700} stroke={K.red} strokeWidth={14} strokeLinecap="round" />
      {[0, 10, 20, 30, 40].map((a) => (
        <text key={a} x={X(a)} y={770} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={34} fill="rgba(255,255,255,.7)">{a}</text>
      ))}
      <text x={X(45) + 20} y={770} fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="rgba(255,255,255,.7)">tuổi</text>
      {clues.map((c, i) => {
        const o = fade(f, c.t, 8), v = fade(f, c.tv, 6);
        const cx = 330 + i * 630;
        return (
          <g key={c.name}>
            <g opacity={o} transform={`translate(0 ${(1 - o) * 30})`}>
              <rect x={cx - 270} y={250} width={540} height={230} rx={22} fill="rgba(236,230,216,.96)" />
              <text x={cx} y={330} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={40} fill="#5b5247">{c.name}</text>
              <text x={cx} y={430} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={76} fill={i === 2 ? K.red : K.night} opacity={v}>{c.val}</text>
            </g>
            <g opacity={v}>
              <line x1={cx} y1={480} x2={X(c.age)} y2={676} stroke={K.bone} strokeWidth={4} strokeDasharray="8 8" />
              <circle cx={X(c.age)} cy={700} r={i === 2 ? 26 : 18} fill={i === 2 ? K.red : K.bone} stroke={K.night} strokeWidth={5} />
            </g>
          </g>
        );
      })}
    </svg>
  );
};

const Person: React.FC<{ x: number; h: number; base: number; fill: string }> = ({ x, h, base, fill }) => {
  const u = h / 8;
  return (
    <g fill={fill}>
      <circle cx={x} cy={base - h + u * 0.55} r={u * 0.55} />
      <rect x={x - u * 0.95} y={base - h + u * 1.25} width={u * 1.9} height={u * 3.1} rx={u * 0.5} />
      <rect x={x - u * 0.85} y={base - u * 3.9} width={u * 0.75} height={u * 3.9} rx={u * 0.3} />
      <rect x={x + u * 0.1} y={base - u * 3.9} width={u * 0.75} height={u * 3.9} rx={u * 0.3} />
      <rect x={x - u * 1.55} y={base - h + u * 1.35} width={u * 0.5} height={u * 3} rx={u * 0.25} />
      <rect x={x + u * 1.05} y={base - h + u * 1.35} width={u * 0.5} height={u * 3} rx={u * 0.25} />
    </g>
  );
};

/** TBH1 (~1.70 m) next to today's average young Vietnamese man (168.1 cm), then a crossed-out milk carton. */
export const Height: React.FC<{ at: number; nowAt: number; milkAt: number }> = ({ at, nowAt, milkAt }) => {
  const f = useCurrentFrame();
  const base = 850, k = 380; // px per metre
  const g1 = interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const g2 = fade(f, nowAt, 10), m = fade(f, milkAt, 8);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <line x1={260} x2={1250} y1={base} y2={base} stroke={K.bone} strokeWidth={6} />
      {[0.5, 1, 1.5, 2].map((mm) => (
        <g key={mm} opacity={0.5}>
          <line x1={260} x2={1250} y1={base - mm * k} y2={base - mm * k} stroke="rgba(255,255,255,.25)" strokeWidth={2} strokeDasharray="6 10" />
          <text x={240} y={base - mm * k + 10} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={28} fill="rgba(255,255,255,.7)">{String(mm).replace(".", ",")} m</text>
        </g>
      ))}
      <g transform={`translate(0 ${base}) scale(1 ${g1}) translate(0 ${-base})`}><Person x={520} h={1.7 * k} base={base} fill={K.bone} /></g>
      <g opacity={g1}>
        <text x={520} y={base - 1.7 * k - 60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={K.gold} style={label}>≈ 1,70 m</text>
        <text x={520} y={base + 46} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="#fff">TBH1 · 12.000 năm trước</text>
      </g>
      <g opacity={g2}>
        <Person x={960} h={1.681 * k} base={base} fill={K.steel} />
        <text x={960} y={base - 1.681 * k - 60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#fff" style={label}>1,68 m</text>
        <text x={960} y={base + 46} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="#fff">Nam thanh niên Việt Nam 2020</text>
      </g>
      <g opacity={m} transform={`translate(1500 ${420 + (1 - m) * 30})`}>
        <path d="M-80 0 L0 -70 L80 0 Z" fill="#dfe8ee" />
        <rect x={-80} y={0} width={160} height={250} rx={8} fill="#f4f7f9" />
        <rect x={-80} y={70} width={160} height={90} fill={K.sea} />
        <text x={0} y={132} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#fff">SỮA</text>
        <line x1={-120} y1={-90} x2={120} y2={270} stroke={K.red} strokeWidth={18} strokeLinecap="round" />
        <line x1={120} y1={-90} x2={-120} y2={270} stroke={K.red} strokeWidth={18} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Cave roof with a missing block; the block drops on the burial. */
export const RockFall: React.FC<{ at: number; dropAt: number }> = ({ at, dropAt }) => {
  const f = useCurrentFrame();
  const o = fade(f, at, 10);
  const p = interpolate(f, [dropAt, dropAt + 9], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const shake = p >= 1 ? Math.sin((f - dropAt) * 2.4) * Math.max(0, 8 - (f - dropAt - 9)) : 0;
  const y = 250 + p * 420;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o }}>
      <g transform={`translate(${shake} 0)`}>
        <path d="M120 110 H1120 V250 H700 V330 H540 V250 H120 Z" fill="#5b5a55" stroke={K.bone} strokeWidth={5} />
        <text x={620} y={190} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={K.bone}>TRẦN HANG</text>
        <path d="M545 335 H695" stroke={K.red} strokeWidth={6} strokeDasharray="10 8" opacity={fade(f, dropAt + 14, 8)} />
        <text x={730} y={320} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={K.red} opacity={fade(f, dropAt + 14, 8)} style={label}>hốc khuyết</text>
        <rect x={120} y={780} width={1000} height={90} fill="#3c342b" stroke={K.bone} strokeWidth={5} />
        <text x={200} y={836} fontFamily={fontFamily} fontWeight={700} fontSize={32} fill="rgba(236,230,216,.8)">nền hang</text>
        <ellipse cx={620} cy={770} rx={56} ry={34 - 14 * p} fill={K.bone} />
        <rect x={544} y={y} width={152} height={80} rx={10} fill="#7b7a74" stroke={K.bone} strokeWidth={5} />
      </g>
    </svg>
  );
};

/** A shaft with the tiny point hafted at its tip flying left to right. */
export const Haft: React.FC<{ at: number; flyAt: number }> = ({ at, flyAt }) => {
  const f = useCurrentFrame();
  const o = fade(f, at, 10);
  const x = interpolate(f, [flyAt, flyAt + 16], [0, 520], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o }}>
      <g transform={`translate(${160 + x} 520) rotate(-8)`}>
        <rect x={0} y={-9} width={560} height={18} rx={9} fill="#a57b4d" />
        <path d="M545 -12 L600 -12 L600 12 L545 12" fill="#3a2a1c" />
        <polygon points="596,-20 596,20 690,0" fill={K.quartz} stroke={K.night} strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={-40 - i * 50} x2={-90 - i * 50} y1={-30 + i * 30} y2={-30 + i * 30} stroke="rgba(255,255,255,.5)" strokeWidth={5} strokeLinecap="round" opacity={x > 20 ? 1 : 0} />
        ))}
      </g>
      <text x={200} y={690} fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="rgba(255,255,255,.75)">Hình vẽ minh họa: mũi nhọn gắn vào đầu vũ khí phóng</text>
    </svg>
  );
};

/** Coast cross-section: the sea surface drops to about -55 m. */
export const SeaLevel: React.FC<{ at: number; dropAt: number }> = ({ at, dropAt }) => {
  const f = useCurrentFrame();
  const o = fade(f, at, 10);
  const p = interpolate(f, [dropAt, dropAt + 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const y0 = 430, y = y0 + p * 190;
  const wave = Math.sin(f / 7) * 4;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o }}>
      <defs><clipPath id="seaclip"><rect x={120} y={y + wave} width={1680} height={600} /></clipPath></defs>
      <path d="M120 860 V330 H520 C 700 340, 760 470, 980 560 C 1200 650, 1500 660, 1800 700 V860 Z" fill="#4b4335" stroke={K.bone} strokeWidth={5} />
      <path d="M120 860 V330 H520 C 700 340, 760 470, 980 560 C 1200 650, 1500 660, 1800 700 V330 H120" fill="none" />
      <g clipPath="url(#seaclip)"><path d="M520 330 C 700 340, 760 470, 980 560 C 1200 650, 1500 660, 1800 700 V200 H520 Z" fill={K.sea} opacity={0.75} /></g>
      <line x1={540} x2={1800} y1={y0} y2={y0} stroke="#fff" strokeWidth={3} strokeDasharray="12 10" opacity={0.7} />
      <text x={1790} y={y0 - 14} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={32} fill="#fff" style={label}>mực biển hôm nay</text>
      <g opacity={p}>
        <line x1={1560} x2={1560} y1={y0 + 6} y2={y - 6} stroke={K.gold} strokeWidth={6} />
        <polygon points={`1545,${y - 16} 1575,${y - 16} 1560,${y + 2}`} fill={K.gold} />
        <text x={1530} y={(y0 + y) / 2 + 22} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={74} fill={K.gold} style={label}>−50 đến −60 m</text>
      </g>
      <text x={150} y={310} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={K.bone} style={label}>Tràng An</text>
      <text x={840} y={820} fontFamily={fontFamily} fontWeight={700} fontSize={32} fill="rgba(236,230,216,.85)" opacity={p}>đáy vịnh Bắc Bộ lộ ra thành đất liền</text>
      <text x={130} y={900} fontFamily={fontFamily} fontWeight={600} fontSize={24} fill="rgba(255,255,255,.6)">Sơ đồ minh họa, không theo tỷ lệ</text>
    </svg>
  );
};

/** Numbered option cards that pop in one by one; `hot` highlights one. */
export const Options: React.FC<{ y: number; times: number[]; items: string[]; hot?: number; x?: number; w?: number }> = ({ y, times, items, hot, x = 150, w = 1620 }) => {
  const f = useCurrentFrame();
  const cw = (w - (items.length - 1) * 40) / items.length;
  return (
    <>
      {items.map((it, i) => {
        const o = fade(f, times[i], 8);
        const on = hot === i;
        return (
          <div key={it} style={{ position: "absolute", left: x + i * (cw + 40), top: y + (1 - o) * 30, width: cw, opacity: o, background: on ? K.red : "rgba(236,230,216,.96)", color: on ? "#fff" : K.night, borderRadius: 22, padding: "26px 20px", fontFamily, textAlign: "center", boxShadow: "0 20px 50px rgba(0,0,0,.55)", boxSizing: "border-box" }}>
            <div style={{ fontWeight: 800, fontSize: 84, lineHeight: 1, color: on ? "#fff" : K.red }}>{i + 1}</div>
            <div style={{ fontWeight: 800, fontSize: 44, marginTop: 10 }}>{it}</div>
          </div>
        );
      })}
    </>
  );
};

/** Museum-style paper label tied with a string. */
export const MuseumLabel: React.FC<{ at: number; x: number; y: number; small: string; big: string }> = ({ at, x, y, small, big }) => {
  const p = usePop(at, 11);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${-5 + (1 - p) * 20}deg) scale(${p})`, transformOrigin: "0 0", opacity: p, background: "#efe6cf", color: "#2b241b", fontFamily, padding: "26px 44px 30px 80px", borderRadius: 8, boxShadow: "0 20px 50px rgba(0,0,0,.6)" }}>
      <div style={{ position: "absolute", left: 28, top: "50%", width: 22, height: 22, marginTop: -11, borderRadius: 11, background: K.night }} />
      <div style={{ fontWeight: 500, fontSize: 30, letterSpacing: 2 }}>{small}</div>
      <div style={{ fontWeight: 800, fontSize: 88, lineHeight: 1.1 }}>{big}</div>
    </div>
  );
};
