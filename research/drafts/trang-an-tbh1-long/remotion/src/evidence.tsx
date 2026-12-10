// Portrait-space (1080x1920) diagrams reused from the TBH1 Short (dot grid, neck rib, timeline, hand chain, scale); hosted via <Port> in the Long.
import React from "react";
import { Easing, interpolate, random, useCurrentFrame } from "remotion";
import { K, clamp, fontFamily } from "./kit";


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

