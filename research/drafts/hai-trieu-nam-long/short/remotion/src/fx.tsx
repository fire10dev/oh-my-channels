// Shared visuals for the "nghịch lý Việt Nam" Shorts: backgrounds, labels, Vietnam map pin, time bar and mechanism diagrams.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Credit, KenBurns, fontFamily, usePop } from "./kit";
import { K } from "./evidence";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const G = { leaf: "#5fae6e", gold: "#ffd36b", ok: "#6fd08c", sea: "#2a9fc9", seaDeep: "#0f4c6b", rock: "#8d8a80", rockDark: "#55524b", lava: "#ff6a1f", lavaHot: "#ffd23f", mud: "#4a3b2c" };
export const label = { fontFamily, paintOrder: "stroke", stroke: "rgba(0,0,0,.85)", strokeWidth: 8, strokeLinejoin: "round" } as const;
const fade = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], clamp);
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{children}</svg>
);

export const Night: React.FC<{ tint?: string }> = ({ tint = "#232830" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${tint}, #0b0c0f 70%)` }} />
);

/** Small top-right tag: "Ảnh minh họa…". */
export const Illustr: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 50, right: 50, maxWidth: 760, fontFamily, fontWeight: 700, fontSize: 26, color: "#fff", background: "rgba(0,0,0,.55)", padding: "8px 18px", borderRadius: 12 }}>{text}</div>
);

type Mv = { scale?: number; x?: number; y?: number };
/** Full-frame photo with Ken Burns + optional "minh họa" tag + credit line. */
export const Photo: React.FC<{ src: string; d: number; credit?: string; illustr?: string; dim?: number; blur?: number; pos?: string; from?: Mv; to?: Mv }> = ({ src, d, credit, illustr, dim = 0.3, blur = 0, pos = "center", from = { scale: 1.06 }, to = { scale: 1.2 } }) => (
  <>
    <KenBurns src={`img/${src}`} dur={d} from={from} to={to} dim={dim} blur={blur} objectPosition={pos} />
    {illustr && <Illustr text={illustr} />}
    {credit && <Credit text={credit} />}
  </>
);

