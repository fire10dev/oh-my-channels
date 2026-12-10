// Two thumbnail options (designed at 1920x1080, rendered as stills at scale 2/3 -> 1280x720).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { K, fontFamily } from "./kit";

const big = { fontFamily, fontWeight: 800, lineHeight: 0.98, WebkitTextStroke: "6px rgba(0,0,0,.55)", paintOrder: "stroke fill", textShadow: "0 10px 40px rgba(0,0,0,.9)" } as const;
const Cut: React.FC<{ src: string; rect: number[]; box: number[]; rot?: number; ring?: string }> = ({ src, rect, box, rot = 0, ring = K.bone }) => {
  const [x, y, w, h] = rect, [L, T, W, H] = box, s = Math.max(W / w, H / h);
  return (
    <div style={{ position: "absolute", left: L, top: T, width: W, height: H, overflow: "hidden", borderRadius: 26, boxShadow: `0 0 0 10px ${ring}, 0 30px 80px rgba(0,0,0,.8)`, transform: `rotate(${rot}deg)`, background: "#000" }}>
      <Img src={staticFile(src)} style={{ position: "absolute", maxWidth: "none", transformOrigin: "0 0", transform: `translate(${W / 2 - (x + w / 2) * s}px, ${H / 2 - (y + h / 2) * s}px) scale(${s})` }} />
    </div>
  );
};

/** A: skull + tiny weapon, question headline. */
export const ThumbA: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0c0f" }}>
    <Img src={staticFile("img/ta7.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.38) saturate(.8)" }} />
    <Cut src="img/paper-fig2.jpg" rect={[240, 4, 176, 182]} box={[1020, 60, 700, 720]} rot={3} />
    <Cut src="img/paper-fig6.jpg" rect={[462, 262, 86, 146]} box={[1500, 640, 250, 390]} rot={-7} ring={K.red} />
    <div style={{ position: "absolute", left: 70, top: 90, ...big, fontSize: 250, color: K.gold }}>12.000<br />NĂM</div>
    <div style={{ position: "absolute", left: 70, top: 620, ...big, fontSize: 140, color: "#fff" }}>AI BẮN ÔNG?</div>
    <div style={{ position: "absolute", left: 76, top: 850, fontFamily, fontWeight: 800, fontSize: 76, color: "#fff", background: K.red, padding: "10px 34px", borderRadius: 18, transform: "rotate(-3deg)" }}>VỤ ÁN TRÀNG AN</div>
  </AbsoluteFill>
);

/** B: evidence-board look, weapon as the hero. */
export const ThumbB: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 70% 45%, #3a2226, #08090b 75%)" }}>
    <Cut src="img/paper-fig6.jpg" rect={[462, 262, 86, 146]} box={[1160, 80, 560, 900]} rot={4} ring={K.red} />
    <Cut src="img/paper-fig6.jpg" rect={[25, 100, 220, 170]} box={[640, 560, 520, 400]} rot={-5} />
    <div style={{ position: "absolute", left: 70, top: 70, fontFamily, fontWeight: 800, fontSize: 70, color: "#fff", background: K.red, padding: "8px 30px", borderRadius: 16 }}>HỒ SƠ TRÀNG AN</div>
    <div style={{ position: "absolute", left: 70, top: 220, ...big, fontSize: 190, color: "#fff" }}>HUNG KHÍ<br /><span style={{ color: K.gold }}>18 MM</span></div>
    <div style={{ position: "absolute", left: 70, top: 660, ...big, fontSize: 96, color: K.bone, WebkitTextStroke: "0" }}>12.000 năm<br />chưa phá án</div>
  </AbsoluteFill>
);
