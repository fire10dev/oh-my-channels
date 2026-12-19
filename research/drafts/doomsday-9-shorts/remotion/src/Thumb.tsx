import React from "react";
import { AbsoluteFill } from "remotion";
import "@fontsource/quicksand/600.css";
import "@fontsource/quicksand/700.css";
import { brain } from "./brain";
import { C, FONT, Visual } from "./Visuals";

// Vertical thumbnail: series line, 2-line hook, one diagram, Bé Brain, "ĐÚNG hay SAI?" badge (verdict not revealed).
export type ThumbProps = { lines: string[]; vis: { k: string } & Record<string, string | number>; f: number; d: number };
export const THUMBS: Record<string, ThumbProps> = {
  S1: { lines: ["2 TRÁI ĐẤT", "ĐÂM NHAU?"], vis: { k: "collide" }, f: 200, d: 220 },
  S2: { lines: ["TRÁI ĐẤT", "BỊ ĐÂM THẬT!"], vis: { k: "impact" }, f: 60, d: 150 },
  S3: { lines: ["VŨ TRỤ KHÁC", "ĐỤNG TA?"], vis: { k: "bubbles", touch: 1 }, f: 200, d: 200 },
  S4: { lines: ["BẢN SAO", "CỦA BẠN?"], vis: { k: "clone" }, f: 40, d: 100 },
  S5: { lines: ["TẬN THẾ", "THẬT SỰ"], vis: { k: "bubblegrow" }, f: 40, d: 100 },
  S6: { lines: ["QUAY VỀ", "QUÁ KHỨ?"], vis: { k: "clock" }, f: 20, d: 100 },
  S7: { lines: ["SIÊU NĂNG LỰC", "TỪ VŨ TRỤ?"], vis: { k: "particles", ship: 1 }, f: 30, d: 100 },
  S8: { lines: ["DỊ NHÂN", "CÓ THẬT?"], vis: { k: "dna" }, f: 10, d: 100 },
  S9: { lines: ["GỌI SÉT", "NHƯ THOR?"], vis: { k: "storm" }, f: 2, d: 100 },
};

export const Thumb: React.FC<ThumbProps> = ({ lines, vis, f, d }) => (
  <AbsoluteFill style={{ backgroundColor: C.cream, fontFamily: FONT }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs><pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#e4dccb" /></pattern></defs>
      <rect width={1080} height={1920} fill="url(#dots)" />
      <g transform="translate(540 300)">
        <rect x={-300} y={-50} width={600} height={90} rx={45} fill={C.green} />
        <text x={0} y={14} textAnchor="middle" fontSize={44} fontWeight={700} fill="#fff" fontFamily={FONT}>KHOA HỌC VUI VẺ</text>
      </g>
      {lines.map((l, i) => (
        <text key={i} x={540} y={470 + i * 150} textAnchor="middle" fontSize={Math.min(140, Math.floor(1900 / l.length))} fontWeight={700} fill={i ? C.green : C.ink} fontFamily={FONT}>{l}</text>
      ))}
      <g transform="translate(108 690) scale(0.8)"><Visual v={vis} f={f} d={d} /></g>
      <g transform="translate(470 1640) rotate(-6)">
        <rect x={-300} y={-70} width={600} height={130} rx={30} fill={C.orange} stroke={C.ink} strokeWidth={8} />
        <text x={0} y={22} textAnchor="middle" fontSize={64} fontWeight={700} fill={C.ink} fontFamily={FONT}>ĐÚNG hay SAI?</text>
      </g>
      {vis.k === "clone" ? null : <g dangerouslySetInnerHTML={{ __html: brain(930, 1560, 230, 0.6, "aha", 0, -1, 0) }} />}
      <text x={540} y={1850} textAnchor="middle" fontSize={34} fontWeight={700} fill={C.ink} fontFamily={FONT}>AVENGERS: DOOMSDAY · SOI KHOA HỌC</text>
    </svg>
  </AbsoluteFill>
);
