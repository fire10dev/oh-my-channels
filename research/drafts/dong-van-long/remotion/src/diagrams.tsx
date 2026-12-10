// Drawn explainers for the Đồng Văn Long (1920x1080). Ports of the Short's GeoClock / WaterRise / StrataStack / FoldUplift / Rain / CrinoidDiagram + new ones.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { C, clamp, fade, fontFamily, usePop } from "./kit";

const W = 1920, H = 1080;
const lab = { fontFamily, paintOrder: "stroke", stroke: "rgba(0,0,0,.85)", strokeWidth: 8, strokeLinejoin: "round" } as const;

/** Counter running back through deep time. */
export const GeoClock: React.FC<{ at: number; len: number; to: number; top?: number; size?: number }> = ({ at, len, to, top = 150, size = 220 }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [at, at + len], [0, to], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const pop = usePop(at - 4);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily, color: "#fff", opacity: pop, textShadow: "0 6px 30px rgba(0,0,0,.85)" }}>
      <div style={{ fontSize: size, fontWeight: 800, color: C.sand, lineHeight: 1 }}>{v}</div>
      <div style={{ fontSize: size * 0.26, fontWeight: 700 }}>triệu năm trước</div>
    </div>
  );
};

/** Sea level rising over the frame with a wavy surface. */
export const WaterRise: React.FC<{ at: number; len: number; to?: number }> = ({ at, len, to = -60 }) => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [at, at + len], [H + 40, to], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const pts = Array.from({ length: 41 }, (_, i) => `${(i / 40) * W},${lvl + Math.sin(i * 0.9 + f * 0.25) * 14}`).join(" ");
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="wr" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fd3ee" stopOpacity={0.75} />
            <stop offset="1" stopColor="#063a52" stopOpacity={0.95} />
          </linearGradient>
        </defs>
        <polygon points={`0,${H} ${pts} ${W},${H}`} fill="url(#wr)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Sea lily drawn stroke by stroke with part labels; optional mouth / anus markers. Card is 760x820 at (left, top). */
export const Crinoid: React.FC<{ at: number; labelsAt?: number[]; mouthAt?: number; anusAt?: number; left?: number; top?: number; card?: boolean }> = ({ at, labelsAt = [], mouthAt, anusAt, left = 1060, top = 60, card = true }) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [at, at + 36], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const p = usePop(at - 6, 16);
  const arms = Array.from({ length: 9 }, (_, i) => -70 + i * 17.5);
  const sway = Math.sin(f / 18) * 3;
  const labels = [
    { t: "Tay lọc thức ăn", x: 40, y: 150, tx: 250, ty: 190 },
    { t: "Cuống", x: 110, y: 560, tx: 425, ty: 560 },
    { t: "Đế bám", x: 90, y: 770, tx: 330, ty: 778 },
  ];
  const dot = (atF: number | undefined, x: number, y: number, t: string, color: string, tx: number, ty: number) => {
    if (atF === undefined) return null;
    const o = fade(f, atF, 6);
    const r = 12 + 5 * Math.sin(f / 4);
    return (
      <g opacity={o}>
        <circle cx={x} cy={y} r={r + 10} fill={color} opacity={0.3} />
        <circle cx={x} cy={y} r={12} fill={color} stroke="#fff" strokeWidth={4} />
        <line x1={x} y1={y} x2={tx} y2={ty + 10} stroke={C.ink} strokeWidth={3} strokeDasharray="8 6" />
        <rect x={tx - 16} y={ty - 34} width={t.length * 25 + 32} height={58} rx={14} fill={color} />
        <text x={tx} y={ty + 8} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#fff">{t}</text>
      </g>
    );
  };
  return (
    <div style={{ position: "absolute", left, top, width: 760, height: 820, borderRadius: 36, background: card ? "rgba(253,248,238,.95)" : "transparent", transform: `scale(${0.88 + 0.12 * p})`, opacity: p, boxShadow: card ? "0 20px 60px rgba(0,0,0,.5)" : undefined }}>
      <svg viewBox="0 0 760 820" width={760} height={820}>
        <g stroke={C.ink} strokeWidth={9} fill="none" strokeLinecap="round">
          <path d="M470 780 C 460 660, 490 560, 470 440" pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
          <path d="M470 780 C 420 785, 380 800, 350 808 M470 780 C 520 785, 560 800, 590 808" pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
          {Array.from({ length: 11 }, (_, i) => <line key={i} x1={452} x2={488} y1={470 + i * 28} y2={470 + i * 28} strokeWidth={4} opacity={1 - draw} />)}
          <g transform={`rotate(${sway} 470 370)`}>
            {arms.map((a, i) => {
              const rad = (a * Math.PI) / 180;
              const x2 = 470 + Math.sin(rad) * 300, y2 = 360 - Math.cos(rad) * 300;
              const cx = 470 + Math.sin(rad) * 150 + (i % 2 ? 20 : -20), cy = 360 - Math.cos(rad) * 200;
              return <path key={i} d={`M470 365 Q ${cx} ${cy} ${x2} ${y2}`} strokeWidth={6} stroke={C.coral} pathLength={1} strokeDasharray={1} strokeDashoffset={interpolate(f, [at + 12 + i * 2, at + 40 + i * 2], [1, 0], clamp)} />;
            })}
            <path d="M420 360 Q 470 480 520 360 Z" fill={C.sand} pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
          </g>
        </g>
        {labels.map((l, i) => labelsAt[i] !== undefined && (
          <g key={l.t} opacity={fade(f, labelsAt[i], 8)}>
            <line x1={l.x + l.t.length * 21} y1={l.y - 12} x2={l.tx} y2={l.ty} stroke={C.ink} strokeWidth={3} strokeDasharray="8 6" />
            <text x={l.x} y={l.y} fontFamily={fontFamily} fontWeight={800} fontSize={38} fill={C.ink}>{l.t}</text>
          </g>
        ))}
        {dot(mouthAt, 462, 352, "Miệng", "#1f9d55", 60, 120)}
        {dot(anusAt, 496, 352, "Hậu môn", "#d64545", 540, 120)}
      </svg>
    </div>
  );
};

