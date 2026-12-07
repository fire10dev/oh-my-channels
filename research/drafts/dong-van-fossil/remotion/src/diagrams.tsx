// Drawn explainer overlays: crinoid anatomy, geological clock, water rise, strata, folding, rain.
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, Easing } from "remotion";
import { C, fontFamily, usePop } from "./kit";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Sea lily drawn stroke by stroke, with part labels. */
export const CrinoidDiagram: React.FC<{ at: number; labelsAt: number }> = ({ at, labelsAt }) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [at, at + 40], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const card = usePop(at - 6, 16);
  const arms = Array.from({ length: 9 }, (_, i) => -70 + i * 17.5);
  const labels = [
    { t: "Tay lọc thức ăn", x: 560, y: 250, lx: 470, ly: 300 },
    { t: "Đài", x: 640, y: 520, lx: 460, ly: 530 },
    { t: "Cuống", x: 640, y: 760, lx: 470, ly: 760 },
    { t: "Đế bám", x: 640, y: 960, lx: 470, ly: 975 },
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 180,
        width: 900,
        height: 1000,
        borderRadius: 40,
        background: "rgba(253,248,238,.94)",
        transform: `scale(${0.85 + 0.15 * card})`,
        opacity: card,
        boxShadow: "0 20px 60px rgba(0,0,0,.45)",
      }}
    >
      <svg viewBox="0 0 900 1000" width={900} height={1000}>
        <g stroke={C.ink} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1}>
          {/* stalk */}
          <path d="M450 960 C 440 820, 470 700, 450 560" pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
          {/* holdfast */}
          <path d="M450 960 C 400 965, 360 985, 330 995 M450 960 C 500 965, 540 985, 570 995" pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
          {/* stalk segments */}
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={432} x2={468} y1={600 + i * 30} y2={600 + i * 30} strokeWidth={4} opacity={1 - draw} />
          ))}
          {/* cup */}
          <path d="M395 470 Q 450 600 505 470 Z" fill={C.sand} pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
          {/* feathery arms */}
          {arms.map((a, i) => {
            const rad = (a * Math.PI) / 180;
            const x2 = 450 + Math.sin(rad) * 330;
            const y2 = 470 - Math.cos(rad) * 330;
            const cx = 450 + Math.sin(rad) * 160 + (i % 2 ? 20 : -20);
            const cy = 470 - Math.cos(rad) * 220;
            return (
              <path
                key={i}
                d={`M450 470 Q ${cx} ${cy} ${x2} ${y2}`}
                strokeWidth={6}
                stroke={C.coral}
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={interpolate(f, [at + 15 + i * 2, at + 45 + i * 2], [1, 0], clamp)}
              />
            );
          })}
        </g>
        {labels.map((l, i) => {
          const o = interpolate(f, [labelsAt + i * 8, labelsAt + i * 8 + 8], [0, 1], clamp);
          return (
            <g key={l.t} opacity={o}>
              <line x1={l.lx} y1={l.ly} x2={l.x - 10} y2={l.y} stroke={C.ink} strokeWidth={3} strokeDasharray="8 6" />
              <text x={l.x} y={l.y + 14} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={C.ink}>
                {l.t}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** Counter that runs back through deep time. */
export const GeoClock: React.FC<{ at: number; len: number; to: number }> = ({ at, len, to }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [at, at + len], [0, to], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const pop = usePop(at - 4);
  return (
    <div
      style={{
        position: "absolute",
        top: 230,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily,
        color: "#fff",
        opacity: pop,
        textShadow: "0 6px 30px rgba(0,0,0,.8)",
      }}
    >
      <div style={{ fontSize: 200, fontWeight: 800, color: C.sand, lineHeight: 1 }}>{v}</div>
      <div style={{ fontSize: 56, fontWeight: 700 }}>triệu năm trước</div>
    </div>
  );
};

/** Sea level rising over the frame with a wavy surface. */
export const WaterRise: React.FC<{ at: number; len: number }> = ({ at, len }) => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [at, at + len], [1920, -80], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const pts = Array.from({ length: 25 }, (_, i) => {
    const x = (i / 24) * 1080;
    const y = lvl + Math.sin(i * 0.9 + f * 0.25) * 18;
    return `${x},${y}`;
  }).join(" ");
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="w" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fd3ee" stopOpacity={0.75} />
            <stop offset="1" stopColor="#063a52" stopOpacity={0.95} />
          </linearGradient>
        </defs>
        <polygon points={`0,1920 ${pts} 1080,1920`} fill="url(#w)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Sediment layers settling one by one, with falling shells. */
export const StrataStack: React.FC<{ at: number; per: number; layers?: number }> = ({ at, per, layers = 14 }) => {
  const f = useCurrentFrame();
  const colors = ["#d9cfb8", "#c9bc9d", "#b9ab8b", "#e3d8c2", "#a89a7c"];
  const base = 1080;
  const h = 46;
  const shown = Math.min(layers, Math.max(0, Math.floor((f - at) / per) + 1));
  const stone = interpolate(f, [at + layers * per, at + layers * per + 25], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <rect x={60} y={base - layers * h - 40} width={960} height={layers * h + 40} rx={24} fill="rgba(4,40,60,.55)" />
        {Array.from({ length: layers }, (_, i) => {
          const t0 = at + i * per;
          const y = interpolate(f, [t0, t0 + per * 0.9], [base - layers * h - 300, base - (i + 1) * h], {
            ...clamp,
            easing: Easing.out(Easing.bounce),
          });
          const o = interpolate(f, [t0, t0 + 4], [0, 1], clamp);
          return (
            <g key={i} opacity={o}>
              <rect x={80} y={y} width={920} height={h - 4} rx={6} fill={colors[i % colors.length]} />
              <rect x={80} y={y} width={920} height={h - 4} rx={6} fill="#8c8f93" opacity={stone * 0.55} />
              {Array.from({ length: 6 }, (_, k) => (
                <circle key={k} cx={120 + random(`s${i}${k}`) * 840} cy={y + 12 + random(`t${i}${k}`) * 20} r={5} fill="#fff" opacity={0.55} />
              ))}
            </g>
          );
        })}
        {Array.from({ length: 28 }, (_, i) => {
          const sx = 120 + random(`x${i}`) * 840;
          const speed = 6 + random(`v${i}`) * 6;
          const y = ((f * speed + random(`y${i}`) * 900) % 900) + 260;
          return <circle key={i} cx={sx} cy={y} r={6} fill="#fff" opacity={0.6 * (1 - stone)} />;
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily,
          fontWeight: 800,
          fontSize: 64,
          color: "#fff",
          textShadow: "0 4px 20px rgba(0,0,0,.8)",
        }}
      >
        {stone > 0.5 ? "→ đá vôi" : shown > 0 ? `lớp ${shown} / ${layers}` : ""}
      </div>
    </AbsoluteFill>
  );
};

/** Flat rock layers squeezed from both sides, folding and lifting above sea level. */
export const FoldUplift: React.FC<{ at: number; len: number }> = ({ at, len }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const sea = 700;
  const bands = ["#d9cfb8", "#b9ab8b", "#c9bc9d", "#a89a7c", "#e3d8c2"];
  const squeeze = 1 - 0.25 * p;
  const path = (k: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const x = 540 + (u - 0.5) * 1000 * squeeze;
      const fold = Math.sin(u * Math.PI * 3) * 120 * p + Math.sin(u * Math.PI) * 520 * p;
      pts.push(`${x},${950 + k * 55 - fold}`);
    }
    return pts.join(" ");
  };
  const arrow = usePop(at - 6);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <rect x={0} y={sea} width={1080} height={820} fill="#0c4d6b" opacity={0.75} />
        {bands.map((c, k) => (
          <polyline key={k} points={path(k)} fill="none" stroke={c} strokeWidth={52} strokeLinejoin="round" />
        ))}
        <line x1={0} x2={1080} y1={sea} y2={sea} stroke="#9fe6ff" strokeWidth={6} strokeDasharray="20 14" />
        <text x={60} y={sea - 20} fontFamily={fontFamily} fontWeight={700} fontSize={40} fill="#9fe6ff">
          mặt biển
        </text>
        <g opacity={arrow} fontSize={140} fontFamily={fontFamily} fontWeight={800} fill={C.coral}>
          <text x={30 + 40 * p} y={1160}>→</text>
          <text x={900 - 40 * p} y={1160}>←</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Diagonal rain streaks. */
export const Rain: React.FC<{ n?: number }> = ({ n = 90 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        {Array.from({ length: n }, (_, i) => {
          const x0 = random(`rx${i}`) * 1300 - 100;
          const sp = 40 + random(`rs${i}`) * 30;
          const y = ((f * sp + random(`ry${i}`) * 2200) % 2200) - 200;
          return <line key={i} x1={x0 - y * 0.15} y1={y} x2={x0 - y * 0.15 - 12} y2={y + 70} stroke="#cfe9ff" strokeWidth={3} opacity={0.55} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
