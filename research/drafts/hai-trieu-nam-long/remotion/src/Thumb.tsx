// Two 1280x720 thumbnail options (rendered with `remotion still`).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, fontFamily } from "./kit";

const txt = (size: number, color = "#fff"): React.CSSProperties => ({ fontFamily, fontWeight: 800, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: `${Math.round(size / 9)}px #0b1418`, paintOrder: "stroke", textShadow: "0 8px 30px rgba(0,0,0,.8)" });
const credit: React.CSSProperties = { position: "absolute", right: 14, bottom: 8, fontFamily, fontSize: 14, color: "rgba(255,255,255,.8)", textShadow: "0 1px 3px #000" };

/** A: volcanic early Earth (AI, labelled) → skull inset, "2.000.000 năm?" crossed to 300.000. */
export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    <Img src={staticFile("img/s03-early-earth-volcanic.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.75)" }} />
    <div style={{ position: "absolute", left: 40, top: 40, ...txt(132, C.sand) }}>2.000.000 NĂM</div>
    <div style={{ position: "absolute", left: 46, top: 190, width: 740, height: 16, background: C.coral, transform: "rotate(-4deg)", boxShadow: "0 4px 14px #000" }} />
    <div style={{ position: "absolute", left: 40, top: 250, ...txt(76) }}>bạn chỉ mới</div>
    <div style={{ position: "absolute", left: 40, top: 340, ...txt(150, C.sea) }}>300.000</div>
    <div style={{ position: "absolute", right: 50, top: 230, width: 400, height: 400, borderRadius: 200, overflow: "hidden", border: `12px solid ${C.sand}`, boxShadow: "0 20px 60px rgba(0,0,0,.7)" }}>
      <Img src={staticFile("img/s15-homo-erectus-skull.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.25)" }} />
    </div>
    <div style={{ position: "absolute", left: 16, bottom: 10, fontFamily, fontWeight: 700, fontSize: 18, color: "#fff", background: "rgba(0,0,0,.6)", padding: "3px 10px", borderRadius: 8 }}>Nền: minh họa AI</div>
    <div style={credit}>Sọ (bản đúc): Jonathan Chen · CC BY 4.0</div>
  </AbsoluteFill>
);

/** B: globe → "4,5 tỷ năm trong 1 năm: người xuất hiện lúc 23:25". */
export const ThumbB: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 70% 50%, #0d1b2e 0%, #03060c 75%)" }}>
    <div style={{ position: "absolute", right: -120, top: 60, width: 640, height: 640, borderRadius: "50%", overflow: "hidden", boxShadow: "0 0 90px 20px rgba(120,190,255,.45)" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("img/s01-earth-blue-marble.png")})`, backgroundSize: "1280px 640px", backgroundPosition: "-640px 0" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 36% 32%, rgba(255,255,255,.18) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,.9) 100%)" }} />
    </div>
    <div style={{ position: "absolute", left: 40, top: 40, ...txt(80) }}>Lịch sử Trái Đất</div>
    <div style={{ position: "absolute", left: 40, top: 130, ...txt(80, C.sand) }}>= 1 NĂM</div>
    <div style={{ position: "absolute", left: 40, top: 260, background: "rgba(5,10,16,.9)", border: `6px solid ${C.coral}`, borderRadius: 24, padding: "10px 30px" }}>
      <div style={{ fontFamily, fontWeight: 700, fontSize: 34, color: "#fff" }}>người hiện đại xuất hiện lúc</div>
      <div style={{ fontFamily, fontWeight: 800, fontSize: 170, color: C.coral, lineHeight: 1 }}>23:25</div>
    </div>
    <div style={{ position: "absolute", left: 40, bottom: 40, ...txt(56, C.sea) }}>đêm 31/12</div>
    <div style={credit}>Trái Đất: NASA Blue Marble · Public domain</div>
  </AbsoluteFill>
);
