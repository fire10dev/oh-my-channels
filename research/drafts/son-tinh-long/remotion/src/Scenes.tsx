// Long "Phiên tòa khoa học: Sơn Tinh – Thủy Tinh" — 47 narration scenes, 5 lời khai + phán quyết. Diagrams carry "Sơ đồ", drawn overlays "Minh họa".
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Scene, ph } from "./engine";
import { C, Chip, Credit, FadeIn, Headline, Night, Panel, Photo, PhotoCard, clamp, fade, fontFamily, usePop } from "./kit";

const CR = {
  baviSky: "Ảnh: Quangnlnhe182394 · CC0",
  baviPeak: "Ảnh: Bem photography · CC BY 2.0",
  baviFog: "Ảnh: Tycho (shansov.net) · CC BY-SA 3.0",
  river: "Ảnh: Vyacheslav Argenberg · CC BY 4.0",
  longbien: "Ảnh: David McKelvey · CC BY 2.0",
  dike: "Ảnh: Newone (vi.wikipedia) · Public domain",
  dikeRoad: "Ảnh: Bacthai20 · CC0",
  iss: "Ảnh: NASA JSC (Trạm ISS) · Public domain",
  elephant: "Ảnh: Daderot · CC0",
  tusker: "Ảnh: Timothy A. Gonsalves · CC BY-SA 4.0",
  fowl: "Ảnh: Lip Kee · CC BY-SA 2.0",
  horse: "Ảnh: Opittman · CC0",
  ngoclu: "Ảnh: VuThiAnh · Public domain",
  prague: "Ảnh: Zde · CC BY-SA 3.0",
  relief: "Bản đồ nền: Uwe Dedering · CC BY-SA 3.0",
};
const IMG = {
  baviSky: "img/bavi-sky.jpg", baviPeak: "img/bavi-peak.jpg", baviFog: "img/bavi-fog.jpg", river: "img/river-pano.jpg", longbien: "img/longbien.jpg",
  dike: "img/dike-hong.jpg", dikeRoad: "img/dike-road.jpg", iss: "img/iss-vn.jpg", iss2: "img/iss-vn2.jpg", elephant: "img/elephant.jpg", tusker: "img/tusker.jpg",
  fowl: "img/junglefowl.jpg", horse: "img/horse.jpg", ngoclu: "img/drum-ngoclu.jpg", prague: "img/drum-prague.jpg", relief: "img/vn-relief.jpg",
};

// ───────────── building blocks ─────────────
const Big: React.FC<{ at: number; top: number; left?: number; right?: number; value: string; note?: string; color?: string; size?: number; plate?: boolean }> = ({ at, top, left, right, value, note, color = C.sand, size = 170, plate }) => {
  const p = usePop(at, 11);
  const center = left === undefined && right === undefined;
  return (
    <div style={{ position: "absolute", top, left: center ? 0 : left, right: center ? 0 : right, fontFamily, textAlign: center ? "center" : left === undefined ? "right" : "left", opacity: p, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: center ? "center" : left === undefined ? "right center" : "left center", textShadow: "0 6px 30px rgba(0,0,0,.9)" }}>
      <div style={plate ? { display: "inline-block", background: "rgba(5,10,16,.7)", borderRadius: 26, padding: "10px 34px 16px" } : undefined}>
        <div style={{ fontSize: size, fontWeight: 800, color, lineHeight: 1.02 }}>{value}</div>
        {note && <div style={{ fontSize: Math.max(34, size * 0.25), fontWeight: 700, color: "#fff", marginTop: 8 }}>{note}</div>}
      </div>
    </div>
  );
};
const DiagTag: React.FC<{ text: string; dark?: boolean }> = ({ text, dark }) => (
  <div style={{ position: "absolute", right: 36, top: 26, fontFamily, fontWeight: 700, fontSize: 22, color: dark ? "rgba(11,20,24,.75)" : "rgba(255,255,255,.85)", textShadow: dark ? undefined : "0 1px 5px #000" }}>{text}</div>
);
const Paper: React.FC = () => <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #fdf8ee 0%, #efe4cc 100%)" }} />;

