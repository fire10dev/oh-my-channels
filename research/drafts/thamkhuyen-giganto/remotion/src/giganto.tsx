// Diagrams for the Thẩm Khuyên / Gigantopithecus Short: size compare, teeth count, family tree, forest shift, survivor compare.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { fontFamily, usePop } from "./kit";
import { K } from "./evidence";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const G = { leaf: "#5fae6e", leafDim: "#2f5a3a", fruit: "#ff8a3d", gold: "#ffd36b", ok: "#6fd08c" };
const label = { fontFamily, paintOrder: "stroke", stroke: "rgba(0,0,0,.85)", strokeWidth: 8, strokeLinejoin: "round" } as const;

/** Human (1.7 m) next to the giant ape (~3 m), ape grows up from the ground at `growAt`. 1 m = 250 px. */
export const SizeCompare: React.FC<{ at: number; growAt: number }> = ({ at, growAt }) => {
  const f = useCurrentFrame();
  const M = 250;
  const ground = 1110;
  const man = usePop(at);
  const g = interpolate(f, [growAt, growAt + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const hx = 300;
  const ax = 700;
  const H = 1.7 * M;
  const A = 3 * M;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {[1, 2, 3].map((m) => (
        <g key={m}>
          <line x1={90} x2={990} y1={ground - m * M} y2={ground - m * M} stroke="rgba(255,255,255,.25)" strokeWidth={3} strokeDasharray="12 12" />
          <text x={96} y={ground - m * M - 12} fontSize={30} fontWeight={700} fill="rgba(255,255,255,.7)" style={label}>{m} m</text>
        </g>
      ))}
      <line x1={80} x2={1000} y1={ground} y2={ground} stroke={K.bone} strokeWidth={6} />
      {/* human */}
      <g transform={`translate(${hx} ${ground}) scale(1 ${man})`} opacity={man}>
        <circle cx={0} cy={-H + 32} r={32} fill={K.bone} />
        <path d={`M -44 ${-H + 74} L 44 ${-H + 74} L 56 ${-H * 0.48} L 30 ${-H * 0.48} L 30 0 L 6 0 L 0 ${-H * 0.42} L -6 0 L -30 0 L -30 ${-H * 0.48} L -56 ${-H * 0.48} Z`} fill={K.bone} />
      </g>
      <text x={hx} y={ground + 56} textAnchor="middle" fontSize={40} fontWeight={800} fill="#fff" opacity={man} style={label}>Người · 1,7 m</text>
      {/* giant ape */}
      <g transform={`translate(${ax} ${ground}) scale(${0.6 + 0.4 * g} ${g})`} opacity={Math.min(1, g * 2)}>
        <ellipse cx={0} cy={-A + 70} rx={72} ry={74} fill="#6b3f26" />
        <path
          d={`M -150 ${-A + 150} Q 0 ${-A + 100} 150 ${-A + 150} L 190 ${-A * 0.42} L 140 ${-A * 0.42} L 120 ${-A * 0.6} L 110 ${-A * 0.3} L 110 0 L 40 0 L 20 ${-A * 0.28} L -20 ${-A * 0.28} L -40 0 L -110 0 L -110 ${-A * 0.3} L -120 ${-A * 0.6} L -140 ${-A * 0.42} L -190 ${-A * 0.42} Z`}
          fill="#7a4a2c"
        />
      </g>
      <text x={ax} y={ground + 56} textAnchor="middle" fontSize={40} fontWeight={800} fill={G.gold} opacity={g} style={label}>Vượn khổng lồ · ~3 m</text>
    </svg>
  );
};

/** ~2,000 teeth as dots fill a grid; then 4 jaws light up. */
export const TeethGrid: React.FC<{ at: number; jawAt: number }> = ({ at, jawAt }) => {
  const f = useCurrentFrame();
  const cols = 50;
  const rows = 40;
  const cell = 17;
  const left = (1080 - cols * cell) / 2;
  const top = 300;
  const n = Math.floor(interpolate(f, [at, at + 40], [0, cols * rows], { ...clamp, easing: Easing.out(Easing.quad) }));
  const jaw = usePop(jawAt);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const k = Math.floor(random(`t${i}`) * cols * rows);
        return k < n ? <circle key={i} cx={left + (i % cols) * cell + cell / 2} cy={top + Math.floor(i / cols) * cell + cell / 2} r={5.5} fill={K.bone} opacity={0.85} /> : null;
      })}
      <text x={540} y={top - 30} textAnchor="middle" fontSize={50} fontWeight={800} fill="#fff" opacity={n > 0 ? 1 : 0} style={label}>
        ~{Math.round(n / 100) * 100 >= 2000 ? "2.000" : (Math.round(n / 100) * 100).toLocaleString("de-DE")} chiếc răng
      </text>
      <g opacity={jaw}>
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            transform={`translate(${200 + i * 227} 1060) scale(${jaw})`}
            d="M -80 -50 Q -80 50 0 50 Q 80 50 80 -50 L 56 -50 Q 56 26 0 26 Q -56 26 -56 -50 Z"
            fill={G.gold}
            stroke="#000"
            strokeWidth={3}
          />
        ))}
        <text x={540} y={1150} textAnchor="middle" fontSize={44} fontWeight={800} fill={G.gold} style={label}>+ 4 cái hàm</text>
      </g>
    </svg>
  );
};