/** Sediment layers settling one by one in a tank, shells raining down; turns to stone at the end. */
export const StrataStack: React.FC<{ at: number; per: number; layers?: number; stoneAt?: number; box?: [number, number, number, number]; labelTop?: number }> = ({ at, per, layers = 12, stoneAt, box = [360, 150, 1200, 700] }) => {
  const f = useCurrentFrame();
  const colors = ["#d9cfb8", "#c9bc9d", "#b9ab8b", "#e3d8c2", "#a89a7c"];
  const [L, Tp, BW, BH] = box;
  const base = Tp + BH - 20, h = Math.floor((BH * 0.62) / layers);
  const sAt = stoneAt ?? at + layers * per;
  const stone = fade(f, sAt, 25);
  const squash = 1 - 0.18 * stone;
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <rect x={L} y={Tp} width={BW} height={BH} rx={26} fill="rgba(4,40,60,.72)" stroke="rgba(159,230,255,.5)" strokeWidth={4} />
        {Array.from({ length: 34 }, (_, i) => {
          const sx = L + 40 + random(`x${i}`) * (BW - 80);
          const sp = 4 + random(`v${i}`) * 5;
          const y = ((f * sp + random(`y${i}`) * BH) % (BH - 60)) + Tp + 20;
          const kind = i % 3;
          return kind === 0 ? <circle key={i} cx={sx} cy={y} r={6} fill="#fff" opacity={0.6 * (1 - stone)} /> : kind === 1 ? <path key={i} d={`M${sx - 8} ${y} q8 -12 16 0 z`} fill="#ffd9c9" opacity={0.7 * (1 - stone)} /> : <rect key={i} x={sx - 5} y={y - 3} width={10} height={6} rx={2} fill="#f2e6c9" opacity={0.7 * (1 - stone)} />;
        })}
        <g transform={`translate(0 ${base}) scale(1 ${squash}) translate(0 ${-base})`}>
          {Array.from({ length: layers }, (_, i) => {
            const t0 = at + i * per;
            const y = interpolate(f, [t0, t0 + per * 0.9], [Tp + 20, base - (i + 1) * h], { ...clamp, easing: Easing.out(Easing.bounce) });
            return (
              <g key={i} opacity={fade(f, t0, 4)}>
                <rect x={L + 20} y={y} width={BW - 40} height={h - 4} rx={6} fill={colors[i % colors.length]} />
                <rect x={L + 20} y={y} width={BW - 40} height={h - 4} rx={6} fill="#7d8186" opacity={stone * 0.6} />
                {Array.from({ length: 9 }, (_, k) => <circle key={k} cx={L + 50 + random(`s${i}${k}`) * (BW - 100)} cy={y + 8 + random(`t${i}${k}`) * (h - 20)} r={4.5} fill="#fff" opacity={0.6} />)}
              </g>
            );
          })}
        </g>
        {stone > 0 && [0, 1].map((k) => <text key={k} x={k ? L + BW - 70 : L + 70} y={Tp + 150} textAnchor="middle" fontSize={110} fontWeight={800} fill={C.coral} opacity={stone} style={lab}>↓</text>)}
      </svg>
    </AbsoluteFill>
  );
};

