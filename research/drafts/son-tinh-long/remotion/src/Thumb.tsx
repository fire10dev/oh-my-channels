// Two 1280x720 thumbnail options (rendered with `remotion still`).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, fontFamily } from "./kit";

const txt = (size: number, color = "#fff"): React.CSSProperties => ({ fontFamily, fontWeight: 800, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: `${Math.round(size / 9)}px #0b1418`, paintOrder: "stroke", textShadow: "0 8px 30px rgba(0,0,0,.8)" });
const credit: React.CSSProperties = { position: "absolute", right: 14, bottom: 8, fontFamily, fontSize: 14, color: "rgba(255,255,255,.85)", textShadow: "0 1px 3px #000" };
const stamp = (col: string, size: number, rot: number): React.CSSProperties => ({ display: "inline-block", fontFamily, fontWeight: 800, fontSize: size, color: col, border: `${Math.round(size / 10)}px solid ${col}`, borderRadius: size * 0.2, padding: `0 ${Math.round(size * 0.25)}px`, background: "rgba(5,10,16,.85)", transform: `rotate(${rot}deg)`, boxShadow: "0 10px 40px rgba(0,0,0,.7)", lineHeight: 1.1, whiteSpace: "nowrap" });

/** A: Ba Vì skyline + "SƠN TINH vs THỦY TINH ra tòa" + 3 stamps. */
export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink }}>
    <Img src={staticFile("img/bavi-sky.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.62) saturate(1.2)" }} />
    <div style={{ position: "absolute", left: 40, top: 30, ...txt(64) }}>⚖️ Đưa truyền thuyết ra tòa</div>
    <div style={{ position: "absolute", left: 40, top: 115, ...txt(120, C.sand) }}>SƠN TINH</div>
    <div style={{ position: "absolute", left: 60, top: 235, ...txt(64) }}>vs</div>
    <div style={{ position: "absolute", left: 40, top: 300, ...txt(120, C.sea) }}>THỦY TINH</div>
    <div style={{ position: "absolute", left: 60, top: 470 }}><span style={stamp(C.ok, 72, -8)}>ĐÚNG</span></div>
    <div style={{ position: "absolute", left: 320, top: 520 }}><span style={stamp(C.coral, 88, 6)}>SAI</span></div>
    <div style={{ position: "absolute", left: 600, top: 470 }}><span style={stamp(C.sand, 56, -4)}>ĐÚNG MỘT NỬA</span></div>
    <div style={credit}>Ảnh: Quangnlnhe182394 · CC0</div>
  </AbsoluteFill>
);

const px = (lat: number, lon: number) => ({ x: (lon - 101.8) * 112.94, y: (24 - lat) * 117.44 });
const SEA = "540,300 470,318 440,334 405,328 392,350 418,372 428,402 450,432 468,472 520,474 600,410 640,360 620,300";

/** B: map with the ancient sea reaching Hà Nội + "Thủy Tinh từng THẮNG?". */
export const ThumbB: React.FC = () => {
  const k = 2.2, x0 = 300, y0 = 180;
  const hn = px(21.03, 105.85);
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfe6ee", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 1280 - 620 - (x0 * k) + 40, top: -y0 * k, width: 960, height: 1879, transform: `scale(${k})`, transformOrigin: "0 0" }}>
        <Img src={staticFile("img/vn-relief.jpg")} style={{ width: 960, height: 1879 }} />
        <svg width={960} height={1879} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points={SEA} fill="rgba(31,150,214,.65)" stroke="#fff" strokeWidth={2} strokeDasharray="6 4" />
          <circle cx={hn.x} cy={hn.y} r={7} fill={C.coral} stroke="#fff" strokeWidth={3} />
        </svg>
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(5,10,16,.92) 0%, rgba(5,10,16,.75) 45%, rgba(5,10,16,0) 70%)" }} />
      <div style={{ position: "absolute", left: 40, top: 40, ...txt(76) }}>Biển từng tràn</div>
      <div style={{ position: "absolute", left: 40, top: 125, ...txt(76) }}>tới tận</div>
      <div style={{ position: "absolute", left: 40, top: 210, ...txt(130, C.sea) }}>HÀ NỘI?</div>
      <div style={{ position: "absolute", left: 40, top: 380, ...txt(56, C.sand) }}>Sơn Tinh – Thủy Tinh</div>
      <div style={{ position: "absolute", left: 40, top: 445, ...txt(56) }}>ra tòa khoa học ⚖️</div>
      <div style={{ position: "absolute", left: 60, top: 560 }}><span style={stamp(C.ok, 80, -7)}>ĐÚNG</span></div>
      <div style={{ position: "absolute", right: 16, top: 12, fontFamily, fontWeight: 700, fontSize: 18, color: C.ink, background: "rgba(255,255,255,.75)", padding: "3px 10px", borderRadius: 8 }}>Minh họa · bờ biển cổ ~8.000 năm trước</div>
      <div style={credit}>Bản đồ: Uwe Dedering · CC BY-SA 3.0</div>
    </AbsoluteFill>
  );
};