/** Big number with a caption line underneath. */
export const BigNum: React.FC<{ at: number; top: number; value: string; note?: string; color?: string; size?: number }> = ({ at, top, value, note, color = G.gold, size = 190 }) => {
  const p = usePop(at, 13);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", opacity: p, transform: `scale(${0.7 + 0.3 * p})`, fontFamily }}>
      <div style={{ fontWeight: 800, fontSize: size, lineHeight: 1, color, textShadow: "0 8px 30px rgba(0,0,0,.85)", WebkitTextStroke: "3px rgba(0,0,0,.5)" }}>{value}</div>
      {note && <div style={{ marginTop: 14, fontWeight: 800, fontSize: 50, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.9)" }}>{note}</div>}
    </div>
  );
};

/** Text card (dark glass) for a short statement. */
export const Card: React.FC<{ at: number; top: number; children: React.ReactNode; size?: number; color?: string }> = ({ at, top, children, size = 52, color = "#fff" }) => {
  const p = usePop(at, 14);
  return (
    <div style={{ position: "absolute", top, left: 80, right: 80, textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
      <span style={{ display: "inline-block", fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.2, color, background: "rgba(10,12,16,.72)", padding: "18px 34px", borderRadius: 22, boxShadow: "0 12px 40px rgba(0,0,0,.5)" }}>{children}</span>
    </div>
  );
};

// "Vietnam location map.svg" (Wikimedia Commons, Uwe Dedering, CC BY-SA 3.0), equirectangular 1200x2349, bounds from Module:Location_map/data/Vietnam.
const VN = { W: 1200, H: 2349, top: 24, bottom: 8, left: 101.8, right: 110.3 };
type Pin = { lat: number; lon: number; name: string; at?: number; color?: string; dx?: number; dy?: number; anchor?: "start" | "end"; note?: string };
/** Vietnam map in a rounded box centred on (lat, lon), showing `span` degrees of latitude. Pins pop in at their `at`. */
export const VNMap: React.FC<{ at?: number; lat?: number; lon?: number; span?: number; pins: Pin[]; box?: [number, number, number, number]; src?: string; children?: (geo: (lat: number, lon: number) => { x: number; y: number }) => React.ReactNode }> = ({ at = 0, lat = 16, lon = 106, span = 16, pins, box = [170, 210, 740, 900], src = "img/vnmap.png", children }) => {
  const f = useCurrentFrame();
  const [L, Tp, W, H] = box;
  const s = H / ((span / (VN.top - VN.bottom)) * VN.H);
  const cx = ((lon - VN.left) / (VN.right - VN.left)) * VN.W;
  const cy = ((VN.top - lat) / (VN.top - VN.bottom)) * VN.H;
  const geo = (la: number, lo: number) => ({ x: L + W / 2 + (((lo - VN.left) / (VN.right - VN.left)) * VN.W - cx) * s, y: Tp + H / 2 + (((VN.top - la) / (VN.top - VN.bottom)) * VN.H - cy) * s });
  const o = fade(f, at, 8);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", left: L, top: Tp, width: W, height: H, overflow: "hidden", borderRadius: 24, boxShadow: "0 0 0 5px rgba(236,230,216,.6), 0 20px 60px rgba(0,0,0,.6)", background: "#9fc4d8" }}>
        <Img src={staticFile(src)} style={{ position: "absolute", width: VN.W * s, height: VN.H * s, left: W / 2 - cx * s, top: H / 2 - cy * s, filter: "saturate(.8) brightness(.92)" }} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {children?.(geo)}
        {pins.map((p) => {
          const g = geo(p.lat, p.lon);
          const k = fade(f, p.at ?? at + 6, 8);
          const dx = p.dx ?? 30, dy = p.dy ?? 14;
          return (
            <g key={p.name} opacity={k}>
              <circle cx={g.x} cy={g.y} r={34 - 14 * k} fill="none" stroke={p.color ?? K.red} strokeWidth={5} opacity={0.7} />
              <circle cx={g.x} cy={g.y} r={16} fill={p.color ?? K.red} stroke="#fff" strokeWidth={4} />
              <text x={g.x + dx} y={g.y + dy} textAnchor={p.anchor ?? "start"} fontSize={44} fontWeight={800} fill="#fff" style={label}>{p.name}</text>
              {p.note && <text x={g.x + dx} y={g.y + dy + 42} textAnchor={p.anchor ?? "start"} fontSize={32} fontWeight={700} fill="rgba(255,255,255,.9)" style={label}>{p.note}</text>}
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: L, top: Tp + H + 10, fontFamily, fontSize: 22, color: "rgba(255,255,255,.6)" }}>Bản đồ: Uwe Dedering · CC BY-SA 3.0</div>
    </AbsoluteFill>
  );
};

/** Horizontal time bar with labelled marks. p = 0..1 along the bar. */
export const TimeBar: React.FC<{ at: number; top: number; left: string; right: string; marks: { p: number; text: string; at: number; color?: string; w?: number }[] }> = ({ at, top, left, right, marks }) => {
  const f = useCurrentFrame();
  const o = fade(f, at);
  const X = (p: number) => 110 + 860 * p;
  return (
    <svg width={1080} height={260} style={{ position: "absolute", top, left: 0, opacity: o }}>
      <line x1={110} x2={970} y1={90} y2={90} stroke={K.bone} strokeWidth={6} strokeLinecap="round" />
      <text x={110} y={56} fontSize={30} fontWeight={700} fill="rgba(255,255,255,.8)" style={label}>{left}</text>
      <text x={970} y={56} textAnchor="end" fontSize={30} fontWeight={700} fill="rgba(255,255,255,.8)" style={label}>{right}</text>
      {marks.map((m, i) => {
        const k = fade(f, m.at, 8);
        const x = X(m.p);
        const anchor = m.p < 0.2 ? "start" : m.p > 0.8 ? "end" : "middle";
        return (
          <g key={i} opacity={k}>
            {m.w ? <rect x={x} y={72} width={860 * m.w} height={36} fill={m.color ?? K.red} rx={6} /> : <circle cx={x} cy={90} r={18} fill={m.color ?? K.red} stroke="#fff" strokeWidth={4} />}
            <text x={x + (m.w ? 430 * m.w : 0)} y={160 + (i % 2) * 48} textAnchor={anchor} fontSize={36} fontWeight={800} fill={m.color ?? "#fff"} style={m.color ? { ...label, stroke: "rgba(0,0,0,.9)" } : label}>{m.text}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** Final call-to-action: question + "Bình luận cho mình biết". */
export const Outro: React.FC<{ at: number; top?: number; size?: number; children: React.ReactNode }> = ({ at, top = 400, size = 92, children }) => {
  const p = usePop(at, 14);
  const q = usePop(at + 30, 14);
  return (
    <>
      <div style={{ position: "absolute", top, left: 70, right: 70, textAlign: "center", fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.12, color: G.gold, opacity: p, transform: `translateY(${(1 - p) * 40}px)`, textShadow: "0 6px 24px rgba(0,0,0,.85)" }}>{children}</div>
      <div style={{ position: "absolute", top: top + 360, left: 80, right: 80, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 54, color: K.bone, opacity: q, textShadow: "0 4px 18px rgba(0,0,0,.85)" }}>Bình luận cho mình biết</div>
    </>
  );
};

// ───────────────────────── mechanism diagrams (drawing zone y 200–1120) ─────────────────────────

/** Limestone cliff with sea level rising to `level` (0..1) and carving a horizontal notch; then the sea retreats at `outAt`. */
export const SeaNotch: React.FC<{ at: number; riseLen?: number; carveAt: number; outAt?: number; labelNotch?: string }> = ({ at, riseLen = 40, carveAt, outAt, labelNotch = "ngấn biển" }) => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [at, at + riseLen], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const out = outAt === undefined ? 0 : interpolate(f, [outAt, outAt + 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const carve = interpolate(f, [carveAt, carveAt + 45], [0, 1], clamp);
  const base = 1080, high = 720;
  const y = base - (base - high) * rise * (1 - out);
  const wob = Math.sin(f / 9) * 6;
  const d = 70 * carve;
  return (
    <Svg>
      <path d={`M 560 240 L 1080 180 L 1080 1120 L 520 1120 L 520 ${high + 46} Q ${520 + d * 1.6} ${high + 26} ${520 + d * 1.6} ${high} Q ${520 + d * 1.6} ${high - 26} 520 ${high - 46} Z`} fill={G.rock} stroke={G.rockDark} strokeWidth={6} />
      {[300, 420, 560, 900, 1000].map((yy, i) => (
        <path key={i} d={`M ${620 + ((i * 53) % 90)} ${yy} l 120 -14 l 90 20`} stroke={G.rockDark} strokeWidth={5} fill="none" opacity={0.6} />
      ))}
      <path d={`M 0 ${y + wob} Q 130 ${y - 14 - wob} 260 ${y + wob} T 520 ${y + wob} L ${520 + (Math.abs(y - high) < 46 ? d * 1.6 : 0)} ${y + wob} L 520 1120 L 0 1120 Z`} fill={G.sea} opacity={0.82} />
      <rect x={0} y={1120} width={1080} height={20} fill={G.seaDeep} />
      <g opacity={carve}>
        <path d={`M ${540 + d * 1.6} ${high} L 800 ${high - 110}`} stroke="#fff" strokeWidth={5} />
        <text x={810} y={high - 120} fontSize={48} fontWeight={800} fill={G.gold} style={label}>{labelNotch}</text>
      </g>
      <text x={40} y={y - 30 + wob} fontSize={38} fontWeight={800} fill="#fff" opacity={rise * (1 - out)} style={label}>mực biển</text>
    </Svg>
  );
};

/** Cross-section of a lava flow: stage 0 open river → crustAt: crust hardens → drainAt: lava drains, leaving a tube. */
export const LavaTubeX: React.FC<{ at: number; crustAt: number; drainAt?: number; labels?: boolean }> = ({ at, crustAt, drainAt, labels = true }) => {
  const f = useCurrentFrame();
  const o = fade(f, at);
  const crust = interpolate(f, [crustAt, crustAt + 30], [0, 1], clamp);
  const drain = drainAt === undefined ? 0 : interpolate(f, [drainAt, drainAt + 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cx = 540, cy = 720, rx = 330, ry = 210;
  const lvl = cy - ry + 2 * ry * drain;
  const flow = (f * 5) % 80;
  return (
    <Svg>
      <g opacity={o}>
        <rect x={60} y={420} width={960} height={640} rx={24} fill="#3a2f2a" />
        <clipPath id="tube"><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#140e0c" />
        <g clipPath="url(#tube)">
          <rect x={cx - rx} y={lvl} width={2 * rx} height={2 * ry} fill={G.lava} />
          {Array.from({ length: 10 }, (_, i) => (
            <ellipse key={i} cx={cx - rx + ((i * 80 + flow) % (2 * rx))} cy={lvl + 30 + ((i * 37) % 120)} rx={34} ry={9} fill={G.lavaHot} opacity={0.75} />
          ))}
          {[0.35, 0.6, 0.85].map((k) => (
            <path key={k} d={`M ${cx - rx} ${cy - ry + 2 * ry * k} h ${2 * rx}`} stroke="#6b3a22" strokeWidth={6} opacity={drain > k ? 0.9 : 0} strokeDasharray="60 20" />
          ))}
        </g>
        <path d={`M ${cx - rx - 20} ${cy - 40} A ${rx + 20} ${ry + 40} 0 0 1 ${cx + rx + 20} ${cy - 40} L ${cx + rx} ${cy - 40} A ${rx} ${ry} 0 0 0 ${cx - rx} ${cy - 40} Z`} fill="#1d1a19" stroke="#000" strokeWidth={4} opacity={crust} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#000" strokeWidth={6} />
        {labels && (
          <>
            <text x={cx} y={470} textAnchor="middle" fontSize={42} fontWeight={800} fill={K.bone} opacity={crust} style={label}>vỏ ngoài nguội, đông cứng</text>
            <text x={cx} y={Math.min(lvl + 150, 900)} textAnchor="middle" fontSize={46} fontWeight={800} fill="#fff" opacity={1 - drain} style={label}>dung nham ~1.000°C</text>
            <text x={cx} y={cy + 10} textAnchor="middle" fontSize={56} fontWeight={800} fill={G.gold} opacity={interpolate(drain, [0.7, 1], [0, 1], clamp)} style={label}>ống rỗng</text>
          </>
        )}
      </g>
    </Svg>
  );
};

/** Top view: a slab cools (colour shift) and cracks into a hexagon grid, cell by cell from the centre. */
export const HexCrack: React.FC<{ at: number; crackAt: number; len?: number; top?: number }> = ({ at, crackAt, len = 50, top = 300 }) => {
  const f = useCurrentFrame();
  const o = fade(f, at);
  const cool = interpolate(f, [at, crackAt + len], [0, 1], clamp);
  const R = 62, w = Math.sqrt(3) * R;
  const cells: { x: number; y: number; d: number }[] = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 9; c++) {
    const x = 110 + c * w + (r % 2 ? w / 2 : 0), y = top + 60 + r * R * 1.5;
    cells.push({ x, y, d: Math.hypot(x - 540, y - (top + 380)) });
  }
  const hex = (x: number, y: number) => Array.from({ length: 6 }, (_, i) => `${x + R * Math.sin((i * Math.PI) / 3)},${y - R * Math.cos((i * Math.PI) / 3)}`).join(" ");
  const col = `rgb(${Math.round(255 - 190 * cool)},${Math.round(106 - 50 * cool)},${Math.round(31 + 30 * cool)})`;
  return (
    <Svg>
      <clipPath id="slab"><rect x={90} y={top} width={900} height={760} rx={28} /></clipPath>
      <g opacity={o} clipPath="url(#slab)">
        <rect x={90} y={top} width={900} height={760} fill={col} />
        {cells.map((c, i) => {
          const k = interpolate(f, [crackAt + (c.d / 600) * len, crackAt + (c.d / 600) * len + 10], [0, 1], clamp);
          return <polygon key={i} points={hex(c.x, c.y)} fill="none" stroke="#0b0c0f" strokeWidth={7 * k} opacity={k} />;
        })}
      </g>
      <rect x={90} y={top} width={900} height={760} rx={28} fill="none" stroke={K.bone} strokeWidth={5} opacity={o} />
    </Svg>
  );
};

/** Side view: submarine vent builds an ash island above sea level (riseAt), then waves erase it (sinkAt). */
export const IslandCycle: React.FC<{ at: number; riseAt: number; sinkAt?: number; plume?: boolean }> = ({ at, riseAt, sinkAt, plume = true }) => {
  const f = useCurrentFrame();
  const o = fade(f, at);
  const up = interpolate(f, [riseAt, riseAt + 50], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const down = sinkAt === undefined ? 0 : interpolate(f, [sinkAt, sinkAt + 60], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const sea = 760;
  const h = 300 * (0.25 + 0.75 * up) - 170 * down; // cone height above the seabed base at y=1000 → top at 1000-h... sea at 760 => island when h>240
  const topY = 1010 - h - 120 * up + 60 * down;
  const wob = Math.sin(f / 8) * 5;
  const active = plume && up > 0.02 && down < 0.05;
  return (
    <Svg>
      <g opacity={o}>
        <rect x={0} y={200} width={1080} height={sea - 200} fill="#16222c" />
        {active && Array.from({ length: 14 }, (_, i) => {
          const t = ((f * 3 + i * 31) % 260) / 260;
          return <circle key={i} cx={540 + (random(`p${i}`) - 0.5) * 160 * (0.3 + t)} cy={Math.min(topY, sea) - t * 420} r={30 + 60 * t} fill="#d9d4cc" opacity={0.55 * (1 - t)} />;
        })}
        <path d={`M 140 1120 L 380 1010 Q 540 ${2 * topY - 1010} 700 1010 L 940 1120 Z`} fill="#3d3733" stroke="#000" strokeWidth={5} />
        {active && <path d={`M 525 1120 L 532 ${topY + 30} L 548 ${topY + 30} L 555 1120 Z`} fill={G.lava} />}
        <path d={`M 0 ${sea + wob} Q 135 ${sea - 16 - wob} 270 ${sea + wob} T 540 ${sea + wob} T 810 ${sea + wob} T 1080 ${sea + wob} L 1080 1120 L 0 1120 Z`} fill={G.sea} opacity={0.6} />
        <line x1={0} x2={1080} y1={1120} y2={1120} stroke={G.seaDeep} strokeWidth={10} />
        <text x={40} y={sea - 24} fontSize={34} fontWeight={800} fill="#fff" style={label}>mặt biển</text>
      </g>
    </Svg>
  );
};

/** Impact: bolide streak → flash → glass droplets fly out on arcs and land as black dots. */
export const ImpactSplash: React.FC<{ at: number; hitAt: number }> = ({ at, hitAt }) => {
  const f = useCurrentFrame();
  const o = fade(f, at);
  const fall = interpolate(f, [at, hitAt], [0, 1], clamp);
  const t = Math.max(0, f - hitAt);
  const flash = interpolate(t, [0, 4, 18], [0, 1, 0], clamp);
  const gx = 540, gy = 1010;
  return (
    <Svg>
      <g opacity={o}>
        <path d={`M 0 ${gy} Q 540 ${gy - 60} 1080 ${gy} L 1080 1120 L 0 1120 Z`} fill="#3f5a3c" />
        {fall < 1 && (
          <g>
            <line x1={gx + 520 * (1 - fall) + 130} y1={gy - 760 * (1 - fall) - 190} x2={gx + 520 * (1 - fall)} y2={gy - 760 * (1 - fall)} stroke={G.lavaHot} strokeWidth={22} strokeLinecap="round" opacity={0.8} />
            <circle cx={gx + 520 * (1 - fall)} cy={gy - 760 * (1 - fall)} r={30} fill="#fff" />
          </g>
        )}
        <circle cx={gx} cy={gy} r={60 + 700 * flash} fill="#fff6c9" opacity={flash} />
        {t > 0 && <ellipse cx={gx} cy={gy - 14} rx={Math.min(120, t * 6)} ry={Math.min(28, t * 1.4)} fill="#1a1512" />}
        {t > 0 && Array.from({ length: 26 }, (_, i) => {
          const dir = i % 2 ? 1 : -1;
          const reach = 120 + random(`r${i}`) * 420;
          const dur = 40 + random(`d${i}`) * 40;
          const k = Math.min(1, t / dur);
          const x = gx + dir * reach * k;
          const y = gy - 20 - Math.sin(k * Math.PI) * (300 + random(`h${i}`) * 420);
          const hot = k < 0.6;
          return <circle key={i} cx={x} cy={k >= 1 ? gy - 30 + random(`y${i}`) * 30 : y} r={9 + random(`s${i}`) * 7} fill={hot ? G.lava : "#0b0b0b"} stroke={hot ? G.lavaHot : "#555"} strokeWidth={3} />;
        })}
      </g>
    </Svg>
  );
};

/** Row of n icons (circles with an emoji-free glyph); `gone` entries get crossed out at their frame. */
export const Tally: React.FC<{ at: number; top: number; items: { label: string; goneAt?: number; color?: string }[]; size?: number }> = ({ at, top, items, size = 150 }) => {
  const f = useCurrentFrame();
  const gap = Math.min(250, 900 / items.length);
  const x0 = 540 - ((items.length - 1) * gap) / 2;
  return (
    <Svg>
      {items.map((it, i) => {
        const p = fade(f, at + i * 6, 8);
        const x = fade(f, it.goneAt ?? 1e9, 8);
        const cx = x0 + i * gap, cy = top + size / 2;
        return (
          <g key={i} opacity={p}>
            <ellipse cx={cx} cy={cy} rx={size / 2} ry={size / 2.6} fill={x > 0.5 ? "#5b5f66" : it.color ?? "#7a9a4e"} stroke="#0b0c0f" strokeWidth={6} />
            <ellipse cx={cx + size / 2 + 14} cy={cy - 8} rx={22} ry={15} fill={x > 0.5 ? "#5b5f66" : it.color ?? "#7a9a4e"} stroke="#0b0c0f" strokeWidth={5} />
            {[-1, 1].map((sx) => [-1, 1].map((sy) => <ellipse key={`${sx}${sy}`} cx={cx + sx * size * 0.36} cy={cy + sy * size * 0.36} rx={20} ry={12} fill={x > 0.5 ? "#4a4e55" : "#5d7a3a"} />))}
            <path d={`M ${cx - size / 2} ${cy - size / 2.4} L ${cx + size / 2} ${cy + size / 2.4} M ${cx + size / 2} ${cy - size / 2.4} L ${cx - size / 2} ${cy + size / 2.4}`} stroke={K.red} strokeWidth={14} strokeLinecap="round" opacity={x} />
            <text x={cx} y={top + size + 46} textAnchor="middle" fontSize={32} fontWeight={800} fill="#fff" style={label}>{it.label}</text>
          </g>
        );
      })}
    </Svg>
  );
};

/** River cross-section with wooden stakes; tide level animates between high (stakes hidden) and low (stakes exposed, ships stuck). */
export const StakeTide: React.FC<{ at: number; highAt: number; lowAt?: number; ships?: boolean }> = ({ at, highAt, lowAt, ships = true }) => {
  const f = useCurrentFrame();
  const o = fade(f, at);
  const hi = interpolate(f, [highAt, highAt + 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const lo = lowAt === undefined ? 0 : interpolate(f, [lowAt, lowAt + 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const mid = 860, high = 640, low = 940;
  const y = mid + (high - mid) * hi * (1 - lo) + (low - mid) * lo;
  const wob = Math.sin(f / 8) * 5;
  const sail = lowAt === undefined ? fade(f, highAt + 20, 40) : 1;
  return (
    <Svg>
      <g opacity={o}>
        <rect x={0} y={1040} width={1080} height={90} fill={G.mud} />
        {Array.from({ length: 11 }, (_, i) => {
          const x = 130 + i * 82;
          return <path key={i} d={`M ${x - 13} 1090 L ${x - 13} 760 L ${x} 700 L ${x + 13} 760 L ${x + 13} 1090 Z`} fill="#6b4a2f" stroke="#2a1a0e" strokeWidth={4} />;
        })}
        {ships && [0, 1, 2].map((i) => {
          const x = 1200 - sail * (520 + i * 40) + i * 250;
          const stuck = lo;
          const yy = Math.min(y, 700 + i * 6) - 6;
          return (
            <g key={i} transform={`translate(${x} ${yy}) rotate(${stuck * (i % 2 ? 9 : -7)})`}>
              <path d="M -110 0 L 110 0 L 80 54 L -80 54 Z" fill="#5a2f1c" stroke="#1d0f08" strokeWidth={4} />
              <path d="M 0 0 L 0 -150 L 84 -40 Z" fill="#c9b78a" stroke="#1d0f08" strokeWidth={4} />
            </g>
          );
        })}
        <path d={`M 0 ${y + wob} Q 135 ${y - 14 - wob} 270 ${y + wob} T 540 ${y + wob} T 810 ${y + wob} T 1080 ${y + wob} L 1080 1045 L 0 1045 Z`} fill={G.sea} opacity={0.72} />
        <text x={40} y={y - 26} fontSize={36} fontWeight={800} fill="#fff" style={label}>{lo > 0.5 ? "nước rút" : hi > 0.5 ? "nước lên" : "mặt sông"}</text>
      </g>
    </Svg>
  );
};

/** Stake buried in mud: O₂ bubbles and microbes stay above the mud line; below is marked "không có ô-xy". */
export const MudSeal: React.FC<{ at: number; sealAt: number }> = ({ at, sealAt }) => {
  const f = useCurrentFrame();
  const o = fade(f, at);
  const s = fade(f, sealAt, 12);
  return (
    <Svg>
      <g opacity={o}>
        <rect x={90} y={260} width={900} height={380} rx={24} fill="#22566e" />
        <rect x={90} y={600} width={900} height={500} rx={24} fill={G.mud} />
        <path d="M 500 1040 L 500 330 L 540 250 L 580 330 L 580 1040 Z" fill="#7a5433" stroke="#2a1a0e" strokeWidth={5} />
        {Array.from({ length: 12 }, (_, i) => {
          const x = 150 + random(`ox${i}`) * 780;
          const y = 290 + ((random(`oy${i}`) * 300 + f * (0.6 + random(`ov${i}`))) % 290);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={24} fill="none" stroke="#bfe6f5" strokeWidth={4} />
              <text x={x} y={y + 9} textAnchor="middle" fontSize={24} fontWeight={800} fill="#bfe6f5" fontFamily={fontFamily}>O₂</text>
            </g>
          );
        })}
        <text x={140} y={330} fontSize={40} fontWeight={800} fill="#fff" style={label}>nước: có ô-xy</text>
        <g opacity={s}>
          <rect x={150} y={790} width={780} height={110} rx={18} fill="rgba(10,12,16,.75)" />
          <text x={540} y={862} textAnchor="middle" fontSize={54} fontWeight={800} fill={G.gold} style={label}>bùn: gần như không có ô-xy</text>
        </g>
      </g>
    </Svg>
  );
};

/** Schematic big cave cross-section with a collapsed roof (doline): light shaft + trees growing on the rubble. */
export const DolineX: React.FC<{ at: number; collapseAt: number; growAt: number }> = ({ at, collapseAt, growAt }) => {
  const f = useCurrentFrame();
  const o = fade(f, at);
  const c = interpolate(f, [collapseAt, collapseAt + 24], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const g = interpolate(f, [growAt, growAt + 50], [0, 1], clamp);
  return (
    <Svg>
      <g opacity={o}>
        <rect x={60} y={260} width={960} height={840} rx={24} fill={G.rock} />
        <path d="M 60 760 Q 300 560 540 600 Q 800 560 1020 760 L 1020 1040 L 60 1040 Z" fill="#101317" />
        <path d={`M 440 260 L 640 260 L 610 ${600} L 470 ${600} Z`} fill={c > 0.5 ? "#bfe0f2" : G.rock} opacity={c > 0.5 ? 1 : 1} />
        <path d="M 470 600 L 610 600 L 760 1040 L 320 1040 Z" fill="#fff7c2" opacity={0.28 * c} />
        <path d="M 360 1040 Q 540 880 720 1040 Z" fill="#6f6a60" opacity={c} />
        {Array.from({ length: 9 }, (_, i) => {
          const x = 400 + i * 35, base = 1000 - Math.sin(((i + 0.5) / 9) * Math.PI) * 70;
          const h = (60 + random(`t${i}`) * 80) * g;
          return (
            <g key={i} opacity={g}>
              <rect x={x - 4} y={base - h} width={8} height={h} fill="#4d3a26" />
              <circle cx={x} cy={base - h} r={26 * g + 6} fill={i % 2 ? G.leaf : "#3f8a50"} />
            </g>
          );
        })}
        <text x={540} y={230} textAnchor="middle" fontSize={40} fontWeight={800} fill="#fff" opacity={c} style={label}>trần hang sập → giếng trời</text>
      </g>
    </Svg>
  );
};