type Verdict = "ĐÚNG" | "ĐÚNG MỘT NỬA" | "SAI";
const VC: Record<Verdict, string> = { "ĐÚNG": C.ok, "ĐÚNG MỘT NỬA": C.sand, "SAI": C.coral };
const VD: Record<Verdict, string> = { "ĐÚNG": "#1f8a4c", "ĐÚNG MỘT NỬA": "#a87b00", "SAI": "#d0392b" };
/** Rubber stamp that slams in (scale 2.2 → 1 + shake). */
const Stamp: React.FC<{ at: number; v: Verdict; top?: number; cx?: number; size?: number; rot?: number }> = ({ at, v, top = 330, cx = 960, size = 130, rot = -6 }) => {
  const f = useCurrentFrame();
  const p = usePop(at, 9);
  const shake = f >= at + 4 && f < at + 12 ? Math.sin((f - at) * 2.5) * (12 - (f - at)) : 0;
  return (
    <div style={{ position: "absolute", top, left: cx - 800, width: 1600, textAlign: "center", opacity: Math.min(1, p * 1.6), transform: `translateX(${shake}px) scale(${2.2 - 1.2 * Math.min(p, 1.05)}) rotate(${rot}deg)` }}>
      <span style={{ display: "inline-block", fontFamily, fontWeight: 800, fontSize: size, color: VC[v], border: `${Math.round(size / 11)}px solid ${VC[v]}`, borderRadius: size * 0.2, padding: `${Math.round(size * 0.06)}px ${Math.round(size * 0.3)}px`, background: "rgba(5,10,16,.8)", letterSpacing: 4, lineHeight: 1.05, boxShadow: "0 16px 50px rgba(0,0,0,.6)", whiteSpace: "nowrap" }}>{v}</span>
    </div>
  );
};
const Session: React.FC<{ n: number; title: string }> = ({ n, title }) => {
  const p = usePop(2, 12);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
      <div style={{ display: "inline-block", fontSize: 44, fontWeight: 800, color: C.ink, background: C.sand, padding: "6px 30px", borderRadius: 999, letterSpacing: 4 }}>⚖️ LỜI KHAI {n}/5</div>
      <div style={{ fontSize: 92, fontWeight: 800, color: "#fff", marginTop: 14, textShadow: "0 6px 24px rgba(0,0,0,.9)" }}>{title}</div>
    </div>
  );
};
const Claim: React.FC<{ at: number; text: string; top?: number }> = ({ at, text, top = 430 }) => (
  <Panel at={at} box={[260, top, 1400, 290]} pad={36}>
    <div style={{ fontSize: 30, fontWeight: 700, color: "#7a6a4a" }}>📜 Truyền thuyết khai…</div>
    <div style={{ fontSize: 58, fontWeight: 800, marginTop: 14, lineHeight: 1.15 }}>“{text}”</div>
  </Panel>
);
/** Dark courtroom: red vignette pulsing like a heartbeat (~72 bpm). */
const Court: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const f = useCurrentFrame();
  const beat = (f % 25) / 25;
  const pulse = (Math.exp(-beat * 9) + (beat > 0.22 ? 0.6 * Math.exp(-(beat - 0.22) * 9) : 0)) * k;
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #3a1d1a 0%, #120a0a 60%, #050304 100%)" }} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: 120 + i * 280, width: 26, background: "linear-gradient(rgba(255,255,255,.05), rgba(255,255,255,0))" }} />)}
      <AbsoluteFill style={{ boxShadow: `inset 0 0 ${260 + 120 * pulse}px rgba(200,20,20,${0.35 + 0.3 * pulse})` }} />
    </>
  );
};
const FlipLight: React.FC<{ d?: number; out?: boolean }> = ({ d = 0, out }) => {
  const f = useCurrentFrame();
  const a = out ? interpolate(f, [d - 12, d], [0, 0.85], clamp) : interpolate(f, [0, 14], [0.85, 0], clamp);
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(255,236,200,${a}) 0%, rgba(255,214,150,${a * 0.8}) 70%)` }} />;
};
const Gavel: React.FC<{ at: number; x?: number; y?: number }> = ({ at, x = 1500, y = 560 }) => {
  const f = useCurrentFrame();
  const r = interpolate(f, [at - 10, at], [-55, 0], clamp);
  const flash = interpolate(f, [at, at + 6], [0.35, 0], clamp);
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, fontSize: 230, transformOrigin: "85% 85%", transform: `rotate(${r}deg)`, opacity: fade(f, at - 12, 4) }}>🔨</div>
      <AbsoluteFill style={{ background: `rgba(255,240,220,${flash})` }} />
    </>
  );
};
const Shake: React.FC<{ hits: number[]; children: React.ReactNode }> = ({ hits, children }) => {
  const f = useCurrentFrame();
  const h = hits.find((a) => f >= a && f < a + 10);
  const s = h === undefined ? 0 : Math.sin((f - h) * 3) * (10 - (f - h)) * 1.4;
  return <AbsoluteFill style={{ transform: `translate(${s}px, ${s * 0.4}px)` }}>{children}</AbsoluteFill>;
};
const RedSeal: React.FC<{ at: number; text: string; top: number; left: number; rot?: number; size?: number }> = ({ at, text, top, left, rot = -8, size = 38 }) => {
  const p = usePop(at, 9);
  return <div style={{ position: "absolute", top, left, opacity: Math.min(1, p * 1.6), transform: `scale(${2 - Math.min(p, 1.05)}) rotate(${rot}deg)`, fontFamily, fontWeight: 800, fontSize: size, color: "#d62a1e", border: "6px solid #d62a1e", borderRadius: 14, padding: "2px 16px", letterSpacing: 2, background: "rgba(255,245,235,.75)", whiteSpace: "nowrap" }}>{text}</div>;
};
/** One line in a panel list that fades in at `at`. */
const Line: React.FC<{ at: number; size?: number; color?: string; children: React.ReactNode }> = ({ at, size = 46, color, children }) => {
  const f = useCurrentFrame();
  const o = fade(f, at, 6);
  return <div style={{ fontSize: size, fontWeight: 800, margin: "12px 0", color, opacity: o, transform: `translateX(${(1 - o) * -20}px)` }}>{children}</div>;
};

// ── Relief map of Vietnam (source 960×1879, equirectangular 101.8–110.3°E, 24–8°N) ──
const px = (lat: number, lon: number) => ({ x: (lon - 101.8) * 112.94, y: (24 - lat) * 117.44 });
/** Holocene highstand (~8–6 ka) flooded delta, rough outline in source px — illustration only. */
const SEA = "540,300 470,318 440,334 405,328 392,350 418,372 428,402 450,432 468,472 520,474 600,410 640,360 620,300";
type Crop = [number, number, number, number];
const NORTH: Crop = [160, 100, 800, 450];
const ReliefMap: React.FC<{ d: number; crop?: Crop; box?: [number, number, number, number]; z0?: number; z1?: number; sea?: number; children?: (P: (lat: number, lon: number) => { x: number; y: number }) => React.ReactNode }> = ({ d, crop = NORTH, box = [0, 0, 1920, 1080], z0 = 1, z1 = 1.06, sea = 0, children }) => {
  const f = useCurrentFrame();
  const [x0, y0, w, h] = crop;
  const [L, T0, W, H] = box;
  const k = Math.max(W / w, H / h);
  const ox = (W - w * k) / 2, oy = (H - h * k) / 2;
  const z = interpolate(f, [0, d], [z0, z1], clamp);
  const P = (lat: number, lon: number) => { const q = px(lat, lon); return { x: ox + (q.x - x0) * k, y: oy + (q.y - y0) * k }; };
  return (
    <div style={{ position: "absolute", left: L, top: T0, width: W, height: H, overflow: "hidden", background: "#cfe6ee" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${z})` }}>
        <div style={{ position: "absolute", left: ox - x0 * k, top: oy - y0 * k, width: 960, height: 1879, transform: `scale(${k})`, transformOrigin: "0 0" }}>
          <Img src={staticFile(IMG.relief)} style={{ width: 960, height: 1879 }} />
          {sea > 0 && (
            <svg width={960} height={1879} style={{ position: "absolute", left: 0, top: 0 }}>
              <polygon points={SEA} fill={`rgba(31,150,214,${0.6 * sea})`} stroke={`rgba(255,255,255,${0.9 * sea})`} strokeWidth={2} strokeDasharray="6 4" />
            </svg>
          )}
        </div>
        {children?.(P)}
      </div>
    </div>
  );
};
const Pin: React.FC<{ at: number; x: number; y: number; label: string; color?: string; size?: number; below?: boolean; flip?: boolean }> = ({ at, x, y, label, color = C.coral, size = 40, below, flip }) => {
  const f = useCurrentFrame();
  const p = usePop(at, 10);
  const ring = ((((f - at) % 30) + 30) % 30) / 30;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: p }}>
      <div style={{ position: "absolute", left: -12 - ring * 30, top: -12 - ring * 30, width: 24 + ring * 60, height: 24 + ring * 60, borderRadius: "50%", border: `4px solid ${color}`, opacity: 1 - ring }} />
      <div style={{ position: "absolute", left: -11, top: -11, width: 22, height: 22, borderRadius: "50%", background: color, border: "4px solid #fff" }} />
      <div style={{ position: "absolute", left: flip ? undefined : 24, right: flip ? 24 : undefined, top: below ? 16 : -62, whiteSpace: "nowrap", fontFamily, fontWeight: 800, fontSize: size, color: "#fff", textShadow: "0 3px 10px #000, 0 0 4px #000" }}>{label}</div>
    </div>
  );
};
const HN = { lat: 21.03, lon: 105.85 }, KS = { lat: 20.0, lon: 106.1 };

// ───────────── Hook: phiên tòa giả nghiêm (S1–S3) → lật sang vui (S4) ─────────────
const S1: Scene = () => {
  const hit1 = ph(1, 1) - 2, hit2 = ph(1, 3) - 2;
  return (
    <Shake hits={[hit1, hit2]}>
      <Court />
      <Headline at={ph(1, 0)} top={150} size={58} color="#e9d3b0">⚖️ TÒA KHOA HỌC</Headline>
      <Headline at={ph(1, 1)} top={235} size={44} color="#c9a77a">PHIÊN ĐẶC BIỆT</Headline>
      <Gavel at={hit1} />
      <FadeIn at={ph(1, 2)} len={6}>
        <div style={{ position: "absolute", top: 390, left: 0, right: 0, textAlign: "center", fontFamily }}>
          <div style={{ display: "inline-block", border: "4px solid #e9d3b0", borderRadius: 18, padding: "18px 60px", background: "rgba(0,0,0,.55)" }}>
            <div style={{ fontSize: 46, fontWeight: 800, color: "#c9a77a", letterSpacing: 8 }}>BỊ CÁO</div>
            <div style={{ fontSize: 104, fontWeight: 800, color: "#fff", opacity: fade(useCurrentFrame(), hit2, 4) }}>⛰️ SƠN TINH · THỦY TINH 🌊</div>
            <div style={{ fontSize: 36, fontWeight: 700, color: "#c9a77a", opacity: fade(useCurrentFrame(), hit2 + 8, 6) }}>(truyền thuyết)</div>
          </div>
        </div>
      </FadeIn>
    </Shake>
  );
};