const Circle: React.FC<{ src: string; cx: number; cy: number; r: number; rect: [number, number, number, number]; o: number; grey?: number }> = ({ src, cx, cy, r, rect, o, grey = 0 }) => {
  const [x, y, w, h] = rect;
  const s = (2 * r) / Math.min(w, h);
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", opacity: o, transform: `scale(${0.6 + 0.4 * o})`, boxShadow: `0 0 0 6px ${K.bone}, 0 20px 50px rgba(0,0,0,.6)`, filter: `grayscale(${grey})` }}>
      <Img src={staticFile(src)} style={{ position: "absolute", transformOrigin: "0 0", transform: `translate(${-x * s}px, ${-y * s}px) scale(${s})` }} />
    </div>
  );
};
export const RECT = {
  orang: [1100, 420, 900, 900] as [number, number, number, number],
  giga: [420, 160, 700, 700] as [number, number, number, number],
};

/** Common ancestor at the bottom, splitting ~12–10 Ma into orangutan and Gigantopithecus. */
export const FamilyTree: React.FC<{ at: number; leafAt: number }> = ({ at, leafAt }) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [at, at + 24], [1, 0], clamp);
  const leaf = interpolate(f, [leafAt, leafAt + 10], [0, 1], clamp);
  const L = { x: 290, y: 470 };
  const R = { x: 790, y: 470 };
  const S = { x: 540, y: 860 };
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${S.x} 1080 L ${S.x} ${S.y} M ${S.x} ${S.y} Q ${L.x} ${S.y} ${L.x} ${L.y + 150} M ${S.x} ${S.y} Q ${R.x} ${S.y} ${R.x} ${R.y + 150}`} stroke={K.bone} strokeWidth={10} fill="none" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: draw }} strokeLinecap="round" />
        <circle cx={S.x} cy={S.y} r={18} fill={K.red} opacity={1 - draw} />
        <text x={S.x + 30} y={S.y + 60} fontSize={36} fontWeight={800} fill="#fff" opacity={1 - draw} style={label}>tổ tiên chung</text>
        <text x={S.x + 30} y={S.y + 104} fontSize={32} fontWeight={600} fill="rgba(255,255,255,.85)" opacity={1 - draw} style={label}>~12–10 triệu năm trước</text>
        <text x={L.x} y={L.y + 200} textAnchor="middle" fontSize={44} fontWeight={800} fill={G.ok} opacity={leaf} style={label}>Đười ươi</text>
        <text x={R.x} y={R.y + 200} textAnchor="middle" fontSize={44} fontWeight={800} fill={G.gold} opacity={leaf} style={label}>Vượn khổng lồ</text>
      </svg>
      <Circle src="img/orangutan.jpg" cx={L.x} cy={L.y} r={140} rect={RECT.orang} o={leaf} />
      <Circle src="img/giganto-restoration.jpg" cx={R.x} cy={R.y} r={140} rect={RECT.giga} o={leaf} />
    </AbsoluteFill>
  );
};

/** Dense fruiting forest thins out (thinAt) and loses fruit (fruitAt); a timeline marks ~300,000 years ago. */
export const ForestShift: React.FC<{ at: number; thinAt: number; fruitAt: number }> = ({ at, thinAt, fruitAt }) => {
  const f = useCurrentFrame();
  const bar = usePop(at);
  const trees = Array.from({ length: 14 }, (_, i) => ({ x: 110 + (i % 7) * 143 + (i >= 7 ? 70 : 0), y: i >= 7 ? 1040 : 820, keep: [1, 4, 9, 12].includes(i) }));
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g opacity={bar}>
        <line x1={110} x2={970} y1={330} y2={330} stroke={K.bone} strokeWidth={6} />
        <text x={110} y={300} fontSize={30} fontWeight={700} fill="rgba(255,255,255,.75)" style={label}>2 triệu năm trước</text>
        <text x={970} y={300} textAnchor="end" fontSize={30} fontWeight={700} fill="rgba(255,255,255,.75)" style={label}>nay</text>
        <rect x={110 + 860 * 0.85} y={312} width={860 * 0.04} height={36} fill={K.red} />
        <text x={110 + 860 * 0.87} y={400} textAnchor="middle" fontSize={34} fontWeight={800} fill={K.red} style={{ ...label, stroke: "rgba(255,255,255,.9)" }}>~295–215 nghìn năm</text>
      </g>
      {trees.map((t, i) => {
        const gone = t.keep ? 0 : interpolate(f, [thinAt + i * 2, thinAt + i * 2 + 12], [0, 1], clamp);
        const fruit = interpolate(f, [fruitAt + i, fruitAt + i + 10], [1, 0], clamp);
        const col = gone > 0 ? G.leafDim : G.leaf;
        return (
          <g key={i} opacity={(1 - gone) * interpolate(f, [at + i, at + i + 8], [0, 1], clamp)} transform={`translate(${t.x} ${t.y})`}>
            <rect x={-10} y={-20} width={20} height={110} fill="#6b4a2f" />
            <circle cx={0} cy={-70} r={70} fill={col} />
            <circle cx={-40} cy={-40} r={46} fill={col} />
            <circle cx={40} cy={-40} r={46} fill={col} />
            {[[-30, -90], [25, -60], [-5, -30], [45, -100]].map(([fx, fy], k) => (
              <circle key={k} cx={fx} cy={fy} r={11} fill={G.fruit} opacity={fruit} />
            ))}
          </g>
        );
      })}
      {trees.map((t, i) =>
        t.keep ? null : (
          <path key={`g${i}`} d={`M ${t.x - 50} ${t.y + 90} q 10 -40 20 0 q 10 -50 20 0 q 10 -40 20 0 q 10 -50 20 0`} stroke="#b9a36a" strokeWidth={5} fill="none" opacity={interpolate(f, [thinAt + 10, thinAt + 24], [0, 1], clamp)} />
        ),
      )}
    </svg>
  );
};

/** Orangutan (adapted) vs giant ape (extinct): giant ape goes grey at `endAt`. */
export const Survivors: React.FC<{ at: number; giantAt: number; endAt: number }> = ({ at, giantAt, endAt }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [at, at + 10], [0, 1], clamp);
  const b = interpolate(f, [giantAt, giantAt + 10], [0, 1], clamp);
  const grey = interpolate(f, [endAt, endAt + 20], [0, 1], clamp);
  const rowsA = ["nhỏ hơn", "leo cây giỏi", "✓ thích nghi"];
  const rowsB = ["quá to", "chỉ sống dưới đất", "✗ tuyệt chủng"];
  const col = (x: number, rows: string[], o: number, color: string) =>
    rows.map((r, i) => (
      <div key={r} style={{ position: "absolute", left: x - 230, width: 460, top: 760 + i * 74, textAlign: "center", fontFamily, fontWeight: 800, fontSize: i === 2 ? 50 : 42, color: i === 2 ? color : "#fff", opacity: interpolate(f, [(o === a ? at : giantAt) + 6 + i * 8, (o === a ? at : giantAt) + 14 + i * 8], [0, 1], clamp), textShadow: "0 3px 10px #000" }}>
        {r}
      </div>
    ));
  return (
    <AbsoluteFill>
      <Circle src="img/orangutan.jpg" cx={290} cy={520} r={190} rect={RECT.orang} o={a} />
      <Circle src="img/giganto-restoration.jpg" cx={790} cy={520} r={190} rect={RECT.giga} o={b} grey={grey} />
      {col(290, rowsA, a, G.ok)}
      {col(790, rowsB, b, K.red)}
    </AbsoluteFill>
  );
};
