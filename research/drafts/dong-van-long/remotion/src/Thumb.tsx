// Two 1280x720 thumbnail options (rendered with `remotion still`).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, fontFamily } from "./kit";

const txt = (size: number, color = "#fff"): React.CSSProperties => ({ fontFamily, fontWeight: 800, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: `${Math.round(size / 9)}px #0b1418`, paintOrder: "stroke", textShadow: "0 8px 30px rgba(0,0,0,.8)" });
const credit: React.CSSProperties = { position: "absolute", right: 14, bottom: 8, fontFamily, fontSize: 13, color: "rgba(255,255,255,.75)", textShadow: "0 1px 3px #000" };

/** A: mountain photo flooded to the waist + fossil inset. */
export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    <Img src={staticFile("img/mapileng2.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "saturate(1.15) contrast(1.05)" }} />
    <AbsoluteFill style={{ top: 400, background: "linear-gradient(180deg, rgba(95,211,238,.72), rgba(6,58,82,.95))", borderTop: "8px solid #bff3ff" }} />
    <div style={{ position: "absolute", left: 50, top: 40, ...txt(150, C.sand) }}>ĐÁY BIỂN</div>
    <div style={{ position: "absolute", left: 50, top: 200, ...txt(92) }}>TRÊN NÚI 1.000 M?</div>
    <div style={{ position: "absolute", right: 50, top: 300, width: 380, height: 380, borderRadius: 190, overflow: "hidden", border: `12px solid ${C.sand}`, boxShadow: "0 20px 60px rgba(0,0,0,.7)" }}>
      <Img src={staticFile("img/fossil-crinoids.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "80% 55%", transform: "scale(1.7)", transformOrigin: "80% 60%" }} />
    </div>
    <div style={{ position: "absolute", left: 50, top: 560, ...txt(64, "#fff") }}>Đồng Văn · 480 triệu năm</div>
    <div style={credit}>Ảnh: Hoach Le Dinh (CC0) · Gary Todd (CC0)</div>
  </AbsoluteFill>
);

/** B: fossil "flower" vs living animal. */
export const ThumbB: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 720, overflow: "hidden" }}>
      <Img src={staticFile("img/fossil-crinoids.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "85% 50%", transform: "scale(1.5)", transformOrigin: "75% 62%", filter: "contrast(1.1)" }} />
    </div>
    <div style={{ position: "absolute", left: 640, top: 0, width: 640, height: 720, overflow: "hidden" }}>
      <Img src={staticFile("img/live-proisocrinus.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 50%", transform: "scale(1.25)" }} />
    </div>
    <div style={{ position: "absolute", left: 634, top: 0, width: 12, height: 720, background: C.sand }} />
    <div style={{ position: "absolute", left: 40, top: 30, ...txt(150) }}>HOA?</div>
    <div style={{ position: "absolute", right: 30, top: 44, ...txt(98, C.coral) }}>ĐỘNG VẬT!</div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, textAlign: "center", ...txt(84, C.sand) }}>trên núi đá ĐỒNG VĂN</div>
    <div style={credit}>Ảnh minh họa: Gary Todd (CC0) · NOAA (CC BY 2.0)</div>
  </AbsoluteFill>
);