const S2: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const t3 = ph(2, 3);
  return (
    <Shake hits={[ph(2, 1), ph(2, 4)]}>
      <Court k={1.2} />
      <Panel at={0} box={[110, 200, 760, 460]} pad={40}>
        <div style={{ fontSize: 50, fontWeight: 800, textAlign: "center", letterSpacing: 6, color: "#5a1a12" }}>📁 HỒ SƠ VỤ ÁN</div>
        <div style={{ fontSize: 30, fontWeight: 700, textAlign: "center", color: "#7a6a4a", marginBottom: 30 }}>theo lời truyền thuyết</div>
        <Line at={ph(2, 1)} size={52}>🌊 Thủy Tinh: năm nào cũng</Line>
        <Line at={ph(2, 1)} size={90} color="#d0392b">THUA</Line>
      </Panel>
      <RedSeal at={ph(2, 1) + 6} text="ĐÃ GHI SỔ" top={540} left={520} size={40} />
      <Headline at={ph(2, 2)} top={130} left={960} right={80} size={40} color="#e9d3b0">🪨 lời khai của địa chất</Headline>
      <FadeIn at={t3} len={8}>
        <div style={{ position: "absolute", left: 1000, top: 210, width: 820, height: 520, borderRadius: 22, overflow: "hidden", border: "5px solid #e9d3b0", boxShadow: "0 20px 60px rgba(0,0,0,.7)" }}>
          <ReliefMap d={d} box={[0, 0, 820, 520]} sea={interpolate(f, [ph(2, 4), ph(2, 4) + 20], [0, 1], clamp)}>
            {(P) => <Pin at={ph(2, 4) + 6} {...P(HN.lat, HN.lon)} label="Hà Nội" size={30} />}
          </ReliefMap>
          <div style={{ position: "absolute", left: 10, bottom: 8, fontFamily, fontSize: 18, fontWeight: 700, color: C.ink }}>Minh họa · {CR.relief}</div>
        </div>
      </FadeIn>
      <Chip at={ph(2, 4)} top={770} left={1060} color={C.sea} size={46}>🌊 biển tới tận Hà Nội</Chip>
    </Shake>
  );
};

const S3: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const t = ph(3, 2);
  const roll = f < t ? "??" : f < t + 24 ? String(Math.floor((Math.sin(f * 1.7) * 0.5 + 0.5) * 100)) : "?";
  return (
    <Shake hits={[ph(3, 1), t]}>
      <Court k={1.4} />
      <Headline at={ph(3, 0)} top={150} size={60} color="#e9d3b0">Truyền thuyết khai thật…</Headline>
      <Panel at={ph(3, 1)} box={[560, 300, 800, 400]} pad={30}>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#7a6a4a", textAlign: "center" }}>được bao nhiêu phần?</div>
        <div style={{ fontSize: 230, fontWeight: 800, color: "#5a1a12", textAlign: "center", lineHeight: 1.1 }}>{roll}%</div>
      </Panel>
      <FlipLight d={d} out />
    </Shake>
  );
};

const S4: Scene = ({ d }) => (
  <>
    <Photo src={IMG.baviSky} d={d} credit={CR.baviSky} note="Hà Nội, phía xa là núi Ba Vì" dim={0.3} from={{ scale: 1.08 }} to={{ scale: 1.16 }} />
    <Big at={0} top={140} value="…bình tĩnh 😄" size={120} color={C.paper} />
    <Chip at={ph(4, 1)} top={330} left={560} color={C.sand} size={46}>⚖️ tòa này xử cho vui thôi</Chip>
    <Headline at={ph(4, 2)} top={470} size={64} pill="rgba(5,10,16,.7)">⛰️ thần núi & 🌊 thần nước</Headline>
    <Chip at={ph(4, 3)} top={620} left={660} color={C.ok} size={50}>✅ vẫn được tại ngoại</Chip>
    <FlipLight />
  </>
);

const S5: Scene = ({ d }) => (
  <>
    <Photo src={IMG.ngoclu} d={d} credit={CR.ngoclu} note="Mặt trống đồng Ngọc Lũ (văn hóa Đông Sơn)" dim={0.55} />
    <Panel at={0} box={[300, 120, 1320, 700]} pad={40}>
      <div style={{ fontSize: 46, fontWeight: 800, color: "#5a1a12", marginBottom: 8 }}>📁 Tóm tắt vụ án</div>
      <Line at={ph(5, 1)}>👑 Vua Hùng thứ 18 kén rể cho Mỵ Nương</Line>
      <Line at={ph(5, 2)}>⛰️ Sơn Tinh mang sính lễ đến trước</Line>
      <Line at={ph(5, 3)} color={VD["ĐÚNG"]}>💍 → cưới được vợ</Line>
      <Line at={ph(5, 4)}>🌊 Thủy Tinh đến sau</Line>
      <Line at={ph(5, 5)} color={VD.SAI}>😡 → dâng nước đánh nhau</Line>
      <Line at={ph(5, 6)}>🔁 …và năm nào cũng đánh lại</Line>
    </Panel>
  </>
);

const S6: Scene = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Night a="#2b2418" b="#0b1418" />
      <Headline at={0} top={130} size={70}>Vụ án tách thành 5 lời khai</Headline>
      {[1, 2, 3, 4, 5].map((n) => (
        <div key={n} style={{ position: "absolute", top: 280, left: 260 + (n - 1) * 290, width: 230, height: 140, borderRadius: 20, background: C.paper, fontFamily, fontWeight: 800, fontSize: 70, color: C.ink, textAlign: "center", lineHeight: "140px", opacity: fade(f, 4 + n * 4), boxShadow: "0 10px 30px rgba(0,0,0,.5)" }}>📜{n}</div>
      ))}
      <Stamp at={ph(6, 2)} v="ĐÚNG" top={560} cx={400} size={100} rot={-8} />
      <Stamp at={ph(6, 3)} v="SAI" top={560} cx={850} size={100} rot={5} />
      <Stamp at={ph(6, 4)} v="ĐÚNG MỘT NỬA" top={560} cx={1430} size={90} rot={-4} />
    </>
  );
};

// ───────────── Lời khai 1: năm nào cũng dâng nước ─────────────
const S7: Scene = ({ d }) => (
  <>
    <Photo src={IMG.river} d={d} credit={CR.river} note="Sông Hồng nhìn từ cầu Long Biên" dim={0.45} />
    <Session n={1} title="Năm nào cũng dâng nước" />
    <Claim at={ph(7, 1)} text="Năm nào Thủy Tinh cũng dâng nước đánh Sơn Tinh." />
  </>
);

const S8: Scene = () => {
  const f = useCurrentFrame();
  const H = 450;
  const bar = (at: number, v: number, x: number, label: string, col: string) => {
    const h = interpolate(f, [at, at + 20], [0, (v / 9246) * H], clamp);
    return (
      <div style={{ position: "absolute", left: x, bottom: 220, width: 260, fontFamily, textAlign: "center" }}>
        <div style={{ fontSize: 56, fontWeight: 800, color: col, opacity: fade(f, at + 10) }}>{v >= 9000 ? "> 9.000" : "~900"}</div>
        <div style={{ height: h, background: col, borderRadius: "14px 14px 0 0" }} />
        <div style={{ fontSize: 46, fontWeight: 800, color: C.ink, marginTop: 10 }}>{label}</div>
      </div>
    );
  };
  return (
    <>
      <Paper />
      <Headline at={0} top={100} size={60} color={C.ink}>👤 Nhân chứng số 1: <span style={{ color: "#b4442a" }}>sông Hồng</span></Headline>
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily, fontSize: 36, fontWeight: 700, color: "#7a6a4a", opacity: fade(f, ph(8, 3)) }}>lượng nước chảy qua mỗi giây (m³/s)</div>
      {bar(ph(8, 2), 914, 560, "Tháng 3", C.sea)}
      {bar(ph(8, 4), 9246, 1100, "Tháng 8", "#b4442a")}
      <Big at={ph(8, 6)} top={330} left={1420} value="×10" color={C.coral} size={160} />
      <DiagTag text="Sơ đồ · số liệu: Wikipedia “Sông Hồng”" dark />
    </>
  );
};

