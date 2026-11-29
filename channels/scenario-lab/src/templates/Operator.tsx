import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { T } from "../theme";

/** "The Operator": the channel's recurring stick figure. Drawn once as SVG, posed by joint angles.
 *  Angle convention: degrees from straight down, positive = toward screen right. */
type Limb = [number, number]; // [upper, lower]
export type Pose = { lArm: Limb; rArm: Limb; lLeg: Limb; rLeg: Limb; tilt: number };

export const POSES = {
  stand: { lArm: [-12, -6], rArm: [12, 6], lLeg: [-10, -4], rLeg: [10, 4], tilt: 0 },
  point: { lArm: [-15, -5], rArm: [100, 85], lLeg: [-12, -4], rLeg: [12, 4], tilt: 4 },
  think: { lArm: [-25, 70], rArm: [35, 165], lLeg: [-8, -4], rLeg: [10, 4], tilt: -8 },
  shock: { lArm: [-150, -170], rArm: [150, 170], lLeg: [-22, -14], rLeg: [22, 14], tilt: 0 },
  shrug: { lArm: [-40, -120], rArm: [40, 120], lLeg: [-10, -4], rLeg: [10, 4], tilt: 6 },
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSES;

const UP = 62, LO = 56, TH = 68, SH = 64, TORSO = 120, HEAD = 40;
const seg = (x: number, y: number, a: number, l: number): [number, number] => {
  const r = (a * Math.PI) / 180;
  return [x + Math.sin(r) * l, y + Math.cos(r) * l];
};
const limb = (x: number, y: number, [a, b]: Limb, l1: number, l2: number) => {
  const p1 = seg(x, y, a, l1);
  const p2 = seg(p1[0], p1[1], b, l2);
  return `M${x},${y} L${p1[0]},${p1[1]} L${p2[0]},${p2[1]}`;
};

export const Operator: React.FC<{ pose: PoseName; from?: PoseName; x: number; y: number; scale?: number; delay?: number }> = ({
  pose, from = "stand", x, y, scale = 1, delay = 0,
}) => {
  const f = useCurrentFrame();
  const t = interpolate(f - delay, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const A = POSES[from] as Pose, B = POSES[pose] as Pose;
  const mix = (u: number, v: number) => u + (v - u) * t;
  const mixL = (u: Limb, v: Limb): Limb => [mix(u[0], v[0]), mix(u[1], v[1])];
  const P: Pose = { lArm: mixL(A.lArm, B.lArm), rArm: mixL(A.rArm, B.rArm), lLeg: mixL(A.lLeg, B.lLeg), rLeg: mixL(A.rLeg, B.rLeg), tilt: mix(A.tilt, B.tilt) };
  const bob = Math.sin(f / 9) * 3; // idle breathing
  const blink = f % 90 < 4;
  const hip: [number, number] = [0, 0];
  const neck: [number, number] = [0, -TORSO];
  const sh: [number, number] = [0, -TORSO + 14];
  const st = { stroke: T.ink, strokeWidth: 11, strokeLinecap: "square" as const, strokeLinejoin: "miter" as const, fill: "none" };
  return (
    <svg style={{ position: "absolute", left: x - 200 * scale, top: y - 320 * scale, overflow: "visible" }} width={400 * scale} height={420 * scale} viewBox="-200 -320 400 420">
      <g transform={`translate(0 ${bob})`}>
        {/* hard offset shadow copy (Retro Terminal rule) */}
        <g transform="translate(8 8)" opacity={0.9}>
          <g style={{ ...st, stroke: T.panel }}>
            <path d={limb(...hip, P.lLeg, TH, SH)} />
            <path d={limb(...hip, P.rLeg, TH, SH)} />
            <path d={`M0,0 L0,${-TORSO}`} />
            <path d={limb(...sh, P.lArm, UP, LO)} />
            <path d={limb(...sh, P.rArm, UP, LO)} />
          </g>
        </g>
        <g style={st}>
          <path d={limb(...hip, P.lLeg, TH, SH)} />
          <path d={limb(...hip, P.rLeg, TH, SH)} />
          <path d={`M0,0 L0,${-TORSO}`} />
          <path d={limb(...sh, P.lArm, UP, LO)} />
          <path d={limb(...sh, P.rArm, UP, LO)} />
        </g>
        <g transform={`translate(${neck[0]} ${neck[1] - HEAD}) rotate(${P.tilt})`}>
          <rect x={-HEAD + 8} y={-HEAD + 8} width={HEAD * 2} height={HEAD * 2} fill={T.panel} />
          <rect x={-HEAD} y={-HEAD} width={HEAD * 2} height={HEAD * 2} fill={T.ink} />
          {/* terminal visor: the signature */}
          <rect x={-HEAD + 6} y={-12} width={HEAD * 2 - 12} height={blink ? 4 : 20} fill={T.bg} />
          {!blink && <rect x={6} y={-6} width={14} height={8} fill={T.accent} />}
          {/* antenna */}
          <path d={`M${HEAD - 12},${-HEAD} L${HEAD - 4},${-HEAD - 26}`} stroke={T.ink} strokeWidth={6} />
          <rect x={HEAD - 10} y={-HEAD - 34} width={12} height={12} fill={T.accent} />
        </g>
      </g>
    </svg>
  );
};