/** Flat rock layers squeezed from both sides, folding and lifting above sea level. */
export const FoldUplift: React.FC<{ at: number; len: number; crackAt?: number; p0?: number; p1?: number }> = ({ at, len, crackAt, p0 = 0, p1 = 1 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + len], [p0, p1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const sea = 470;
  const bands = ["#d9cfb8", "#b9ab8b", "#c9bc9d", "#a89a7c", "#e3d8c2"];
  const squeeze = 1 - 0.28 * p;
  const path = (k: number) => Array.from({ length: 61 }, (_, i) => {
    const u = i / 60;
    const x = W / 2 + (u - 0.5) * 1900 * squeeze;
    const fold = Math.sin(u * Math.PI * 4) * 70 * p + Math.sin(u * Math.PI) * 330 * p;
    return `${x},${640 + k * 46 - fold}`;
  }).join(" ");
  const arrow = usePop(at - 6);
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <rect x={0} y={sea} width={W} height={H - sea} fill={C.seaDeep} opacity={0.8} />
        {bands.map((c, k) => <polyline key={k} points={path(k)} fill="none" stroke={c} strokeWidth={44} strokeLinejoin="round" />)}
        {crackAt !== undefined && [760, 1130].map((x, i) => <path key={i} d={`M${x} ${300 + i * 30} l-18 80 l26 60 l-22 90 l20 80`} stroke={C.ink} strokeWidth={7} fill="none" opacity={fade(f, crackAt + i * 5, 5)} />)}
        <line x1={0} x2={W} y1={sea} y2={sea} stroke="#9fe6ff" strokeWidth={5} strokeDasharray="20 14" />
        <text x={60} y={sea - 18} fontSize={36} fontWeight={700} fill="#9fe6ff" style={lab}>mặt biển</text>
        <g opacity={arrow} fontSize={150} fontFamily={fontFamily} fontWeight={800} fill={C.coral}>
          <text x={40 + 90 * p} y={800} style={lab}>→</text>
          <text x={W - 190 - 90 * p} y={800} style={lab}>←</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const Rain: React.FC<{ n?: number }> = ({ n = 130 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        {Array.from({ length: n }, (_, i) => {
          const x0 = random(`rx${i}`) * (W + 300) - 100;
          const sp = 34 + random(`rs${i}`) * 26;
          const y = ((f * sp + random(`ry${i}`) * 1400) % 1400) - 200;
          return <line key={i} x1={x0 - y * 0.15} y1={y} x2={x0 - y * 0.15 - 10} y2={y + 60} stroke="#cfe9ff" strokeWidth={3} opacity={0.5} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

// "Vietnam location map.svg" (Uwe Dedering, CC BY-SA 3.0), equirectangular; bounds from Module:Location_map/data/Vietnam.
const VN = { W: 1200, H: 2349, top: 24, bottom: 8, left: 101.8, right: 110.3 };
/** North Vietnam map: pin at Đồng Văn, dashed line to the nearest coast, distance label. */
export const SeaDistance: React.FC<{ at: number; lineAt: number; box?: [number, number, number, number] }> = ({ at, lineAt, box = [1130, 110, 700, 700] }) => {
  const f = useCurrentFrame();
  const [L, Tp, BW, BH] = box;
  const lat = 21.9, lon = 105.9, span = 4.6;
  const s = BH / ((span / (VN.top - VN.bottom)) * VN.H);
  const cx = ((lon - VN.left) / (VN.right - VN.left)) * VN.W, cy = ((VN.top - lat) / (VN.top - VN.bottom)) * VN.H;
  const geo = (la: number, lo: number) => ({ x: BW / 2 + (((lo - VN.left) / (VN.right - VN.left)) * VN.W - cx) * s, y: BH / 2 + (((VN.top - la) / (VN.top - VN.bottom)) * VN.H - cy) * s });
  const a = geo(23.28, 105.36), b = geo(20.95, 107.05);
  const p = usePop(at, 16);
  const k = interpolate(f, [lineAt, lineAt + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: L, top: Tp, width: BW, opacity: p, transform: `scale(${0.9 + 0.1 * p})` }}>
      <div style={{ position: "relative", width: BW, height: BH, overflow: "hidden", borderRadius: 26, border: "6px solid rgba(253,248,238,.9)", boxShadow: "0 20px 60px rgba(0,0,0,.6)", background: "#9fc4d8" }}>
        <Img src={staticFile("img/vnmap.png")} style={{ position: "absolute", width: VN.W * s, height: VN.H * s, left: BW / 2 - cx * s, top: BH / 2 - cy * s }} />
        <svg width={BW} height={BH} style={{ position: "absolute", inset: 0 }}>
          <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * k} y2={a.y + (b.y - a.y) * k} stroke={C.coral} strokeWidth={7} strokeDasharray="16 10" />
          <circle cx={a.x} cy={a.y} r={30 - 10 * p} fill="none" stroke={C.coral} strokeWidth={5} />
          <circle cx={a.x} cy={a.y} r={14} fill={C.coral} stroke="#fff" strokeWidth={4} />
          <text x={a.x + 26} y={a.y - 16} fontSize={40} fontWeight={800} fill="#fff" style={lab}>Đồng Văn</text>
          <g opacity={fade(f, lineAt + 18, 8)}>
            <circle cx={b.x} cy={b.y} r={12} fill={C.sea} stroke="#fff" strokeWidth={4} />
            <text x={b.x + 30} y={b.y + 64} textAnchor="end" fontSize={34} fontWeight={800} fill="#fff" style={lab}>Vịnh Bắc Bộ</text>
            <text x={(a.x + b.x) / 2 - 190} y={(a.y + b.y) / 2 + 40} fontSize={60} fontWeight={800} fill={C.sand} style={lab}>≈ 300 km</text>
          </g>
        </svg>
      </div>
      <div style={{ marginTop: 8, fontFamily, fontSize: 20, color: "rgba(255,255,255,.7)" }}>Bản đồ: Uwe Dedering · CC BY-SA 3.0 · khoảng cách tính theo đường thẳng</div>
    </div>
  );
};

/** Three evidence rows; row i gets its tick at ticks[i]; rows already proven are shown ticked. */
export const EvidenceList: React.FC<{ at: number; ticks: (number | undefined)[]; done?: number; left?: number; top?: number }> = ({ at, ticks, done = 0, left = 80, top = 150 }) => {
  const f = useCurrentFrame();
  const rows = ["Đá vôi khắp nơi", "Hóa thạch toàn dân biển", "Dấu sóng trong đá"];
  return (
    <div style={{ position: "absolute", left, top, width: 640, fontFamily }}>
      {rows.map((r, i) => {
        const on = i < done ? 1 : ticks[i] !== undefined ? fade(f, ticks[i] as number, 6) : 0;
        const p = fade(f, at + i * 5, 8);
        const active = ticks[i] !== undefined && i >= done;
        return (
          <div key={r} style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 18, opacity: p * (active || i < done ? 1 : 0.55), transform: `translateX(${(1 - p) * -40}px)`, background: active ? "rgba(253,248,238,.97)" : "rgba(253,248,238,.8)", borderRadius: 22, padding: "16px 24px", boxShadow: "0 10px 30px rgba(0,0,0,.4)" }}>
            <div style={{ width: 62, height: 62, borderRadius: 31, background: on > 0.5 ? C.ok : "#c9c2b2", color: "#fff", fontWeight: 800, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.25 * Math.sin(on * Math.PI)})` }}>{on > 0.5 ? "✓" : i + 1}</div>
            <div style={{ fontWeight: 800, fontSize: 40, color: C.ink }}>{r}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Crinoid stalk as a stack of discs that falls apart at breakAt. */
export const CoinStalk: React.FC<{ at: number; breakAt: number; cx?: number; base?: number }> = ({ at, breakAt, cx = 1380, base = 800 }) => {
  const f = useCurrentFrame();
  const n = 16;
  const k = interpolate(f, [breakAt, breakAt + 26], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        <ellipse cx={cx} cy={base + 26} rx={420} ry={26} fill="rgba(0,0,0,.35)" />
        {Array.from({ length: n }, (_, i) => {
          const o = fade(f, at + i * 2, 4);
          const y0 = base - i * 36;
          const dx = (random(`cx${i}`) - 0.5) * 760 * k;
          const y = y0 + (base - y0) * k + (random(`cy${i}`) - 0.5) * 30 * k;
          const rot = (random(`cr${i}`) - 0.5) * 80 * k;
          return (
            <g key={i} opacity={o} transform={`translate(${cx + dx} ${y}) rotate(${rot})`}>
              <ellipse cx={0} cy={10} rx={70} ry={20} fill="#9c8f72" />
              <rect x={-70} y={-8} width={140} height={18} fill="#9c8f72" />
              <ellipse cx={0} cy={-8} rx={70} ry={20} fill="#e3d8c2" stroke="#7a6f58" strokeWidth={3} />
              <circle cx={0} cy={-8} r={7} fill="#7a6f58" />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Index fossils: three species with limited time ranges; a rock containing species B gets its time window highlighted. */
export const IndexFossil: React.FC<{ at: number; rangesAt: number; pickAt: number }> = ({ at, rangesAt, pickAt }) => {
  const f = useCurrentFrame();
  const x0 = 250, x1 = 1670, y0 = 300;
  const X = (ma: number) => x0 + ((540 - ma) / 300) * (x1 - x0);
  const sp = [
    { n: "Loài A", a: 520, b: 470, c: "#8fb7ff" },
    { n: "Loài B", a: 420, b: 385, c: C.coral },
    { n: "Loài C", a: 330, b: 270, c: "#7ed3a0" },
  ];
  const pick = fade(f, pickAt, 10);
  return (
    <AbsoluteFill style={{ opacity: fade(f, at, 8) }}>
      <svg width={W} height={H}>
        <rect x={140} y={150} width={1640} height={660} rx={30} fill="rgba(253,248,238,.96)" />
        <text x={200} y={225} fontSize={44} fontWeight={800} fill={C.ink} fontFamily={fontFamily}>Mỗi loài chỉ có mặt trong một quãng thời gian</text>
        <rect x={X(sp[1].a)} y={y0 - 40} width={X(sp[1].b) - X(sp[1].a)} height={400} fill={C.sand} opacity={0.45 * pick} />
        {sp.map((s, i) => {
          const g = interpolate(f, [rangesAt + i * 8, rangesAt + i * 8 + 14], [0, 1], clamp);
          const y = y0 + i * 95;
          return (
            <g key={s.n}>
              <text x={X(s.a) - 16} y={y + 42} textAnchor="end" fontSize={34} fontWeight={800} fill={C.ink} fontFamily={fontFamily} opacity={g}>{s.n}</text>
              <rect x={X(s.a)} y={y} width={(X(s.b) - X(s.a)) * g} height={60} rx={14} fill={s.c} stroke={C.ink} strokeWidth={i === 1 ? 5 * pick : 0} />
            </g>
          );
        })}
        <line x1={x0} x2={x1} y1={640} y2={640} stroke={C.ink} strokeWidth={6} />
        {[540, 480, 420, 360, 300, 240].map((m) => (
          <g key={m}>
            <line x1={X(m)} x2={X(m)} y1={628} y2={652} stroke={C.ink} strokeWidth={5} />
            <text x={X(m)} y={696} textAnchor="middle" fontSize={32} fontWeight={700} fill={C.ink} fontFamily={fontFamily}>{m}</text>
          </g>
        ))}
        <text x={x1} y={746} textAnchor="end" fontSize={28} fontWeight={500} fill="#555" fontFamily={fontFamily}>triệu năm trước · sơ đồ minh họa</text>
        <g opacity={pick}>
          <rect x={200} y={712} width={770} height={76} rx={20} fill={C.ink} />
          <text x={226} y={763} fontSize={38} fontWeight={800} fill={C.sand} fontFamily={fontFamily}>Đá chứa loài B → đá thuộc thời này</text>
          <path d={`M${(X(sp[1].a) + X(sp[1].b)) / 2} 600 v40`} stroke={C.ink} strokeWidth={8} markerEnd="" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Zircon crystal: uranium atoms turn into lead at a constant rate; ratio bar gives the age. */
export const UPbClock: React.FC<{ at: number; decayAt: number; len: number; errAt: number }> = ({ at, decayAt, len, errAt }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [decayAt, decayAt + len], [0, 0.42], clamp);
  const N = 60;
  const hex = Array.from({ length: 6 }, (_, i) => `${520 + 250 * Math.cos((i * Math.PI) / 3 + Math.PI / 6)},${470 + 290 * Math.sin((i * Math.PI) / 3 + Math.PI / 6)}`).join(" ");
  return (
    <AbsoluteFill style={{ opacity: fade(f, at, 8) }}>
      <svg width={W} height={H}>
        <polygon points={hex} fill="rgba(180,150,220,.35)" stroke="#e8dcff" strokeWidth={8} />
        <text x={520} y={150} textAnchor="middle" fontSize={40} fontWeight={800} fill="#fff" style={lab}>tinh thể zircon</text>
        {Array.from({ length: N }, (_, i) => {
          const a = random(`ua${i}`) * Math.PI * 2, r = Math.sqrt(random(`ur${i}`)) * 190;
          const pb = random(`up${i}`) < p;
          return <circle key={i} cx={520 + Math.cos(a) * r} cy={470 + Math.sin(a) * r * 1.1} r={15} fill={pb ? "#9aa3ad" : "#7CFC6A"} stroke="rgba(0,0,0,.5)" strokeWidth={3} />;
        })}
        <g fontFamily={fontFamily} fontWeight={800}>
          <circle cx={960} cy={300} r={18} fill="#7CFC6A" /><text x={994} y={315} fontSize={44} fill="#fff" style={lab}>Uranium</text>
          <circle cx={960} cy={380} r={18} fill="#9aa3ad" /><text x={994} y={395} fontSize={44} fill="#fff" style={lab}>Chì</text>
          <rect x={940} y={450} width={800} height={70} rx={18} fill="#7CFC6A" />
          <rect x={940 + 800 * (1 - p)} y={450} width={800 * p} height={70} rx={18} fill="#9aa3ad" />
          <rect x={940} y={450} width={800} height={70} rx={18} fill="none" stroke="#fff" strokeWidth={5} />
          <text x={940} y={590} fontSize={46} fill="#fff" style={lab}>tỉ lệ chì / uranium → tuổi của đá</text>
          <g opacity={fade(f, errAt, 8)}>
            <rect x={940} y={640} width={560} height={96} rx={24} fill={C.sand} />
            <text x={968} y={706} fontSize={56} fill={C.ink}>sai số 0,1–1 %</text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** 14 rock units of Đồng Văn stacked, with period names and the 500 → 240 Ma span. */
export const Strata14: React.FC<{ at: number; countAt: number; spanAt: number }> = ({ at, countAt, spanAt }) => {
  const f = useCurrentFrame();
  const colors = ["#a89a7c", "#c9bc9d", "#d9cfb8", "#b9ab8b", "#e3d8c2"];
  const periods = ["Cambri", "Ordovic", "Silur", "Devon", "Carbon", "Permi", "Trias"];
  const n = 14, h = 46, x = 620, base = 830;
  const shown = Math.min(n, Math.max(0, Math.floor((f - countAt) / 3) + 1));
  return (
    <AbsoluteFill style={{ opacity: fade(f, at, 8) }}>
      <svg width={W} height={H}>
        {Array.from({ length: n }, (_, i) => (
          <g key={i} opacity={i < shown ? 1 : 0.12}>
            <rect x={x} y={base - (i + 1) * h} width={680} height={h - 4} rx={6} fill={colors[i % 5]} stroke="rgba(0,0,0,.35)" strokeWidth={2} />
            <text x={x + 18} y={base - i * h - 14} fontSize={26} fontWeight={800} fill={C.ink} fontFamily={fontFamily}>{i + 1}</text>
          </g>
        ))}
        {periods.map((p, i) => <text key={p} x={x + 720} y={base - 12 - i * ((n * h - 30) / 6)} fontSize={34} fontWeight={800} fill="#fff" opacity={fade(f, spanAt + i * 2, 6)} style={lab}>{p}</text>)}
        <text x={x - 30} y={base - 6} textAnchor="end" fontSize={52} fontWeight={800} fill={C.sand} opacity={fade(f, spanAt, 8)} style={lab}>≈ 500 triệu năm</text>
        <text x={x - 30} y={base - n * h + 40} textAnchor="end" fontSize={52} fontWeight={800} fill={C.sand} opacity={fade(f, spanAt + 14, 8)} style={lab}>&gt; 240 triệu năm</text>
        <text x={x + 340} y={150} textAnchor="middle" fontSize={64} fontWeight={800} fill="#fff" style={lab}>{shown} / 14 tầng đá</text>
        <path d={`M${x - 70} ${base - 70} V${base - n * h + 90}`} stroke={C.sand} strokeWidth={8} opacity={fade(f, spanAt + 6, 8)} />
        <path d={`M${x - 90} ${base - n * h + 110} l20 -30 l20 30`} stroke={C.sand} strokeWidth={8} fill="none" opacity={fade(f, spanAt + 6, 8)} />
      </svg>
    </AbsoluteFill>
  );
};

/** Finger with a growing nail next to a creeping plate: same speed. */
export const NailPlate: React.FC<{ at: number; nailAt: number }> = ({ at, nailAt }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [nailAt, nailAt + 70], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade(f, at, 8) }}>
      <svg width={W} height={H}>
        {/* plates */}
        <rect x={120} y={520} width={760 + 90 * g} height={150} rx={14} fill="#a89a7c" stroke={C.ink} strokeWidth={5} />
        <rect x={1050 - 0 * g} y={520} width={750} height={150} rx={14} fill="#c9bc9d" stroke={C.ink} strokeWidth={5} />
        <rect x={100} y={670} width={1720} height={120} fill="#e2603a" opacity={0.75} />
        <text x={500} y={612} textAnchor="middle" fontSize={44} fontWeight={800} fill={C.ink} fontFamily={fontFamily}>mảng vỏ Trái Đất →</text>
        <text x={960} y={745} textAnchor="middle" fontSize={34} fontWeight={700} fill="#fff" fontFamily={fontFamily}>lớp manti dẻo bên dưới</text>
        {/* finger */}
        <g transform="translate(1180 170)" opacity={fade(f, nailAt - 6, 8)}>
          <rect x={0} y={60} width={420} height={150} rx={75} fill="#f1c9a5" stroke={C.ink} strokeWidth={5} />
          <rect x={250} y={74} width={150 + 46 * g} height={122} rx={40} fill="#fff4ea" stroke={C.ink} strokeWidth={5} />
          <rect x={400} y={74} width={46 * g} height={122} fill={C.sand} opacity={0.8} />
          <text x={210} y={280} textAnchor="middle" fontSize={40} fontWeight={800} fill="#fff" style={lab}>móng tay mọc</text>
        </g>
        <text x={200} y={330} fontSize={100} fontWeight={800} fill={C.sand} style={lab}>vài cm / năm</text>
        <text x={200} y={400} fontSize={40} fontWeight={700} fill="#fff" style={lab}>cùng tốc độ</text>
      </svg>
    </AbsoluteFill>
  );
};

/** Schematic diversity curve of crinoids crashing at the end-Permian extinction, then a thin line continuing to today. */
export const ExtinctionCurve: React.FC<{ at: number; crashAt: number; surviveAt?: number }> = ({ at, crashAt, surviveAt }) => {
  const f = useCurrentFrame();
  const x0 = 220, x1 = 1700, yb = 760;
  const pts: [number, number][] = [[0, 0.05], [0.08, 0.5], [0.2, 0.85], [0.32, 0.7], [0.42, 0.95], [0.5, 0.8], [0.555, 0.75], [0.57, 0.06], [0.7, 0.14], [0.85, 0.12], [1, 0.13]];
  const limit = surviveAt !== undefined ? interpolate(f, [crashAt, crashAt + 12, surviveAt, surviveAt + 30], [0.555, 0.57, 0.57, 1], clamp) : interpolate(f, [at + 6, crashAt, crashAt + 12], [0, 0.555, 0.57], clamp);
  const seg: string[] = [];
  for (let i = 0; i < pts.length; i++) {
    const [u, v] = pts[i];
    if (u <= limit) seg.push(`${x0 + u * (x1 - x0)},${yb - v * 480}`);
    else { const [pu, pv] = pts[i - 1]; const k = (limit - pu) / (u - pu); seg.push(`${x0 + limit * (x1 - x0)},${yb - (pv + (v - pv) * k) * 480}`); break; }
  }
  const xx = x0 + 0.56 * (x1 - x0);
  return (
    <AbsoluteFill style={{ opacity: fade(f, at, 8) }}>
      <svg width={W} height={H}>
        <rect x={140} y={140} width={1640} height={700} rx={30} fill="rgba(11,20,24,.82)" stroke="rgba(255,255,255,.25)" strokeWidth={3} />
        <text x={200} y={215} fontSize={42} fontWeight={800} fill="#fff" fontFamily={fontFamily}>Độ đa dạng của huệ biển</text>
        <text x={x1} y={215} textAnchor="end" fontSize={26} fontWeight={500} fill="rgba(255,255,255,.65)" fontFamily={fontFamily}>sơ đồ minh họa, không theo tỉ lệ</text>
        <line x1={x0} x2={x1} y1={yb} y2={yb} stroke="#fff" strokeWidth={4} />
        <text x={x0} y={yb + 46} fontSize={30} fontWeight={700} fill="#fff" fontFamily={fontFamily}>480 triệu năm trước</text>
        <text x={x1} y={yb + 46} textAnchor="end" fontSize={30} fontWeight={700} fill="#fff" fontFamily={fontFamily}>hôm nay</text>
        <polyline points={seg.join(" ")} fill="none" stroke={C.coral} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
        <g opacity={fade(f, crashAt, 6)}>
          <line x1={xx} x2={xx} y1={250} y2={yb} stroke={C.sand} strokeWidth={5} strokeDasharray="14 10" />
          <text x={xx + 20} y={300} fontSize={40} fontWeight={800} fill={C.sand} fontFamily={fontFamily}>Đại tuyệt chủng Permi–Trias</text>
          <text x={xx + 20} y={350} fontSize={34} fontWeight={700} fill="#fff" fontFamily={fontFamily}>≈ 250 triệu năm trước</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Little stalked crinoid dragging itself along the seabed with a speed readout. */
export const Crawler: React.FC<{ at: number; len: number }> = ({ at, len }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [at, at + len], [300, 1250], clamp);
  const wig = Math.sin(f / 3);
  return (
    <AbsoluteFill style={{ opacity: fade(f, at - 6, 8) }}>
      <svg width={W} height={H}>
        <line x1={200} x2={1720} y1={800} y2={800} stroke="rgba(255,255,255,.5)" strokeWidth={4} strokeDasharray="6 14" />
        <g transform={`translate(${x} 770)`} stroke={C.coral} strokeWidth={9} fill="none" strokeLinecap="round">
          <path d={`M-260 ${10 + wig * 4} C -180 ${-10 - wig * 8}, -90 ${14 + wig * 8}, 0 0`} stroke="#f6d7c8" />
          {[-50, -25, 0, 25, 50].map((a, i) => <path key={i} d={`M0 0 q ${60 + i * 4} ${a - 30 + wig * (i % 2 ? 14 : -14)} ${130} ${a + wig * (i % 2 ? -10 : 10)}`} />)}
          <circle cx={0} cy={0} r={16} fill={C.sand} stroke={C.ink} strokeWidth={4} />
        </g>
        <text x={960} y={380} textAnchor="middle" fontSize={130} fontWeight={800} fill={C.sand} style={lab}>4–5 cm / giây</text>
      </svg>
    </AbsoluteFill>
  );
};

/** Tick / cross rule row. */
export const Rule: React.FC<{ at: number; top: number; left?: number; ok: boolean; text: string }> = ({ at, top, left = 90, ok, text }) => {
  const p = usePop(at);
  return (
    <div style={{ position: "absolute", top, left, display: "flex", alignItems: "center", gap: 22, opacity: p, transform: `translateX(${(1 - p) * -60}px)`, background: "rgba(253,248,238,.96)", borderRadius: 26, padding: "16px 34px 16px 26px", fontFamily, fontWeight: 800, fontSize: 46, color: C.ink, boxShadow: "0 10px 30px rgba(0,0,0,.4)" }}>
      <span style={{ fontSize: 62, color: ok ? "#1f9d55" : "#d64545" }}>{ok ? "✓" : "✗"}</span>
      {text}
    </div>
  );
};

export const Stamp: React.FC<{ at: number; top: number; left: number; color?: string; children: React.ReactNode; size?: number }> = ({ at, top, left, color = C.sand, children, size = 74 }) => {
  const b = usePop(at, 9);
  return (
    <div style={{ position: "absolute", top, left, transform: `scale(${b}) rotate(-5deg)`, border: `8px solid ${color}`, color, fontFamily, fontWeight: 800, fontSize: size, padding: "8px 36px", borderRadius: 20, background: "rgba(0,0,0,.55)", whiteSpace: "nowrap" }}>{children}</div>
  );
};