const S9: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const t = ph(9, 5);
  const w = interpolate(f, [t, t + 20], [0, 49], clamp);
  return (
    <>
      <Photo src={IMG.iss2} d={d} credit={CR.iss} note="Ảnh chụp từ trạm ISS: bờ biển Việt Nam" dim={0.5} />
      <Headline at={0} top={120} size={66}>Nước ấy từ đâu ra? 🌧️</Headline>
      <Chip at={ph(9, 2)} top={250} left={300} color={C.sea} size={44}>🌬️ gió mùa tây nam</Chip>
      <Chip at={ph(9, 2) + 8} top={250} left={820} color={C.coral} size={44}>🌀 bão</Chip>
      <Chip at={ph(9, 3)} top={250} left={1080} color={C.paper} size={44}>💧 hơi ẩm từ biển vào</Chip>
      <Big at={ph(9, 4)} top={380} value="~1.600 mm" note="mưa mỗi năm ở Hà Nội" size={130} plate />
      <div style={{ position: "absolute", left: 260, right: 260, top: 720, height: 70, borderRadius: 18, background: "rgba(253,248,238,.25)", overflow: "hidden", opacity: fade(f, ph(9, 5)) }}>
        <div style={{ width: `${w}%`, height: "100%", background: C.sea, display: "flex", alignItems: "center", justifyContent: "center", fontFamily, fontWeight: 800, fontSize: 38, color: C.ink }}>{w > 40 ? "tháng 6–7–8: ~49%" : ""}</div>
      </div>
      <div style={{ position: "absolute", left: 260, right: 260, top: 800, textAlign: "right", fontFamily, fontWeight: 700, fontSize: 30, color: "#fff", opacity: fade(f, t + 20), textShadow: "0 2px 8px #000" }}>9 tháng còn lại: ~51%</div>
    </>
  );
};

const S10: Scene = ({ d }) => (
  <>
    <Photo src={IMG.river} d={d} credit={CR.river} dim={0.5} from={{ scale: 1.15, x: -3 }} to={{ scale: 1.25, x: 2 }} />
    <Big at={ph(10, 1)} top={220} value="26 trận lũ lớn" note="ở đồng bằng sông Hồng, từ năm 1901" size={140} plate />
    <Chip at={ph(10, 2)} top={620} left={680} color={C.coral} size={56}>📅 phần lớn: tháng 8</Chip>
  </>
);

const S11: Scene = ({ d }) => (
  <>
    <Photo src={IMG.river} d={d} credit={CR.river} dim={0.65} />
    <Stamp at={ph(11, 1)} v="ĐÚNG" top={160} size={170} />
    <Headline at={ph(11, 2)} top={520} size={58} pill="rgba(5,10,16,.72)">📅 Thủy Tinh có lịch làm việc: tháng 6 → tháng 8</Headline>
    <Chip at={ph(11, 3)} top={680} left={560} color={C.sand} size={50}>⏰ đúng giờ hơn dân văn phòng</Chip>
  </>
);

// ───────────── Lời khai 2: bốc đồi dời núi ─────────────
const S12: Scene = ({ d }) => (
  <>
    <Photo src={IMG.baviPeak} d={d} credit={CR.baviPeak} note="Đỉnh Ba Vì trên biển mây" dim={0.45} />
    <Session n={2} title="Bốc đồi, dời núi" />
    <Claim at={ph(12, 1)} text="Sơn Tinh bốc từng quả đồi, dời từng dãy núi, dựng thành lũy chặn nước." />
  </>
);

const S13: Scene = ({ d }) => (
  <>
    <Photo src={IMG.dike} d={d} credit={CR.dike} note="Đê sông Hồng, đoạn gần chợ Bồ Đề (Hà Nội)" dim={0.3} pos="center 60%" />
    <Headline at={ph(13, 0)} top={150} size={60} pill="rgba(5,10,16,.7)">Ngoài đời, thành lũy ấy có thật</Headline>
    <Big at={ph(13, 3)} top={380} value="ĐÊ" size={300} plate />
  </>
);

/** Dike timeline: 1108 → 1248 → nay; `upto` = how many nodes are shown. */
const NODES = [
  { y: "1108", who: "thời Lý", what: "đê Cơ Xá giữ kinh thành Thăng Long" },
  { y: "1248", who: "nhà Trần", what: "đê hai bên sông Hồng, đầu nguồn → biển" },
  { y: "nay", who: "hệ thống đê sông Hồng", what: "dài ~1.314 km" },
];
const DikeLine: React.FC<{ upto: number; at: number[] }> = ({ upto, at }) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", left: 200, right: 200, top: 520, height: 10, background: "rgba(253,248,238,.5)", borderRadius: 5 }} />
      {NODES.slice(0, upto).map((n, i) => {
        const a = at[i] ?? 0;
        const cur = i === upto - 1;
        return (
          <div key={n.y} style={{ position: "absolute", left: 220 + i * 540, top: 300, width: 440, fontFamily, opacity: cur ? fade(f, a, 8) : 0.55 }}>
            <div style={{ fontSize: cur ? 110 : 80, fontWeight: 800, color: C.sand, textShadow: "0 4px 20px #000" }}>{n.y}</div>
            <div style={{ position: "absolute", top: 205, left: 20, width: 40, height: 40, borderRadius: 20, background: C.sand, border: "6px solid #fff" }} />
            <div style={{ marginTop: 90, fontSize: 40, fontWeight: 800, color: "#fff", textShadow: "0 3px 12px #000" }}>{n.who}</div>
            <div style={{ fontSize: 32, fontWeight: 700, color: "#fff", textShadow: "0 3px 12px #000" }}>{n.what}</div>
          </div>
        );
      })}
    </>
  );
};
const DikeBg: React.FC<{ d: number }> = ({ d }) => <Photo src={IMG.dikeRoad} d={d} credit={CR.dikeRoad} note="Ảnh minh họa: đường đê sông Cầu (Thái Nguyên)" dim={0.7} />;
const S14: Scene = ({ d }) => (
  <>
    <DikeBg d={d} />
    <DikeLine upto={1} at={[0]} />
    <Chip at={ph(14, 2)} top={160} left={220} color={C.sand} size={44}>📜 con đê đầu tiên sử chép lại</Chip>
    <Chip at={ph(14, 3)} top={160} left={940} color={C.paper} size={44}>🏯 giữ Thăng Long</Chip>
  </>
);
const S15: Scene = ({ d }) => (
  <>
    <DikeBg d={d} />
    <DikeLine upto={2} at={[0, 0]} />
    <Chip at={ph(15, 3)} top={160} left={760} color={C.sand} size={44}>🎖️ chức quan chuyên lo việc đê</Chip>
  </>
);
const S16: Scene = ({ d }) => (
  <>
    <DikeBg d={d} />
    <DikeLine upto={3} at={[0, 0, ph(16, 1)]} />
    <Big at={ph(16, 2)} top={130} right={180} value="~1.314 km" size={110} plate />
  </>
);

