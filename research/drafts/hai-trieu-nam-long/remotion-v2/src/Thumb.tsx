// Two 1280x720 thumbnail options (rendered with `remotion still`).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, fontFamily } from "./kit";

const txt = (size: number, color = "#fff"): React.CSSProperties => ({ fontFamily, fontWeight: 800, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: `${Math.round(size / 9)}px #0b1418`, paintOrder: "stroke", textShadow: "0 8px 30px rgba(0,0,0,.8)" });
const credit: React.CSSProperties = { position: "absolute", right: 14, bottom: 8, fontFamily, fontSize: 14, color: "rgba(255,255,255,.8)", textShadow: "0 1px 3px #000" };

const stamp = (t: string, col: string, size: number, rot: number): React.CSSProperties => ({ display: "inline-block", fontFamily, fontWeight: 800, fontSize: size, color: col, border: `${Math.round(size / 10)}px solid ${col}`, borderRadius: size * 0.2, padding: `0 ${Math.round(size * 0.25)}px`, background: "rgba(5,10,16,.85)", transform: `rotate(${rot}deg)`, boxShadow: "0 10px 40px rgba(0,0,0,.7)", lineHeight: 1.1 });

/** A: "2.000.000 NĂM" + stamp GẦN ĐÚNG, "bạn: 300.000" + Homo erectus skull. */
export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    <Img src={staticFile("img/s03-early-earth-volcanic.webp")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.6)" }} />
    <div style={{ position: "absolute", left: 40, top: 30, ...txt(60) }}>Kiểm chứng bài hát</div>
    <div style={{ position: "absolute", left: 40, top: 100, ...txt(124, C.sand) }}>2.000.000 NĂM</div>
    <div style={{ position: "absolute", left: 70, top: 270 }}><span style={stamp("GẦN ĐÚNG", C.sand, 96, -7)}>GẦN ĐÚNG</span></div>
    <div style={{ position: "absolute", left: 40, top: 470, ...txt(64) }}>bạn chỉ mới</div>
    <div style={{ position: "absolute", left: 40, top: 540, ...txt(130, C.sea) }}>300.000</div>
    <div style={{ position: "absolute", right: 50, top: 220, width: 400, height: 400, borderRadius: 200, overflow: "hidden", border: `12px solid ${C.sand}`, boxShadow: "0 20px 60px rgba(0,0,0,.7)" }}>
      <Img src={staticFile("img/s15-homo-erectus-skull.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.25)" }} />
    </div>
    <div style={{ position: "absolute", right: 16, top: 12, fontFamily, fontWeight: 700, fontSize: 18, color: "#fff", background: "rgba(0,0,0,.6)", padding: "3px 10px", borderRadius: 8 }}>Nền: minh họa AI</div>
    <div style={credit}>Sọ (bản đúc): Jonathan Chen · CC BY 4.0</div>
  </AbsoluteFill>
);

/** B: courtroom scorecard: ĐÚNG / GẦN ĐÚNG / SAI stamps over the globe. */
export const ThumbB: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 70% 50%, #2b2418 0%, #070b10 75%)" }}>
    <div style={{ position: "absolute", right: -160, top: 80, width: 640, height: 640, borderRadius: "50%", overflow: "hidden", boxShadow: "0 0 90px 20px rgba(120,190,255,.35)", opacity: 0.9 }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${staticFile("img/s01-earth-blue-marble.png")})`, backgroundSize: "1280px 640px", backgroundPosition: "-640px 0" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 36% 32%, rgba(255,255,255,.18) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,.9) 100%)" }} />
    </div>
    <div style={{ position: "absolute", left: 40, top: 30, ...txt(70) }}>⚖️ Đưa bài hát</div>
    <div style={{ position: "absolute", left: 40, top: 110, ...txt(96, C.sand) }}>“HAI TRIỆU NĂM”</div>
    <div style={{ position: "absolute", left: 40, top: 225, ...txt(70) }}>ra tòa khoa học</div>
    <div style={{ position: "absolute", left: 50, top: 380 }}><span style={stamp("ĐÚNG", C.ok, 84, -8)}>ĐÚNG</span></div>
    <div style={{ position: "absolute", left: 330, top: 470 }}><span style={stamp("SAI", C.coral, 100, 6)}>SAI</span></div>
    <div style={{ position: "absolute", left: 60, top: 590 }}><span style={stamp("?", C.sand, 70, -3)}>GẦN ĐÚNG?</span></div>
    <div style={credit}>Trái Đất: NASA Blue Marble · Public domain</div>
  </AbsoluteFill>
);