const S17: Scene = ({ d }) => (
  <>
    <Photo src={IMG.dike} d={d} credit={CR.dike} dim={0.55} from={{ scale: 1.2 }} to={{ scale: 1.08 }} pos="center 70%" />
    <Headline at={0} top={140} size={60} color={C.coral}>⚠️ Một chi tiết sai</Headline>
    <RedSeal at={ph(17, 1)} text="KHÔNG AI BỐC ĐỒI" top={260} left={560} size={70} rot={-5} />
    <Chip at={ph(17, 2)} top={480} left={200} color={C.sand} size={50}>🎋 quang gánh</Chip>
    <Chip at={ph(17, 3)} top={480} left={640} color={C.sand} size={50}>🧺 sọt đất</Chip>
    <Chip at={ph(17, 4)} top={480} left={1000} color={C.paper} size={50}>👥 hàng triệu đôi vai</Chip>
    <Big at={ph(17, 5)} top={640} value="⏳ hàng trăm năm" size={90} />
  </>
);

/** Cross-section: river squeezed between dikes, bed rises, dikes grow. */
const S18: Scene = () => {
  const f = useCurrentFrame();
  const bed = interpolate(f, [ph(18, 2), ph(18, 3) + 30], [0, 70], clamp);
  const dike = interpolate(f, [ph(18, 3), ph(18, 3) + 30], [0, 80], clamp) + interpolate(f, [ph(18, 4), ph(18, 5) + 30], [0, 50], clamp);
  const bed2 = interpolate(f, [ph(18, 4), ph(18, 5) + 30], [0, 45], clamp);
  const g = 820, by = g - 40 - bed - bed2, dh = 240 + dike;
  return (
    <>
      <Paper />
      <Headline at={0} top={110} size={62} color={C.ink}>Đắp đê cũng có cái giá</Headline>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect x={0} y={g} width={1920} height={260} fill="#c9b48a" />
        <polygon points={`380,${g} 520,${g - dh} 600,${g - dh} 700,${g}`} fill="#7a9a4a" />
        <polygon points={`1220,${g} 1320,${g - dh} 1400,${g - dh} 1540,${g}`} fill="#7a9a4a" />
        <rect x={700} y={by} width={520} height={g - by} fill="#b4442a" opacity={0.85} />
        <rect x={700} y={by - 110} width={520} height={110} fill="#c96a3a" opacity={0.55} />
      </svg>
      <Chip at={ph(18, 1)} top={300} left={720} color={C.paper} size={40}>bị kẹp giữa hai bờ đê</Chip>
      <Chip at={ph(18, 2)} top={880} left={740} color={C.sand} size={40}>⬇️ phù sa lắng xuống</Chip>
      <Chip at={ph(18, 3)} top={380} left={140} color={C.ok} size={40}>⬆️ đê cao thêm</Chip>
      <Chip at={ph(18, 4)} top={380} right={120} color={C.coral} size={40}>🏁 chưa có vạch đích</Chip>
      <DiagTag text="Sơ đồ minh họa · không theo tỷ lệ" dark />
    </>
  );
};

const S19: Scene = () => (
  <>
    <Night a="#2b2418" b="#0b1418" />
    <Stamp at={ph(19, 1)} v="ĐÚNG MỘT NỬA" top={130} size={120} />
    <Chip at={ph(19, 2)} top={420} left={360} color={C.ok} size={52}>✅ thành lũy có thật</Chip>
    <Chip at={ph(19, 3)} top={420} left={1000} color={C.coral} size={52}>❌ không phải một người</Chip>
    <Big at={ph(19, 4)} top={600} value="👥 cả một dân tộc cầm quang gánh" size={74} />
  </>
);

// ───────────── Lời khai 3: núi càng dâng càng cao ─────────────
const S20: Scene = ({ d }) => (
  <>
    <Photo src={IMG.baviFog} d={d} credit={CR.baviFog} note="Vườn quốc gia Ba Vì" dim={0.6} />
    <Headline at={0} top={130} size={56}>📋 Tỉ số giữa phiên</Headline>
    <Stamp at={ph(20, 1)} v="ĐÚNG" top={260} cx={620} size={90} rot={-6} />
    <Stamp at={ph(20, 2)} v="ĐÚNG MỘT NỬA" top={260} cx={1280} size={80} rot={4} />
    <Headline at={ph(20, 4)} top={560} size={78} color={C.sand}>…lời khai tiếp: màn khoe của Sơn Tinh ⛰️💪</Headline>
  </>
);

const S21: Scene = ({ d }) => (
  <>
    <Photo src={IMG.baviPeak} d={d} credit={CR.baviPeak} dim={0.45} from={{ scale: 1.05, y: 3 }} to={{ scale: 1.2, y: -3 }} />
    <Session n={3} title="Núi càng dâng càng cao" />
    <Claim at={0} text="Nước dâng bao nhiêu, núi Ba Vì dâng cao bấy nhiêu." />
  </>
);

const S22: Scene = ({ d }) => (
  <>
    <Photo src={IMG.baviFog} d={d} credit={CR.baviFog} note="Vườn quốc gia Ba Vì" dim={0.45} />
    <Headline at={0} top={140} size={64}>Ba Vì già hơn bạn nghĩ 🧓</Headline>
    <Chip at={ph(22, 1)} top={290} left={300} color={C.rock} size={46}>🪨 trong núi có đá ba dan</Chip>
    <Chip at={ph(22, 2)} top={290} left={1000} color={C.coral} size={46}>🌋 = dung nham phun trào</Chip>
    <Big at={ph(22, 3)} top={420} value="~260 triệu năm" size={140} plate />
    <Chip at={ph(22, 4)} top={720} left={640} color={C.sand} size={50}>🦖 trước cả thời khủng long</Chip>
  </>
);

const S23: Scene = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Night a="#1d2a33" b="#0b1418" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: 0.5 }}>
        <polygon points="0,1080 420,600 640,760 960,420 1260,740 1500,560 1920,1080" fill="#3b4a52" />
        <polygon points="900,480 960,420 1020,480 990,470 960,490 930,470" fill="#e8eef2" />
      </svg>
      <Headline at={0} top={130} size={70}>Núi có mọc không? 🤔</Headline>
      <Chip at={ph(23, 1)} top={270} left={560} color={C.ok} size={50}>✅ có</Chip>
      <Chip at={ph(23, 2)} top={270} left={820} color={C.sand} size={50}>🐌 nhưng rất chậm</Chip>
      <Headline at={ph(23, 3)} top={420} size={52} pill="rgba(5,10,16,.7)">🏔️ Himalaya · dãy núi trẻ và khỏe bậc nhất</Headline>
      <Big at={ph(23, 5)} top={560} value="~1 cm / năm" size={140} plate />
      <div style={{ position: "absolute", left: 1500, top: 600, opacity: fade(f, ph(23, 5) + 10), fontFamily, fontWeight: 800, fontSize: 28, color: "#fff" }}>
        <div style={{ width: 38, height: 6, background: C.sand }} />
        <div style={{ marginTop: 6 }}>← 1 cm thật</div>
      </div>
    </>
  );
};

const S24: Scene = ({ d }) => (
  <>
    <Photo src={IMG.river} d={d} credit={CR.river} dim={0.5} from={{ scale: 1.1 }} to={{ scale: 1.22, y: -2 }} />
    <Headline at={0} top={130} size={70}>Còn nước lũ? 🌊</Headline>
    <Chip at={ph(24, 1)} top={270} left={420} color={C.coral} size={48}>📅 tháng 8 / 1971</Chip>
    <Chip at={ph(24, 2)} top={270} left={900} color={C.paper} size={48}>📍 sông Hồng ở Hà Nội</Chip>
    <Big at={ph(24, 3)} top={420} value="4–9 cm" size={170} color={C.sea} plate />
    <Big at={ph(24, 4)} top={680} value="mỗi GIỜ ⏱️" size={90} color={C.coral} />
  </>
);

/** Race: flood (~5 cm/h) vs mountain (~1 cm/year), drawn as two lanes. */
const S25: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const w = interpolate(f, [6, d - 10], [0, 1220], clamp);
  const m = interpolate(f, [6, d - 10], [0, 1220 / 43800], clamp);
  const lane = (y: number, icon: string, x: number, label: string, col: string) => (
    <div style={{ position: "absolute", left: 260, top: y, width: 1400, height: 120, borderBottom: "4px dashed rgba(255,255,255,.35)", fontFamily }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: x + 60, height: 116, background: col, opacity: 0.35, borderRadius: 12 }} />
      <div style={{ position: "absolute", left: x, top: 10, fontSize: 90 }}>{icon}</div>
      <div style={{ position: "absolute", left: -240, top: 34, width: 220, textAlign: "right", fontSize: 34, fontWeight: 800, color: "#fff" }}>{label}</div>
    </div>
  );
  return (
    <>
      <Night a="#1d2a33" b="#0b1418" />
      <div style={{ position: "absolute", left: 1690, top: 260, width: 10, height: 360, background: "repeating-linear-gradient(#fff 0 20px, #111 20px 40px)" }} />
      {lane(280, "🌊", w, "nước lũ ~5 cm/giờ", C.sea)}
      {lane(470, "⛰️", m, "núi ~1 cm/năm", C.rock)}
      <Big at={ph(25, 1)} top={680} value="nhanh hơn ~44.000 lần" size={92} color={C.coral} />
      <Chip at={ph(25, 3)} top={130} left={560} color={C.sand} size={46}>🏁 núi thua từ vạch xuất phát</Chip>
      <DiagTag text="Sơ đồ · tự tính: 5 cm/giờ ≈ 438 m/năm, so với 1 cm/năm" />
    </>
  );
};

const S26: Scene = () => (
  <>
    <Night a="#2a1a1a" b="#0b1418" />
    <Stamp at={ph(26, 1)} v="SAI" top={150} size={190} />
    <Headline at={ph(26, 2)} top={520} size={70} color={C.sand}>…nhưng khoan ✋</Headline>
    <Big at={ph(26, 3)} top={650} value="Sơn Tinh đâu cần mọc 😎" size={96} />
  </>
);

const S27: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const H = 500;
  const hm = interpolate(f, [ph(27, 2), ph(27, 3) + 20], [0, H], clamp);
  const hw = interpolate(f, [ph(27, 1), ph(27, 1) + 15], [0, (14 / 1296) * H], clamp);
  return (
    <>
      <Photo src={IMG.baviPeak} d={d} credit={CR.baviPeak} note="Sơ đồ đè lên ảnh · tỷ lệ thật, hai mốc đo khác nhau" dim={0.55} />
      <Headline at={0} top={120} size={52} pill="rgba(5,10,16,.7)">Trận lũ lịch sử năm 1971</Headline>
      <div style={{ position: "absolute", left: 500, bottom: 200, width: 320, fontFamily, textAlign: "center" }}>
        <div style={{ fontSize: 46, fontWeight: 800, color: C.sea, opacity: fade(f, ph(27, 1)), textShadow: "0 2px 10px #000" }}>~14 m</div>
        <div style={{ height: hw, background: C.sea }} />
        <div style={{ fontSize: 30, fontWeight: 800, color: "#fff", marginTop: 8, textShadow: "0 2px 10px #000" }}>🌊 nước lũ ở Hà Nội</div>
      </div>
      <div style={{ position: "absolute", left: 1020, bottom: 200, width: 340, fontFamily, textAlign: "center" }}>
        <div style={{ fontSize: 46, fontWeight: 800, color: C.sand, opacity: fade(f, ph(27, 3)), textShadow: "0 2px 10px #000" }}>1.296 m</div>
        <div style={{ height: hm, background: "linear-gradient(#e8eef2, #7a9a4a)", clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
        <div style={{ fontSize: 30, fontWeight: 800, color: "#fff", marginTop: 8, textShadow: "0 2px 10px #000" }}>⛰️ đỉnh Vua, Ba Vì</div>
      </div>
      <Big at={ph(27, 4)} top={330} left={1380} value="×90" size={170} color={C.coral} />
      <Chip at={ph(27, 6)} top={230} left={1330} color={C.sand} size={40}>🏆 thắng từ trước khi đánh</Chip>
    </>
  );
};

// ───────────── Lời khai 4: voi chín ngà ─────────────
const S28: Scene = ({ d }) => (
  <>
    <Photo src={IMG.prague} d={d} credit={CR.prague} note="Trống đồng Đông Sơn (Bảo tàng Praha)" dim={0.55} />
    <Session n={4} title="Voi chín ngà, gà chín cựa" />
    <Panel at={ph(28, 1)} box={[460, 400, 1000, 400]} pad={34}>
      <div style={{ fontSize: 34, fontWeight: 700, color: "#7a6a4a" }}>🎁 Sính lễ “khó nhất lịch sử”</div>
      <Line at={ph(28, 2)} size={60}>🐘 voi chín ngà</Line>
      <Line at={ph(28, 3)} size={60}>🐓 gà chín cựa</Line>
      <Line at={ph(28, 4)} size={60}>🐎 ngựa chín hồng mao</Line>
    </Panel>
  </>
);

const S29: Scene = ({ d }) => (
  <>
    <FadeIn at={0} len={1} out={ph(29, 4)}>
      <Photo src={IMG.tusker} d={d} credit={CR.tusker} note="Voi châu Á đực có ngà (Ấn Độ)" dim={0.4} />
    </FadeIn>
    <FadeIn at={ph(29, 4)} len={8}>
      <Photo src={IMG.elephant} d={d} credit={CR.elephant} note="Voi châu Á (Thảo Cầm Viên Sài Gòn)" dim={0.4} />
    </FadeIn>
    <Chip at={ph(29, 0)} top={140} left={80} color={C.ok} size={48}>✅ voi có thật</Chip>
    <Chip at={ph(29, 1)} top={240} left={80} color={C.paper} size={40}>🌳 từng sống trong nhiều cánh rừng Việt Nam</Chip>
    <Big at={ph(29, 3)} top={420} left={90} value="tối đa 2 ngà" size={120} plate />
    <Chip at={ph(29, 5)} top={700} left={90} color={C.sand} size={44}>♀️ voi cái châu Á: thường không có ngà lớn</Chip>
  </>
);

const S30: Scene = ({ d }) => (
  <>
    <FadeIn at={0} len={1} out={ph(30, 3)}>
      <Photo src={IMG.fowl} d={d} credit={CR.fowl} note="Gà rừng lông đỏ" dim={0.35} />
      <Chip at={ph(30, 0)} top={140} left={80} color={C.ok} size={48}>✅ gà có thật</Chip>
      <Chip at={ph(30, 1)} top={240} left={80} color={C.paper} size={44}>…và rất hợp thời</Chip>
      <Chip at={ph(30, 2)} top={340} left={80} color={C.sand} size={44}>🐓 tổ tiên: gà rừng Đông Nam Á</Chip>
    </FadeIn>
    <FadeIn at={ph(30, 3)} len={8}>
      <Night a="#24303a" b="#0b1418" />
      <ReliefMap d={d} crop={[0, 300, 960, 1000]} box={[560, 0, 1040, 1080]} z0={1} z1={1}>
        {(P) => (
          <>
            <Pin at={ph(30, 4)} {...P(15.27, 102.26)} label="Ban Non Wat (Thái Lan)" size={34} />
            <Pin at={ph(30, 6)} {...P(19.8, 105.78)} label="Đông Sơn" color={C.sand} size={34} />
          </>
        )}
      </ReliefMap>
      <Headline at={ph(30, 3)} top={130} left={60} right={1400} align="left" size={46}>🦴 xương gà nhà sớm nhất</Headline>
      <Big at={ph(30, 5)} top={380} left={60} value="~3.250 năm" note="miền trung Thái Lan" size={80} />
      <Chip at={ph(30, 6)} top={300} left={1120} color={C.sand} size={36}>🥁 thời trống đồng</Chip>
      <Credit text={CR.relief} />
    </FadeIn>
  </>
);

const S31: Scene = ({ d }) => (
  <>
    <Photo src={IMG.fowl} d={d} credit={CR.fowl} dim={0.4} pos="center 85%" from={{ scale: 1.3 }} to={{ scale: 1.5 }} />
    <Chip at={ph(31, 1)} top={160} left={600} color={C.paper} size={52}>🦵 mỗi chân: 1 cựa</Chip>
    <Big at={ph(31, 2)} top={340} value="9 cựa?" size={180} color={C.coral} />
    <RedSeal at={ph(31, 3)} text="KHÔNG CÓ HỒ SƠ" top={620} left={620} size={64} />
  </>
);

const S32: Scene = ({ d }) => (
  <>
    <Photo src={IMG.horse} d={d} credit={CR.horse} note="Ngựa màu hạt dẻ (chestnut)" dim={0.35} />
    <Headline at={0} top={130} left={80} right={900} align="left" size={66}>🐎 Ngựa hồng mao</Headline>
    <Chip at={ph(32, 1)} top={260} left={80} color={C.coral} size={46}>= ngựa bờm đỏ</Chip>
    <Chip at={ph(32, 2)} top={360} left={80} color={C.paper} size={42}>nay gọi: ngựa màu hạt dẻ</Chip>
    <Chip at={ph(32, 3)} top={460} left={80} color={C.ok} size={46}>✅ có thật</Chip>
    <Big at={ph(32, 4)} top={570} left={80} value="9 bờm?" size={130} color={C.coral} />
    <RedSeal at={ph(32, 5)} text="KHÔNG" top={620} left={520} size={64} />
  </>
);

const S33: Scene = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Night a="#2b2418" b="#0b1418" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 90, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 420, color: C.sand, opacity: 0.9, textShadow: `0 0 ${40 + 20 * Math.sin(f / 8)}px rgba(242,193,78,.7)` }}>9</div>
      <Chip at={ph(33, 1)} top={640} left={440} color={C.coral} size={46}>❌ không phải để đếm</Chip>
      <Headline at={ph(33, 3)} top={760} size={56} pill="rgba(5,10,16,.7)">💎 quý đến mức gần như không thể tìm ra</Headline>
      <DiagTag text="🟡 cách hiểu của kênh, chưa có tài liệu khẳng định" />
    </>
  );
};

const S34: Scene = () => (
  <>
    <Night a="#2b2418" b="#0b1418" />
    <Stamp at={ph(34, 1)} v="ĐÚNG MỘT NỬA" top={140} size={120} />
    <Chip at={ph(34, 2)} top={440} left={260} color={C.ok} size={52}>✅ con vật có thật</Chip>
    <Chip at={ph(34, 3)} top={440} left={900} color={C.sand} size={52}>🎨 số 9 = nghệ thuật kể chuyện</Chip>
  </>
);

// ───────────── Lời khai 5: đất do nước bồi ─────────────
const S35: Scene = ({ d }) => (
  <>
    <ReliefMap d={d} />
    <AbsoluteFill style={{ background: "rgba(5,12,16,.35)" }} />
    <Credit text={CR.relief} />
    <Session n={5} title="Đất do nước bồi" />
    <Claim at={ph(35, 1)} text="Đồng bằng này là đất do nước sông bồi." />
  </>
);

const S36: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <ReliefMap d={d} z0={1} z1={1.1} sea={interpolate(f, [ph(36, 3), ph(36, 3) + 25], [0, 1], clamp)}>
        {(P) => <Pin at={ph(36, 4)} {...P(HN.lat, HN.lon)} label="Hà Nội" />}
      </ReliefMap>
      <Credit text={CR.relief} note="Minh họa · đường bờ biển cổ vẽ ước lượng" />
      <Headline at={0} top={110} left={60} right={900} align="left" size={46} pill="rgba(5,10,16,.72)">🪨 nhớ lời khai của địa chất chứ?</Headline>
      <Chip at={ph(36, 1)} top={250} left={60} color={C.sand} size={42}>⏳ 10.000–4.000 năm trước</Chip>
      <Chip at={ph(36, 2)} top={340} left={60} color={C.paper} size={42}>🧊 băng tan</Chip>
      <Chip at={ph(36, 3)} top={430} left={60} color={C.sea} size={42}>🌊 nước biển dâng</Chip>
      <Chip at={ph(36, 6)} top={760} left={1060} color={C.coral} size={44}>🏆 lần đó: Thủy Tinh thắng thật</Chip>
    </>
  );
};

const S37: Scene = ({ d }) => (
  <>
    <Photo src={IMG.iss} d={d} credit={CR.iss} note="Bờ biển Việt Nam từ trạm ISS: vệt phù sa đổ ra biển" dim={0.25} />
    <Headline at={0} top={130} size={60} pill="rgba(5,10,16,.7)">Rồi sông Hồng bắt đầu trả đất</Headline>
    <Chip at={ph(37, 1)} top={280} left={300} color={C.coral} size={46}>🔴 nước đỏ = chở phù sa</Chip>
    <Chip at={ph(37, 2)} top={280} left={1000} color={C.paper} size={46}>trước đập Hòa Bình</Chip>
    <Big at={ph(37, 4)} top={440} value="~119 triệu tấn" note="phù sa mỗi năm qua Sơn Tây" size={140} plate />
  </>
);

const S38: Scene = ({ d }) => (
  <>
    <ReliefMap d={d} z0={1.08} z1={1} />
    <Credit text={CR.relief} />
    <Chip at={ph(38, 1)} top={160} left={80} color={C.sand} size={46}>🌾 thành ruộng</Chip>
    <Chip at={ph(38, 2)} top={260} left={80} color={C.paper} size={46}>🏘️ thành làng</Chip>
    <Chip at={ph(38, 3)} top={360} left={80} color={C.ok} size={46}>🗺️ thành cả một đồng bằng</Chip>
    <Big at={ph(38, 4)} top={560} right={100} value="~15.000 km²" size={120} plate />
  </>
);

const S39: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <ReliefMap d={d} z0={1} z1={1.15}>
        {(P) => {
          const q = P(KS.lat, KS.lon);
          const a = interpolate(f, [ph(39, 2), ph(39, 2) + 30], [0, 140], clamp);
          return (
            <>
              <Pin at={ph(39, 1)} {...q} label="Kim Sơn, Ninh Bình" flip />
              <div style={{ position: "absolute", left: q.x + 20, top: q.y - 6, width: a, height: 12, background: C.sand, borderRadius: 6, opacity: fade(f, ph(39, 2)) }} />
              <div style={{ position: "absolute", left: q.x + 20 + a, top: q.y - 22, fontSize: 40, color: C.sand, opacity: fade(f, ph(39, 2)) }}>▶</div>
            </>
          );
        }}
      </ReliefMap>
      <Credit text={CR.relief} />
      <Headline at={0} top={120} left={60} right={1000} align="left" size={56} pill="rgba(5,10,16,.72)">…và nó vẫn đang lớn 🌱</Headline>
      <Big at={ph(39, 3)} top={300} right={90} value="80–100 m" note="ra biển mỗi năm" size={120} plate />
    </>
  );
};

const S40: Scene = () => (
  <>
    <Night a="#1b2a24" b="#0b1418" />
    <Stamp at={ph(40, 1)} v="ĐÚNG" top={120} size={150} />
    <Headline at={ph(40, 2)} top={430} size={60} color={C.sand}>🔄 cú lật của cả phiên tòa</Headline>
    <Chip at={ph(40, 3)} top={560} left={720} color={C.sea} size={48}>🌊 Thủy Tinh: thua trận</Chip>
    <Big at={ph(40, 5)} top={690} value="👷 nhà thầu xây đồng bằng" size={96} />
  </>
);

const S41: Scene = () => {
  const f = useCurrentFrame();
  const H = 520;
  const b = (at: number, v: number, x: number, label: string, col: string) => (
    <div style={{ position: "absolute", left: x, bottom: 210, width: 300, textAlign: "center", fontFamily }}>
      <div style={{ fontSize: 56, fontWeight: 800, color: col, opacity: fade(f, at + 8) }}>~{v}</div>
      <div style={{ height: interpolate(f, [at, at + 18], [0, (v / 119) * H], clamp), background: col, borderRadius: "14px 14px 0 0" }} />
      <div style={{ fontSize: 40, fontWeight: 800, color: C.ink, marginTop: 10 }}>{label}</div>
    </div>
  );
  return (
    <>
      <Paper />
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 48, color: C.ink }}>Phù sa qua Sơn Tây (triệu tấn/năm)</div>
      {b(0, 119, 520, "trước đập", "#b4442a")}
      {b(ph(41, 1), 46, 1000, "sau đập", C.sea)}
      <Chip at={ph(41, 2)} top={420} left={1360} color={C.coral} size={56}>−61%</Chip>
      <Chip at={ph(41, 3)} top={230} left={1360} color={C.ok} size={40}>✅ ít lũ hơn</Chip>
      <Chip at={ph(41, 4)} top={320} left={1360} color={C.sand} size={40}>⚠️ ít đất mới hơn</Chip>
      <DiagTag text="Sơ đồ · số liệu: Vinh và cộng sự, 2014 (HESS)" dark />
    </>
  );
};

// ───────────── Phán quyết ─────────────
const ROWS: [string, Verdict][] = [
  ["1 · Năm nào cũng dâng nước", "ĐÚNG"], ["2 · Bốc đồi, dời núi", "ĐÚNG MỘT NỬA"], ["3 · Núi càng dâng càng cao", "SAI"],
  ["4 · Voi chín ngà, gà chín cựa", "ĐÚNG MỘT NỬA"], ["5 · Đất do nước bồi", "ĐÚNG"],
];
const S42: Scene = () => {
  const f = useCurrentFrame();
  const hi = (v: Verdict) => (v === "ĐÚNG" ? ph(42, 1) : v === "ĐÚNG MỘT NỬA" ? ph(42, 2) : ph(42, 3));
  return (
    <>
      <Night a="#2b2418" b="#0b1418" />
      <Panel at={0} box={[300, 110, 1320, 640]} pad={36}>
        <div style={{ fontSize: 48, fontWeight: 800, marginBottom: 16 }}>📋 Tổng kết hồ sơ: Sơn Tinh – Thủy Tinh</div>
        {ROWS.map(([t, v], i) => {
          const on = f >= hi(v) && f < hi(v) + 40;
          return (
            <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 42, fontWeight: 700, padding: "12px 18px", borderRadius: 14, opacity: fade(f, 4 + i * 5), background: on ? "rgba(242,193,78,.35)" : "transparent" }}>
              <span>{t}</span>
              <span style={{ fontWeight: 800, color: VD[v], border: `4px solid ${VD[v]}`, borderRadius: 10, padding: "0 14px" }}>{v}</span>
            </div>
          );
        })}
      </Panel>
    </>
  );
};

const S43: Scene = ({ d }) => (
  <>
    <Photo src={IMG.ngoclu} d={d} credit={CR.ngoclu} dim={0.65} from={{ scale: 1.2 }} to={{ scale: 1.05 }} />
    <Headline at={0} top={120} size={62} color={C.sand}>🟡 Một điều tòa chưa chắc</Headline>
    <Chip at={ph(43, 1)} top={260} left={200} color={C.paper} size={44}>📖 truyện chép thành sách khá muộn</Chip>
    <Chip at={ph(43, 2)} top={260} left={1080} color={C.sand} size={44}>có lẽ thời Trần</Chip>
    <Chip at={ph(43, 3)} top={360} left={560} color={C.ok} size={44}>= thời đắp đê lớn (1248)</Chip>
    <Chip at={ph(43, 4)} top={500} left={260} color={C.sea} size={44}>❓ truyện có từ trước</Chip>
    <Chip at={ph(43, 5)} top={500} left={900} color={C.coral} size={44}>❓ hay kể lại theo con đê</Chip>
    <RedSeal at={ph(43, 6)} text="HỒ SƠ ĐỂ NGỎ" top={660} left={680} size={60} rot={-4} />
  </>
);

const S44: Scene = ({ d }) => (
  <>
    <Photo src={IMG.river} d={d} credit={CR.river} dim={0.55} />
    <Panel at={0} box={[460, 140, 1000, 560]} pad={40}>
      <div style={{ fontSize: 40, fontWeight: 800, color: "#7a6a4a" }}>Truyền thuyết ghi…</div>
      <Line at={ph(44, 1)} size={58} color={VD["ĐÚNG"]}>✅ đúng mùa lũ</Line>
      <Line at={ph(44, 2)} size={58} color={VD["ĐÚNG"]}>✅ đúng kẻ thù</Line>
      <Line at={ph(44, 3)} size={58} color={VD["ĐÚNG"]}>✅ đúng cách chống</Line>
      <Line at={ph(44, 4)} size={58} color={VD["ĐÚNG MỘT NỬA"]}>🔍 chỉ phóng đại con số</Line>
    </Panel>
  </>
);

const S45: Scene = ({ d }) => (
  <>
    <Photo src={IMG.baviSky} d={d} credit={CR.baviSky} dim={0.45} from={{ scale: 1.16 }} to={{ scale: 1.06 }} />
    <Headline at={ph(45, 1)} top={200} size={60}>⛰️ Sơn Tinh – Thủy Tinh 🌊</Headline>
    <Big at={ph(45, 2)} top={360} value="📋 biên bản quan sát thủy văn" note="của người xưa" size={88} plate />
    <Headline at={ph(45, 3)} top={700} size={74} color={C.sand}>…viết bằng thơ ✍️</Headline>
  </>
);

const S46: Scene = ({ d }) => (
  <>
    <Photo src={IMG.longbien} d={d} credit={CR.longbien} note="Cầu Long Biên" dim={0.4} />
    <Headline at={ph(46, 0)} top={130} size={58} pill="rgba(5,10,16,.7)">Lần tới qua cầu Long Biên mùa lũ…</Headline>
    <Chip at={ph(46, 1)} top={280} left={720} color={C.coral} size={48}>🔴 nhìn dòng nước đỏ</Chip>
    <Big at={ph(46, 2)} top={460} value="🌊 Thủy Tinh" size={110} color={C.sea} plate />
    <Big at={ph(46, 3)} top={660} value="🚚 chở đất về cho Sơn Tinh ⛰️" size={74} />
  </>
);

const S47: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [d - 20, d], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Photo src={IMG.baviSky} d={d} credit={CR.baviSky} dim={0.5} />
      <Headline at={ph(47, 0)} top={140} size={64}>Truyền thuyết nào nên ra tòa tiếp? ⚖️</Headline>
      <Chip at={ph(47, 1)} top={300} left={660} color={C.sand} size={50}>💬 viết vào bình luận nhé</Chip>
      <Headline at={ph(47, 2)} top={560} size={120} color={C.sand}>MINDTOBURN</Headline>
    </AbsoluteFill>
  );
};

export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47];
void PhotoCard;
