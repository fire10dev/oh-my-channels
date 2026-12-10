// Long v2 "Kiểm chứng một bài hát: Hai Triệu Năm" — 51 narration scenes, 6 phiên tòa + phán quyết. Song ideas are paraphrased only (no audio, no lyrics). AI stills carry "Minh họa", diagrams carry "Sơ đồ".
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Scene, T, ph } from "./engine";
import { C, Chip, Credit, FadeIn, Headline, KenBurns, Night, Panel, Photo, PhotoCard, clamp, fade, fontFamily, usePop } from "./kit";
import { Campfire, EveClock, Globe, Jupiter, Ladder, Layers, MapPin, MiniTree, Montage, Stars, Streak, TimeBars, YearCalendar } from "./diagrams";

const AI = "Ảnh tạo bằng AI";
const ILL = "Minh họa";
const CR = {
  nasa: "Ảnh: NASA Blue Marble 2002 · Public domain",
  strom: "Ảnh: Ed Landing & Markes E. Johnson · CC BY 4.0",
  tree: "Sơ đồ: J_Alves · CC0",
  pan200: "Bản đồ: Fama Clamosa · CC BY-SA 4.0",
  panNow: "Sơ đồ: USGS / Wikimedia Commons · CC BY-SA 4.0",
  trex: "Ảnh: akhenatenator · CC0",
  foot: "Ảnh: Dittwjfsdgkvkdjg · CC BY-SA 3.0",
  tools: "Ảnh: David R. Braun · CC BY-SA 2.0",
  homann: "Bản đồ thiên văn Homann Heirs (1753) · Public domain",
  galileo: "Tranh: Justus Sustermans (~1640) · Public domain",
  darwin: "Ảnh: Julia Margaret Cameron (1869) · Public domain",
  finch: "Sơ đồ: Awakening Conscience · CC BY-SA 4.0",
  clock: "Sơ đồ: Woudloper, Hardwigg, Lourdes Sada · CC0",
  skull: "Ảnh: Jonathan Chen · CC BY 4.0",
};
const IMG = {
  volcano: "img/s03-early-earth-volcanic.webp", ocean: "img/s04-primordial-ocean.webp", cell: "img/s05-single-cell-division.webp", forest: "img/s08-jurassic-forest.webp",
  strom: "img/s04-stromatolite.png", tree: "img/s06-phylogenetic-tree.png", pan200: "img/s07-pangaea-200ma.jpg", panNow: "img/s07-pangaea-to-present.png", map: "img/s01-earth-blue-marble.png",
  trex: "img/s08-dinosaur-fossil.jpg", foot: "img/s08-dinosaur-footprint.jpg", tools: "img/s10-oldowan-tools.jpg", homann: "img/s11-heliocentric-copernicus.jpg", galileo: "img/s11-galileo-portrait.jpg",
  darwin: "img/s12-darwin-portrait.jpg", finch: "img/s12-darwin-finches.png", clock: "img/s14-geologic-time.png", skull: "img/s15-homo-erectus-skull.jpg",
};

const Big: React.FC<{ at: number; top: number; left?: number; right?: number; value: string; note?: string; color?: string; size?: number; plate?: boolean }> = ({ at, top, left, right, value, note, color = C.sand, size = 170, plate }) => {
  const p = usePop(at, 11);
  const center = left === undefined && right === undefined;
  return (
    <div style={{ position: "absolute", top, left: center ? 0 : left, right: center ? 0 : right, fontFamily, textAlign: center ? "center" : left === undefined ? "right" : "left", opacity: p, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: center ? "center" : left === undefined ? "right center" : "left center", textShadow: "0 6px 30px rgba(0,0,0,.9)" }}>
      <div style={plate ? { display: "inline-block", background: "rgba(5,10,16,.68)", borderRadius: 26, padding: "10px 30px 16px" } : undefined}>
        <div style={{ fontSize: size, fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
        {note && <div style={{ fontSize: Math.max(34, size * 0.25), fontWeight: 700, color: "#fff", marginTop: 8 }}>{note}</div>}
      </div>
    </div>
  );
};

/** Flat Blue Marble map (1920x960) with a slow zoom toward a focus point; children use map pixel coords. */
const MapView: React.FC<{ d: number; fx: number; fy: number; s0?: number; s1?: number; children?: React.ReactNode }> = ({ d, fx, fy, s0 = 1, s1 = 1.6, children }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, d], [s0, s1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#02060c", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 60, width: 1920, height: 960, transform: `scale(${s})`, transformOrigin: `${fx}px ${fy}px` }}>
        <Img src={staticFile(IMG.map)} style={{ width: 1920, height: 960 }} />
        {children}
      </div>
    </AbsoluteFill>
  );
};
const ll = (lat: number, lon: number) => ({ x: ((lon + 180) / 360) * 1920, y: ((90 - lat) / 180) * 960 });
const Dot: React.FC<{ at: number; lat: number; lon: number; label: string; color?: string; size?: number; below?: boolean; flip?: boolean }> = ({ at, lat, lon, label, color = C.coral, size = 40, below, flip }) => {
  const f = useCurrentFrame();
  const p = usePop(at, 10);
  const { x, y } = ll(lat, lon);
  const ring = (((f - at) % 30) + 30) % 30 / 30;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: p }}>
      <div style={{ position: "absolute", left: -12 - ring * 30, top: -12 - ring * 30, width: 24 + ring * 60, height: 24 + ring * 60, borderRadius: "50%", border: `4px solid ${color}`, opacity: 1 - ring }} />
      <div style={{ position: "absolute", left: -10, top: -10, width: 20, height: 20, borderRadius: "50%", background: color, border: "4px solid #fff" }} />
      <div style={{ position: "absolute", left: flip ? undefined : 22, right: flip ? 22 : undefined, top: below ? 14 : -60, whiteSpace: "nowrap", fontFamily, fontWeight: 800, fontSize: size, color: "#fff", textShadow: "0 3px 10px #000, 0 0 4px #000" }}>{label}</div>
    </div>
  );
};

/** Light paper backdrop with a diagram image (for the transparent black-line tree). */
const Paper: React.FC<{ children?: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #fdf8ee 0%, #efe4cc 100%)" }}>{children}</AbsoluteFill>;
const TreeImg: React.FC<{ d: number; s0: number; s1: number; ox?: string; dim?: number }> = ({ d, s0, s1, ox = "50% 50%", dim = 0 }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, d], [s0, s1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <Img src={staticFile(IMG.tree)} style={{ height: 900, transform: `scale(${s})`, transformOrigin: ox, opacity: 1 - dim }} />
    </AbsoluteFill>
  );
};
const DiagTag: React.FC<{ text: string; dark?: boolean }> = ({ text, dark }) => (
  <div style={{ position: "absolute", right: 36, top: 26, fontFamily, fontWeight: 700, fontSize: 22, color: dark ? "rgba(11,20,24,.75)" : "rgba(255,255,255,.85)", textShadow: dark ? undefined : "0 1px 5px #000" }}>{text}</div>
);
const darkCap: React.CSSProperties = {};


// ───────────── v2 building blocks ─────────────
type Verdict = "ĐÚNG" | "GẦN ĐÚNG" | "SAI";
const VC: Record<Verdict, string> = { "ĐÚNG": C.ok, "GẦN ĐÚNG": C.sand, "SAI": C.coral };
/** Rubber stamp that slams in (scale 2.2 → 1 + shake). */
const Stamp: React.FC<{ at: number; v: Verdict; top?: number; cx?: number; size?: number; rot?: number; note?: string }> = ({ at, v, top = 330, cx = 960, size = 130, rot = -6, note }) => {
  const f = useCurrentFrame();
  const p = usePop(at, 9);
  const shake = f >= at + 4 && f < at + 12 ? Math.sin((f - at) * 2.5) * (12 - (f - at)) : 0;
  return (
    <div style={{ position: "absolute", top, left: cx - 700, width: 1400, textAlign: "center", opacity: Math.min(1, p * 1.6), transform: `translateX(${shake}px) scale(${2.2 - 1.2 * Math.min(p, 1.05)}) rotate(${rot}deg)` }}>
      <span style={{ display: "inline-block", fontFamily, fontWeight: 800, fontSize: size, color: VC[v], border: `${Math.round(size / 11)}px solid ${VC[v]}`, borderRadius: size * 0.2, padding: `${Math.round(size * 0.06)}px ${Math.round(size * 0.3)}px`, background: "rgba(5,10,16,.78)", letterSpacing: 4, lineHeight: 1.05, boxShadow: "0 16px 50px rgba(0,0,0,.6)" }}>
        {v}
        {note && <div style={{ fontSize: Math.round(size * 0.3), letterSpacing: 0, marginBottom: 6 }}>{note}</div>}
      </span>
    </div>
  );
};
const Session: React.FC<{ n: number; title: string }> = ({ n, title }) => {
  const p = usePop(2, 12);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
      <div style={{ display: "inline-block", fontSize: 44, fontWeight: 800, color: C.ink, background: C.sand, padding: "6px 30px", borderRadius: 999, letterSpacing: 4 }}>⚖️ PHIÊN XỬ {n}/6</div>
      <div style={{ fontSize: 96, fontWeight: 800, color: "#fff", marginTop: 14, textShadow: "0 6px 24px rgba(0,0,0,.9)" }}>{title}</div>
    </div>
  );
};
/** The song's idea, paraphrased (never a lyric line). */
const Claim: React.FC<{ at: number; text: string; top?: number }> = ({ at, text, top = 420 }) => (
  <Panel at={at} box={[240, top, 1440, 300]} pad={36}>
    <div style={{ fontSize: 30, fontWeight: 700, color: "#7a6a4a" }}>🎵 Ý trong bài “Hai Triệu Năm” · diễn đạt lại, không phải lời bài hát</div>
    <div style={{ fontSize: 56, fontWeight: 800, marginTop: 14, lineHeight: 1.15 }}>{text}</div>
  </Panel>
);
const SONG = "Bài hát: “Hai Triệu Năm” · Đen ft. Biên · video không dùng nhạc và lời của bài";

// ───────────── 1. Một bài hát ra tòa ─────────────
// ───────────── Hook v2.3: phiên tòa giả nghiêm (S1–S3, nhạc hồi hộp) → lật sang vui (S4–S5, nhạc "Did You Know?") ─────────────
/** Dark courtroom: red vignette pulsing like a heartbeat (~72 bpm). */
const Court: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const f = useCurrentFrame();
  const beat = (f % 25) / 25;
  const pulse = (Math.exp(-beat * 9) + 0.6 * Math.exp(-Math.max(0, beat - 0.22) * 9) * (beat > 0.22 ? 1 : 0)) * k;
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #3a1d1a 0%, #120a0a 60%, #050304 100%)" }} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: 120 + i * 280, width: 26, background: "linear-gradient(rgba(255,255,255,.05), rgba(255,255,255,0))" }} />)}
      <AbsoluteFill style={{ boxShadow: `inset 0 0 ${260 + 120 * pulse}px rgba(200,20,20,${0.35 + 0.3 * pulse})` }} />
    </>
  );
};
/** Warm light flash bridging the dark hook (S3 end) and the bright flip (S4 start). */
const FlipLight: React.FC<{ d?: number; out?: boolean }> = ({ d = 0, out }) => {
  const f = useCurrentFrame();
  const a = out ? interpolate(f, [d - 12, d], [0, 0.85], clamp) : interpolate(f, [0, 14], [0.85, 0], clamp);
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(255,236,200,${a}) 0%, rgba(255,214,150,${a * 0.8}) 70%)` }} />;
};
/** Gavel that swings down and hits at frame `at` (white flash + shake). */
const Gavel: React.FC<{ at: number; x?: number; y?: number }> = ({ at, x = 1500, y = 600 }) => {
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
  return <div style={{ position: "absolute", top, left, opacity: Math.min(1, p * 1.6), transform: `scale(${2 - Math.min(p, 1.05)}) rotate(${rot}deg)`, fontFamily, fontWeight: 800, fontSize: size, color: "#d62a1e", border: "6px solid #d62a1e", borderRadius: 14, padding: "2px 16px", letterSpacing: 2, background: "rgba(255,245,235,.6)" }}>{text}</div>;
};

const S1: Scene = () => {
  const hit1 = ph(1, 1) - 2, hit2 = ph(1, 3) - 2;
  return (
    <Shake hits={[hit1, hit2]}>
      <Court />
      <Headline at={ph(1, 0)} top={150} size={58} color="#e9d3b0">⚖️ TÒA KHOA HỌC</Headline>
      <Headline at={ph(1, 1)} top={235} size={44} color="#c9a77a">PHIÊN ĐẶC BIỆT</Headline>
      <Gavel at={hit1} />
      <FadeIn at={ph(1, 2)} len={6}>
        <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontFamily }}>
          <div style={{ display: "inline-block", border: "4px solid #e9d3b0", borderRadius: 18, padding: "18px 60px", background: "rgba(0,0,0,.55)" }}>
            <div style={{ fontSize: 46, fontWeight: 800, color: "#c9a77a", letterSpacing: 8 }}>BỊ CÁO</div>
            <div style={{ fontSize: 120, fontWeight: 800, color: "#fff", opacity: fade(useCurrentFrame(), hit2, 4) }}>🎵 MỘT BÀI HÁT</div>
          </div>
        </div>
      </FadeIn>
    </Shake>
  );
};

const S2: Scene = () => {
  const counts = ["🌌 vũ trụ", "🌊 biển cả", "🔥 lửa", "🪨 thời đồ đá", "🧬 Darwin"];
  return (
    <Shake hits={counts.map((_, i) => ph(2, 1 + i))}>
      <Court k={1.2} />
      <Panel at={0} box={[460, 90, 1000, 600]} pad={40}>
        <div style={{ fontSize: 56, fontWeight: 800, textAlign: "center", letterSpacing: 6, color: "#5a1a12" }}>BẢN CÁO TRẠNG</div>
        <div style={{ fontSize: 30, fontWeight: 700, textAlign: "center", color: "#7a6a4a", marginBottom: 18 }}>tội danh: nhét vào một bài hát…</div>
        {counts.map((t, i) => (
          <div key={t} style={{ fontSize: 50, fontWeight: 800, margin: "10px 0 10px 60px", opacity: fade(useCurrentFrame(), ph(2, 1 + i), 4) }}>{i + 1}. {t}</div>
        ))}
      </Panel>
      {counts.map((t, i) => <RedSeal key={t} at={ph(2, 1 + i)} text="TỘI" top={276 + i * 76} left={1220} rot={-10 + i * 3} />)}
      <Chip at={ph(2, 6)} top={850} left={620} color={C.coral} size={46}>…vào một bài hát buồn 💔</Chip>
    </Shake>
  );
};

const S3: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const t0 = ph(3, 2);
  const n = Math.round(interpolate(f, [t0, t0 + 30], [0, 2000000], clamp) / 1000) * 1000;
  const split = ph(3, 3) - 2;
  const pL = usePop(ph(3, 4), 12), pR = usePop(ph(3, 5), 12);
  const card = (p: number, x: number): React.CSSProperties => ({ position: "absolute", top: 250, left: x, width: 620, height: 520, borderRadius: 24, overflow: "hidden", opacity: p, transform: `translateY(${(1 - p) * 40}px)`, border: "4px solid #e9d3b0", background: "#0a0606", boxShadow: "0 20px 60px rgba(0,0,0,.7)" });
  return (
    <Shake hits={[ph(3, 1), ph(3, 5)]}>
      <Court k={1.4} />
      <Headline at={ph(3, 0)} top={70} size={50} color="#e9d3b0">TỘI DANH</Headline>
      <FadeIn at={0} len={1} out={split}>
        <RedSeal at={ph(3, 1)} text="KHAI MAN TUỔI" top={170} left={610} rot={-6} size={84} />
        <Panel at={t0} box={[460, 400, 1000, 330]} pad={34}>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#7a6a4a", textAlign: "center" }}>🎵 bài hát khai: loài người đã có mặt</div>
          <div style={{ fontSize: 150, fontWeight: 800, color: "#5a1a12", textAlign: "center", lineHeight: 1.1 }}>{n.toLocaleString("vi-VN")}</div>
          <div style={{ fontSize: 44, fontWeight: 800, textAlign: "center" }}>năm</div>
        </Panel>
      </FadeIn>
      <FadeIn at={split} len={6}>
        <Headline at={split} top={150} size={42} color="#c9a77a">🔬 KẾT QUẢ GIÁM ĐỊNH</Headline>
        <div style={card(pL, 260)}>
          <Img src={staticFile(IMG.skull)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.3) brightness(.85)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "14px 0", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 38, color: "#fff", background: "rgba(0,0,0,.7)" }}>✅ có mặt từ ~2 triệu năm trước</div>
          <div style={{ position: "absolute", left: 12, top: 10, fontFamily, fontSize: 18, fontWeight: 700, color: "rgba(255,255,255,.8)" }}>{CR.skull} · bản đúc sọ cổ</div>
        </div>
        <div style={card(pR, 1040)}>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #3b2a2a, #0a0606)" }} />
          <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", fontSize: 300, filter: "brightness(0)", opacity: 0.9 }}>👤</div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "14px 0", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 38, color: "#fff", background: "rgba(0,0,0,.7)" }}>❌ không phải BẠN</div>
        </div>
        <Chip at={ph(3, 6)} top={800} left={400} color={C.sand} size={50}>❓ họ là ai?</Chip>
        <Chip at={ph(3, 7)} top={800} left={1030} color={C.coral} size={50}>❓ bạn bao nhiêu tuổi?</Chip>
      </FadeIn>
      <FlipLight d={d} out />
    </Shake>
  );
};

const S4: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Stars seed="v23s4" />
      <Globe r={interpolate(f, [0, d], [300, 340], clamp)} cy={560} />
      <AbsoluteFill style={{ background: "rgba(0,0,0,.3)" }} />
      <Credit text={CR.nasa} />
      <Big at={0} top={110} value="…bình tĩnh 😄" size={120} color={C.paper} />
      <Chip at={ph(4, 1)} top={300} left={430} color={C.sand} size={46}>⚖️ tòa này xử cho vui · không ai bị bắt</Chip>
      <Headline at={ph(4, 3)} top={760} size={66} color={C.sand} pill="rgba(5,10,16,.72)">🎵 “Hai Triệu Năm” · Đen ft. Biên</Headline>
      <div style={{ position: "absolute", left: 36, top: 26, fontFamily, fontSize: 22, fontWeight: 700, color: "rgba(255,255,255,.85)", textShadow: "0 1px 5px #000" }}>{SONG}</div>
      <FlipLight />
    </>
  );
};

const S5: Scene = () => (
  <Paper>
    <Headline at={0} top={130} size={60} color={C.ink}>mỗi ý trong bài → <span style={{ color: "#c0392b" }}>một con dấu</span></Headline>
    <Stamp at={ph(5, 2)} v="ĐÚNG" cx={420} top={430} size={100} rot={-8} />
    <Stamp at={ph(5, 3)} v="GẦN ĐÚNG" cx={960} top={430} size={100} rot={3} />
    <Stamp at={ph(5, 4)} v="SAI" cx={1500} top={430} size={100} rot={-4} />
  </Paper>
);

// ───────────── 2. Phiên 1: bé nhỏ giữa vũ trụ ─────────────
const S6: Scene = () => (
  <>
    <Stars seed="v2s6" n={420} />
    <Session n={1} title="Bé nhỏ giữa vũ trụ" />
    <Claim at={ph(6, 1)} text="Ta bé nhỏ, lạc lõng giữa vũ trụ mênh mông." />
  </>
);

/** Simple geocentric diagram: Earth fixed at centre, Sun + planets circling it. */
const S7: Scene = () => {
  const f = useCurrentFrame();
  const orbit = (r: number, sp: number, ph0: number, col: string, size: number, lbl?: string) => {
    const a = ph0 + f * sp;
    return (
      <g key={r}>
        <ellipse cx={960} cy={560} rx={r} ry={r * 0.42} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth={3} strokeDasharray="8 10" />
        <circle cx={960 + r * Math.cos(a)} cy={560 + r * 0.42 * Math.sin(a)} r={size} fill={col} />
        {lbl && <text x={960 + r * Math.cos(a)} y={560 + r * 0.42 * Math.sin(a) - size - 12} textAnchor="middle" fontSize={30} fontWeight={800} fill="#fff" fontFamily={fontFamily}>{lbl}</text>}
      </g>
    );
  };
  return (
    <>
      <Stars seed="v2s7" />
      <FadeIn at={ph(7, 2) - 6}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {orbit(260, 0.03, 0, "#c9c9c9", 14)}
          {orbit(420, 0.02, 2, C.sand, 34, "Mặt Trời")}
          {orbit(600, 0.012, 4, C.coral, 16)}
        </svg>
        <Globe r={90} cx={960} cy={560} spin={0.2} />
      </FadeIn>
      <Headline at={ph(7, 1)} top={120} size={60}>Suốt hàng nghìn năm, ta tin:</Headline>
      <Chip at={ph(7, 2)} top={220} left={560} color={C.sea}>🌍 Trái Đất đứng yên ở trung tâm</Chip>
      <Chip at={ph(7, 3)} top={760} left={640} color={C.paper}>…mọi thứ quay quanh ta</Chip>
      <DiagTag text="Sơ đồ: mô hình địa tâm (đơn giản hóa)" />
    </>
  );
};

const S8: Scene = ({ d }) => (
  <>
    <Photo src={IMG.homann} d={d} credit={CR.homann} note="Bản đồ in 1753, không phải bản vẽ của Copernicus" dim={0.15} pos="50% 55%" from={{ scale: 1.1 }} to={{ scale: 2.1, y: -4 }} />
    <FadeIn at={0} len={1} out={ph(8, 2) - 6}>
      <Big at={ph(8, 0)} top={140} left={70} value="1543" size={150} plate />
      <Chip at={ph(8, 1)} top={330}>Copernicus: ☀️ Mặt Trời ở trung tâm</Chip>
    </FadeIn>
    <FadeIn at={ph(8, 2) - 4}>
      <AbsoluteFill style={{ background: "rgba(0,0,0,.6)" }} />
      <Headline at={ph(8, 2)} top={250} size={90} color={C.coral}>Trái Đất bị giáng chức</Headline>
      <Headline at={ph(8, 3)} top={420} size={70}><s>cái rốn vũ trụ</s></Headline>
      <Headline at={ph(8, 4)} top={540} size={80} color={C.sand}>→ hành tinh thứ 3</Headline>
    </FadeIn>
  </>
);

const S9: Scene = ({ d }) => (
  <>
    <Photo src={IMG.galileo} d={d} credit={CR.galileo} dim={0.2} pos="50% 25%" from={{ scale: 1.05, x: -12 }} to={{ scale: 1.2, x: -14 }} />
    <Big at={ph(9, 0)} top={140} left={70} value="1610" size={150} />
    <Jupiter at={ph(9, 1) + 6} />
    <Chip at={ph(9, 3)} top={760} left={1000} color={C.paper}>…chứ không quay quanh ta</Chip>
  </>
);

const S10: Scene = () => (
  <>
    <Stars seed="v2s10" />
    <Headline at={ph(10, 1)} top={110} size={60}>tuổi Trái Đất → <span style={{ color: C.sand }}>1 năm dương lịch</span></Headline>
    <EveClock at={ph(10, 2)} time="23:59:22" label="toàn bộ lịch sử có chữ viết: < 40 giây cuối" top={250} />
    <DiagTag text="Sơ đồ · tự tính theo tỷ lệ" />
  </>
);

const S11: Scene = () => (
  <>
    <Stars seed="v2s11" n={420} />
    <Chip at={ph(11, 0)} top={140} left={300} color={C.sea} size={48}>🌌 bé về không gian</Chip>
    <Chip at={ph(11, 1)} top={140} right={300} color={C.paper} size={48}>⏳ bé về thời gian</Chip>
    <Stamp at={ph(11, 3)} v="ĐÚNG" top={340} size={170} note="phiên 1" />
    <Chip at={ph(11, 5)} top={760} left={560} color={C.sand}>bài hát còn nói giảm đi 😅</Chip>
  </>
);

// ───────────── 3. Phiên 2: biển và cát ─────────────
const S12: Scene = ({ d }) => (
  <>
    <Photo src={IMG.ocean} d={d} credit={AI} note={ILL} dim={0.5} from={{ scale: 1.1 }} to={{ scale: 1.25 }} />
    <Session n={2} title="Biển và cát" />
    <Claim at={ph(12, 1)} text="Biển, sóng và cát được bồi đắp qua hàng triệu năm." />
  </>
);

const S13: Scene = ({ d }) => (
  <>
    <Photo src={IMG.volcano} d={d} credit={AI} note={ILL} dim={0.15} from={{ scale: 1.25, x: 3 }} to={{ scale: 1.45, x: -4, y: -6 }} />
    <Big at={ph(13, 1)} top={150} left={80} value="≈ 4,5 tỷ năm" note="trước: Trái Đất ra đời" size={110} plate />
    <Headline at={ph(13, 2)} top={470} size={84} color={C.coral} pill="rgba(5,10,16,.68)">không có biển xanh</Headline>
    <Chip at={ph(13, 3)} top={640} left={160} color={C.coral}>🌋 dung nham</Chip>
    <Chip at={ph(13, 4)} top={640} left={720} color={C.coral}>núi lửa</Chip>
    <Chip at={ph(13, 5)} top={640} left={1100} color={C.coral}>☄️ đá từ vũ trụ</Chip>
  </>
);

const S14: Scene = ({ d }) => (
  <>
    <MapView d={d} fx={ll(-26.1, 116.3).x} fy={ll(-26.1, 116.3).y} s0={1.6} s1={2.6}>
      <Dot at={ph(14, 2) - 4} lat={-26.1} lon={116.3} label="Tây Úc" size={24} flip />
    </MapView>
    <Credit text={CR.nasa} note="Bản đồ ngày nay" />
    <Panel at={ph(14, 1) - 4} box={[110, 170, 760, 330]}>
      <div style={{ fontSize: 46, fontWeight: 800 }}>Tinh thể cổ nhất</div>
      <div style={{ fontSize: 34, fontWeight: 700, color: "#444", marginTop: 6 }}>nhỏ hơn hạt cát · hơn <b style={{ color: "#b2401f" }}>4 tỷ năm</b></div>
      <svg width={600} height={110} style={{ marginTop: 10 }}>
        <circle cx={90} cy={55} r={46} fill="#d8c08a" stroke="#7a6230" strokeWidth={4} />
        <text x={160} y={66} fontSize={30} fontFamily={fontFamily} fontWeight={700}>hạt cát</text>
        <polygon points="380,45 392,30 404,45 398,75 386,75" fill="#c0392b" />
        <text x={430} y={66} fontSize={30} fontFamily={fontFamily} fontWeight={700}>tinh thể</text>
      </svg>
    </Panel>
  </>
);

const S15: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const dive = interpolate(f, [ph(15, 2) - 6, d], [1, 1.35], clamp);
  return (
    <>
      <KenBurns src={IMG.volcano} dur={ph(15, 1)} dim={0.4} blur={6} from={{ scale: 1.1 }} to={{ scale: 1.1 }} />
      <AbsoluteFill style={{ opacity: fade(f, ph(15, 1) - 6, 14), transform: `scale(${dive})` }}>
        <KenBurns src={IMG.ocean} dur={d} start={ph(15, 1)} dim={0.1} from={{ scale: 1.05, y: -3 }} to={{ scale: 1.2, y: 3 }} />
      </AbsoluteFill>
      <Credit text={AI} note={ILL} />
      <Chip at={ph(15, 0)} top={150}>🌡️ Trái Đất nguội dần</Chip>
      <Chip at={ph(15, 1)} top={250} color={C.sea}>💧 hơi nước ngưng tụ</Chip>
      <Chip at={ph(15, 2)} top={350} color={C.sea}>🌊 đại dương gần như phủ kín</Chip>
    </>
  );
};

const S16: Scene = ({ d }) => (
  <>
    <Photo src={IMG.strom} d={d} credit={CR.strom} note="Hóa thạch &quot;bánh lớp vi khuẩn&quot; ở New York (Mỹ), trẻ hơn nhiều" dim={0.2} from={{ scale: 1.05 }} to={{ scale: 1.25, x: -2 }} />
    <Chip at={ph(16, 1)} top={150}>🦠 thảm vi khuẩn + cát bùn</Chip>
    <FadeIn at={ph(16, 2) - 4}><Layers at={ph(16, 2)} box={[1080, 300, 740, 520]} /></FadeIn>
    <Chip at={ph(16, 3)} top={250} color={C.paper}>= bánh lớp vi khuẩn 🍰</Chip>
    <Big at={ph(16, 5)} top={420} left={80} value="≈ 3,5 tỷ năm" note="chiếc bánh cổ nhất · Tây Úc" size={110} plate />
  </>
);

const S17: Scene = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Night a="#173342" b="#0b1418" />
      <Big at={ph(17, 0)} top={120} left={160} value="hàng triệu năm" size={90} color={`rgba(255,255,255,${1 - 0.5 * fade(f, ph(17, 1))})`} />
      <div style={{ position: "absolute", left: 150, top: 165, width: 640 * fade(f, ph(17, 1), 10), height: 10, background: C.coral }} />
      <Big at={ph(17, 1)} top={120} right={160} value="→ hàng TỶ năm" size={90} color={C.sea} />
      <Stamp at={ph(17, 3)} v="GẦN ĐÚNG" top={330} size={150} note="phiên 2" rot={4} />
      <Chip at={ph(17, 5)} top={740} left={560} color={C.sand}>thiếu ba số 0: × 1.000</Chip>
    </>
  );
};

// ───────────── 4. Phiên 3: hóa đá bên nhau ─────────────
const S18: Scene = ({ d }) => (
  <>
    <Photo src={IMG.trex} d={d} credit={CR.trex} note="Bản đúc khủng long bạo chúa “Stan”, Bảo tàng Manchester" dim={0.55} blur={3} from={{ scale: 1.1 }} to={{ scale: 1.2 }} />
    <Session n={3} title="Hóa đá bên nhau" />
    <Chip at={ph(18, 1)} top={330} left={700} color={C.coral}>💘 phiên lãng mạn nhất</Chip>
    <Claim at={ph(18, 2)} top={460} text="Mơ được nằm lại bên người thương, thành dấu vết trong đá." />
  </>
);

const S19: Scene = ({ d }) => (
  <>
    <Paper><TreeImg d={d} s0={0.85} s1={0.9} dim={0.75} /></Paper>
    <DiagTag text={CR.tree} dark />
    <Headline at={ph(19, 1)} top={110} size={64} color={C.ink} pill="rgba(253,248,238,.93)">🎟️ thành hóa thạch ≈ trúng xổ số</Headline>
    <Big at={ph(19, 2)} top={300} value="> 99,9%" note="các loài từng sống: đã tuyệt chủng" size={200} color="#c0392b" plate />
    <Chip at={ph(19, 4)} top={720} left={480} color={C.sand}>đa số: không để lại một mẩu xương</Chip>
  </>
);

const S20: Scene = ({ d }) => (
  <>
    <Photo src={IMG.foot} d={d} credit={CR.foot} note="Dấu chân khủng long · Daegu (Hàn Quốc)" dim={0.35} from={{ scale: 1.05 }} to={{ scale: 1.25 }} />
    <Headline at={ph(20, 0)} top={110} size={64}>Muốn thành hóa thạch:</Headline>
    <Chip at={ph(20, 1)} top={240}>⏱️ bị vùi thật nhanh trong bùn</Chip>
    <Chip at={ph(20, 2)} top={340} color={C.paper}>🚫 không bị ăn</Chip>
    <Chip at={ph(20, 3)} top={440} color={C.paper}>🚫 không bị mục</Chip>
    <Chip at={ph(20, 4)} top={240} right={90} color={C.sea}>⏳ hàng triệu năm sau…</Chip>
    <Chip at={ph(20, 5)} top={340} right={90} color={C.sea}>⛰️ đá trồi lên</Chip>
    <Chip at={ph(20, 6)} top={440} right={90} color={C.coral}>📍 đúng chỗ có người tìm</Chip>
  </>
);

const S21: Scene = ({ d }) => (
  <>
    <Photo src={IMG.trex} d={d} credit={CR.trex} note="Bản đúc khủng long bạo chúa “Stan”, Bảo tàng Manchester" dim={0.55} blur={4} from={{ scale: 1.1 }} to={{ scale: 1.2 }} />
    <Chip at={ph(21, 0)} top={130}>🦕 khủng long cũng chẳng nằm cạnh nhau</Chip>
    <TimeBars top={330} max={160} ticks={[150, 100, 66, 0]} rowH={120} bars={[
      { from: 155, to: 145, label: "khủng long gai lưng", color: "#7fb069", at: ph(21, 1), icon: "🦕" },
      { from: 69.4, to: 66, label: "bạo chúa", color: C.coral, at: ph(21, 1) + 10, icon: "🦖" },
      { from: 0.6, to: 0, label: "Bạn", color: C.sea, at: ph(21, 2), icon: "🧍" },
    ]} />
    <Chip at={ph(21, 1) + 20} top={780} left={420} color={C.sand}>gai lưng → bạo chúa: &gt; 75 triệu năm</Chip>
    <Chip at={ph(21, 3)} top={860} left={420} color={C.sea}>bạo chúa → bạn: 66 triệu năm</Chip>
  </>
);

const S22: Scene = () => (
  <>
    <Night a="#3a2420" b="#0b1418" />
    <Stamp at={ph(22, 1)} v="GẦN ĐÚNG" top={140} size={150} note="phiên 3" rot={-5} />
    <Chip at={ph(22, 2)} top={520} left={300} color={C.ok}>🦴 hóa thạch: có thật</Chip>
    <Chip at={ph(22, 3)} top={520} right={300} color={C.coral}>💑 cơ hội cho hai người: cực nhỏ</Chip>
    <Big at={ph(22, 5)} top={640} value="📸 chụp ảnh rẻ hơn" size={80} color={C.paper} />
  </>
);

// ───────────── 5. Phiên 4: lửa ─────────────
const FireTag: React.FC = () => <Credit text="Hình vẽ trong video" note="Minh họa" />;
const S23: Scene = () => (
  <>
    <Campfire zoom={1.1} />
    <AbsoluteFill style={{ background: "rgba(0,0,0,.45)" }} />
    <FireTag />
    <Session n={4} title="Lửa" />
    <Claim at={ph(23, 1)} text="Đặt thời điểm con người biết dùng lửa cạnh lúc gặp được một người để thương." />
  </>
);

const S24: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Campfire zoom={interpolate(f, [0, d], [1.25, 1.05], clamp)} />
      <FireTag />
      <Big at={ph(24, 0)} top={130} left={80} value="🔥 LỬA" note="có thật, và rất xưa" size={140} />
      <Panel at={ph(24, 3)} box={[1000, 160, 840, 290]}>
        <div style={{ fontSize: 44, fontWeight: 800 }}>Một hang đá ở Nam Phi</div>
        <div style={{ fontSize: 36, fontWeight: 700, color: "#444", marginTop: 8 }}>dùng lửa: ≈ 1 triệu năm trước</div>
        <div style={{ fontSize: 32, fontWeight: 700, color: "#b2401f", marginTop: 6, opacity: fade(f, ph(24, 5)) }}>có thể sớm hơn (còn tranh luận)</div>
      </Panel>
    </>
  );
};

const S25: Scene = () => {
  const f = useCurrentFrame();
  const spark = Math.max(0, Math.sin((f - ph(25, 1)) * 0.5)) * (f > ph(25, 1) && f < ph(25, 3) ? 1 : 0);
  return (
    <>
      <Campfire zoom={1.05} people={false} />
      <AbsoluteFill style={{ background: "rgba(0,0,0,.45)" }} />
      <FireTag />
      <Chip at={ph(25, 0)} top={150}>Tự NHÓM lửa theo ý muốn</Chip>
      <Chip at={ph(25, 1)} top={250} color={C.paper}>🪨 đập đá → tóe lửa ✨</Chip>
      <div style={{ position: "absolute", left: 1350, top: 250, fontSize: 120, opacity: spark }}>✨</div>
      <Big at={ph(25, 3)} top={420} left={80} value="≈ 400.000 năm trước" note="chắc chắn sớm nhất · khu cắm trại cổ, nước Anh" size={100} plate />
    </>
  );
};

const S26: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Campfire zoom={interpolate(f, [0, d], [1, 1.15], clamp)} />
      <FireTag />
      <Chip at={ph(26, 0)} top={150}>🍖 nấu chín</Chip>
      <Chip at={ph(26, 1)} top={250}>🌡️ sưởi ấm</Chip>
      <Chip at={ph(26, 2)} top={350}>🐆 đuổi thú dữ</Chip>
      <Chip at={ph(26, 3)} top={150} right={80} color={C.sea}>📺 “giải trí buổi tối” đời đầu</Chip>
    </>
  );
};

const S27: Scene = () => (
  <>
    <Campfire zoom={1.2} />
    <AbsoluteFill style={{ background: "rgba(0,0,0,.6)" }} />
    <FireTag />
    <Stamp at={ph(27, 1)} v="ĐÚNG" top={120} size={150} note="phiên 4" rot={-6} />
    <Chip at={ph(27, 2)} top={480} left={200} color={C.paper}>📝 chú thích:</Chip>
    <Chip at={ph(27, 3)} top={480} left={560} color={C.sand}>người tìm ra lửa = họ hàng đã tuyệt chủng</Chip>
    <Chip at={ph(27, 5)} top={610} left={300} color={C.coral}>🍖 tiệc nướng đầu tiên: 0 khách là loài người chúng ta</Chip>
  </>
);

// ───────────── 6. Phiên 5: thời đồ đá ─────────────
const S28: Scene = ({ d }) => (
  <>
    <Photo src={IMG.tools} d={d} credit={CR.tools} note="Dao đá cổ, Ethiopia, > 2,5 triệu năm" dim={0.55} pos="80% 50%" from={{ scale: 1.05 }} to={{ scale: 1.15 }} />
    <Session n={5} title="Thời đồ đá" />
    <Claim at={ph(28, 1)} text="Thời đồ đá, như một chương trong câu chuyện hai triệu năm của loài người." />
  </>
);

const S29: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const hit = ph(29, 1);
  const k = interpolate(f, [hit, hit + 8, hit + 10], [0, 1, 0.9], clamp);
  return (
    <>
      <Photo src={IMG.tools} d={d} credit={CR.tools} note="Ảnh từ bài báo khoa học (Braun và cộng sự, 2019)" dim={0.2} pos="80% 50%" from={{ scale: 1.05 }} to={{ scale: 1.2, x: -3 }} />
      <Chip at={ph(29, 0)} top={150}>Dao đá thô sơ nhất</Chip>
      <div style={{ position: "absolute", left: 120 + k * 260, top: 330, fontSize: 130, opacity: fade(f, hit - 6) }}>🪨</div>
      <div style={{ position: "absolute", left: 520, top: 330, fontSize: 130, opacity: fade(f, hit - 6) }}>🪨</div>
      <Chip at={ph(29, 2)} top={540} left={480} color={C.coral}>→ một cạnh sắc 🔪</Chip>
    </>
  );
};

const S30: Scene = ({ d }) => {
  const n = ll(-0.4, 34.4);
  const f = useCurrentFrame();
  return (
    <>
      <MapView d={d} fx={n.x} fy={n.y} s0={1.6} s1={3.2}>
        <Dot at={ph(30, 2)} lat={-0.4} lon={34.4} label="Kenya" size={24} below />
      </MapView>
      <Credit text={CR.nasa} note="Bản đồ ngày nay" />
      <Big at={ph(30, 1)} top={140} left={70} value="≈ 3 triệu năm" note="bộ dao đá cổ nhất được biết" size={100} plate />
      <Panel at={ph(30, 3)} box={[1040, 150, 800, 260]}>
        <div style={{ fontSize: 42, fontWeight: 800 }}>cạnh răng người họ hàng xa 🦷</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#444", marginTop: 8, opacity: fade(f, ph(30, 4)) }}>răng to, hàm khỏe</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#b2401f", marginTop: 4, opacity: fade(f, ph(30, 5)) }}>không phải tổ tiên trực tiếp của ta</div>
      </Panel>
    </>
  );
};

const S31: Scene = ({ d }) => (
  <>
    <Photo src={IMG.tools} d={d} credit={CR.tools} note="Dao đá cổ, Ethiopia, > 2,5 triệu năm" dim={0.2} pos="85% 40%" from={{ scale: 1.6, x: -12 }} to={{ scale: 1.9, x: -16 }} />
    <Big at={ph(31, 0)} top={160} left={80} value="> 1 triệu năm" note="gần như cùng một kiểu dao" size={110} plate />
    <Chip at={ph(31, 2)} top={520} color={C.coral}>📱 điện thoại của bạn: 3–5 năm?</Chip>
  </>
);

const S32: Scene = () => (
  <>
    <Night a="#2a2a22" b="#0b1418" />
    <TimeBars top={200} max={3.2} ticks={[3, 2, 1, 0]} rowH={105} bars={[
      { from: 2.9, to: 0.005, label: "thời đồ đá", color: C.rock, at: ph(32, 0) },
      { from: 2.0, to: 0, label: "“hai triệu năm”", color: C.sand, at: ph(32, 1) },
      { from: 2.8, to: 0, label: "họ nhà người", color: "#7fb069", at: ph(32, 2) },
    ]} />
    <Stamp at={ph(32, 4)} v="SAI" top={330} size={160} note="phiên 5" rot={-8} />
    <Chip at={ph(32, 6)} top={760} left={420} color={C.paper}>⏳ chờ còn lâu hơn cả tựa bài hát</Chip>
    <DiagTag text="Sơ đồ đơn giản hóa · thời đồ đá kết thúc khác nhau theo vùng" />
  </>
);

// ───────────── 7. Phiên 6: Darwin và nỗi cô đơn ─────────────
const S33: Scene = ({ d }) => (
  <>
    <Photo src={IMG.darwin} d={d} credit={CR.darwin} dim={0.55} pos="50% 30%" from={{ scale: 1.05 }} to={{ scale: 1.15 }} />
    <Session n={6} title="Darwin và nỗi cô đơn" />
    <Claim at={ph(33, 1)} text="Gọi tên Darwin, như thể tiến hóa đưa con người tới chỗ lẻ loi." />
  </>
);

const S34: Scene = ({ d }) => (
  <>
    <Photo src={IMG.darwin} d={d} credit={CR.darwin} dim={0.15} pos="50% 30%" from={{ scale: 1.05, x: 10 }} to={{ scale: 1.25, x: 12 }} />
    <Big at={ph(34, 0)} top={140} right={80} value="1859" size={150} />
    <Chip at={ph(34, 1)} top={340} right={80}>📖 Nguồn gốc các loài</Chip>
    <Chip at={ph(34, 2)} top={440} right={80} color={C.sea}>chung tổ tiên</Chip>
    <Chip at={ph(34, 3)} top={540} right={80} color={C.ok}>chọn lọc tự nhiên</Chip>
  </>
);

const S35: Scene = ({ d }) => (
  <>
    <Paper />
    <Photo src={IMG.finch} d={d} credit="" dim={0} from={{ scale: 0.92 }} to={{ scale: 1.05 }} />
    <DiagTag text={`${CR.finch} · Sơ đồ`} dark />
    <Chip at={ph(35, 0)} top={130} left={60} color={C.sea}>Chim sẻ của Darwin</Chip>
    <Chip at={ph(35, 1)} top={230} left={60}>mỏ khác nhau ↔ thức ăn khác nhau</Chip>
    <Chip at={ph(35, 4)} top={700} left={420} color={C.coral}>⛵ lúc thu mẫu: Darwin chưa thấy chúng quan trọng 🤷</Chip>
  </>
);

const S36: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const sw = ph(36, 3) - 4;
  return (
    <>
      <AbsoluteFill style={{ opacity: 1 - fade(f, sw, 10) }}>
        <Night a="#22313a" b="#0b1418" />
        <Headline at={ph(36, 0)} top={110} size={60}>Điểm mấu chốt:</Headline>
        <Ladder at={ph(36, 1)} xAt={ph(36, 1) + 30} />
        <Chip at={ph(36, 2)} top={830} left={640} color={C.coral}>🏁 không có đích đến</Chip>
        <DiagTag text="Sơ đồ" />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: fade(f, sw, 10) }}>
        <Paper><TreeImg d={d} s0={0.85} s1={1.0} /></Paper>
        <DiagTag text={CR.tree} dark />
        <Headline at={ph(36, 3)} top={70} size={80} color={C.ink} pill="rgba(253,248,238,.93)">một CÁI CÂY phân nhánh 🌳</Headline>
        <Headline at={ph(36, 4)} top={760} size={56} color="#c0392b" pill="rgba(253,248,238,.93)">không nhánh nào “tiến hóa để” làm gì</Headline>
      </AbsoluteFill>
    </>
  );
};

const S37: Scene = () => (
  <>
    <Night a="#1c2836" b="#070b10" />
    <Headline at={ph(37, 0)} top={90} size={60}>Loài người sống sót nhờ đi theo <span style={{ color: C.sand }}>NHÓM</span></Headline>
    <Chip at={ph(37, 1)} top={200} left={360} color={C.paper} size={36}>🔥 ngồi quanh lửa</Chip>
    <Chip at={ph(37, 2)} top={200} left={900} color={C.paper} size={36}>🪨 chia nhau đá sắc</Chip>
    <TimeBars top={400} max={0.6} ticks={[0.6, 0.4, 0.2, 0]} rowH={100} unit="triệu năm trước (ước lượng thô)" bars={[
      { from: 0.3, to: 0, label: "chúng ta", color: C.sea, at: ph(37, 3) },
      { from: 0.4, to: 0.04, label: "anh em châu Âu", color: C.sand, at: ph(37, 3) + 8 },
      { from: 0.3, to: 0.05, label: "anh em châu Á", color: "#c39bd3", at: ph(37, 3) + 16 },
    ]} />
    <Chip at={ph(37, 4)} top={790} left={200} color={C.paper} size={36}>🧬 một ít gen của họ vẫn còn trong nhiều người hôm nay</Chip>
    <DiagTag text="Sơ đồ đơn giản hóa · mốc thời gian gần đúng" />
  </>
);

const S38: Scene = () => (
  <>
    <Night a="#3a2420" b="#0b1418" />
    <Stamp at={ph(38, 1)} v="SAI" top={110} size={150} note="về khoa học · phiên 6" rot={5} />
    <Chip at={ph(38, 3)} top={470} left={480} color={C.paper}>⚖️ cảm xúc: ngoài thẩm quyền của tòa</Chip>
    <Chip at={ph(38, 4)} top={580} left={480} color={C.sea}>👥 loài người sinh ra để sống theo bầy</Chip>
    <Big at={ph(38, 6)} top={690} value="📱 2:00 sáng · vẫn nhắn tin" size={70} color={C.sand} />
  </>
);

// ───────────── 8. Phán quyết: hai triệu năm ─────────────
const S39: Scene = ({ d }) => (
  <>
    <Photo src={IMG.skull} d={d} credit={CR.skull} note="Bản đúc sọ người đứng thẳng, Hòa Huyện (Trung Quốc)" dim={0.45} from={{ scale: 1.05 }} to={{ scale: 1.2 }} />
    <Headline at={4} top={130} size={80} color={C.sand}>⚖️ PHÁN QUYẾT CUỐI</Headline>
    <Big at={ph(39, 1)} top={330} value="2.000.000 năm" size={140} plate />
    <Chip at={ph(39, 3)} top={620} left={760} color={C.paper}>có đúng không?</Chip>
  </>
);

const CAL_BASE = { m: 1, d: 1, label: "Trái Đất", color: C.sea };
const S40: Scene = () => (
  <>
    <Night a="#1c2836" b="#070b10" />
    <Headline at={ph(40, 0)} top={130} size={60}>Nếu cả lịch sử Trái Đất là 1 năm</Headline>
    <YearCalendar at={ph(40, 0)} top={260} marks={[{ at: ph(40, 1), m: 1, d: 1, label: "0:00 1/1: Trái Đất ra đời", color: C.sea }, { at: ph(40, 3), m: 3, d: 27, label: "27/3: vi khuẩn" },
      { at: ph(40, 5), m: 12, d: 16, label: "16/12: khủng long", color: "#7fb069" }, { at: ph(40, 7), m: 12, d: 26, label: "26/12: tiểu hành tinh", color: C.coral, low: true }]} />
    <DiagTag text="Sơ đồ · tự tính theo tỷ lệ" />
  </>
);
void CAL_BASE;

const S41: Scene = () => (
  <>
    <Stars seed="v2s41" />
    <Headline at={ph(41, 0)} top={130} size={80}>Và hai triệu năm trước?</Headline>
    <EveClock at={ph(41, 1)} time="20:08" label="tối 31/12 · còn ≈ 3 giờ 52 phút" top={300} />
    <DiagTag text="Sơ đồ · tự tính theo tỷ lệ" />
  </>
);

const S42: Scene = ({ d }) => (
  <>
    <Photo src={IMG.skull} d={d} credit={CR.skull} note="Bản đúc sọ người đứng thẳng, Hòa Huyện (Trung Quốc)" dim={0.15} from={{ scale: 1.2 }} to={{ scale: 1.5, y: -3 }} />
    <Big at={4} top={150} left={70} value="2 triệu năm trước" size={90} plate />
    <Chip at={ph(42, 0)} top={330}>họ nhà người</Chip>
    <Chip at={ph(42, 1)} top={430} color={C.sea}>người đứng thẳng</Chip>
  </>
);

const S43: Scene = ({ d }) => {
  const a = ll(2, 36), g = ll(41.3, 44.4), j = ll(-7.5, 110.4);
  const f = useCurrentFrame();
  const draw = interpolate(f, [ph(43, 1), ph(43, 3) + 20], [0, 1], clamp);
  return (
    <>
      <MapView d={d} fx={1300} fy={420} s0={1.3} s1={1.6}>
        <svg width={1920} height={960} style={{ position: "absolute", inset: 0 }}>
          <path d={`M ${a.x} ${a.y} Q ${g.x - 40} ${g.y + 40} ${g.x} ${g.y} Q ${(g.x + j.x) / 2} ${g.y + 40} ${j.x} ${j.y}`} stroke={C.sand} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        </svg>
        <Dot at={ph(43, 1)} lat={2} lon={36} label="châu Phi" size={28} below />
        <Dot at={ph(43, 2)} lat={41.3} lon={44.4} label="Gruzia ~1,8 tr. năm" size={24} />
        <Dot at={ph(43, 3)} lat={-7.5} lon={110.4} label="Java" size={24} below />
      </MapView>
      <Credit text={CR.nasa} note="Bản đồ ngày nay · đường đi minh họa" />
      <Chip at={ph(43, 0)} top={150}>dáng cơ thể giống ta đầu tiên</Chip>
      <Chip at={ph(43, 1)} top={250} color={C.sea}>thường được coi là đầu tiên rời châu Phi</Chip>
    </>
  );
};

const HomoBars: React.FC<{ homo: number; sap: number }> = ({ homo, sap }) => (
  <TimeBars top={300} max={3} ticks={[3, 2, 1, 0.3, 0]} unit="triệu năm trước" bars={[
    { from: 2.8, to: 0, label: "họ nhà người", color: C.sand, at: homo },
    { from: 2.0, to: 0.1, label: "người đứng thẳng (≈)", color: "#7fb069", at: homo + 8 },
    { from: 0.3, to: 0, label: "BẠN", color: C.sea, at: sap },
  ]} />
);

const S44: Scene = () => (
  <>
    <Night a="#1c2836" b="#070b10" />
    <Headline at={0} top={110} size={60}>Họ nhà người theo thời gian</Headline>
    <HomoBars homo={ph(44, 0)} sap={1e9} />
    <Chip at={ph(44, 1)} top={760} left={200} color={C.paper}>mẫu hàm cổ nhất (Ethiopia): gần 3 triệu năm</Chip>
    <DiagTag text="Sơ đồ đơn giản hóa" />
  </>
);

const S45: Scene = () => {
  const f = useCurrentFrame();
  const sw = ph(45, 4) - 4;
  return (
    <>
      <AbsoluteFill style={{ opacity: 1 - fade(f, sw, 10) }}>
        <Night a="#1c2836" b="#070b10" />
        <Headline at={0} top={110} size={60}>Họ nhà người theo thời gian</Headline>
        <HomoBars homo={-30} sap={ph(45, 0)} />
        <Chip at={ph(45, 2)} top={760} left={200} color={C.sea}>≈ 300.000 năm · châu Phi</Chip>
        <DiagTag text="Sơ đồ đơn giản hóa" />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: fade(f, sw, 10) }}>
        <Stars seed="v2s45" />
        <EveClock at={ph(45, 4)} time="23:25" label="Bạn: 35 phút trước giao thừa" top={250} color={C.sea} />
        <DiagTag text="Sơ đồ · tự tính theo tỷ lệ" />
      </AbsoluteFill>
    </>
  );
};

const S46: Scene = () => (
  <>
    <Night a="#24303a" b="#0b1418" />
    <Stamp at={ph(46, 1)} v="GẦN ĐÚNG" top={90} size={130} note="phán quyết cuối" rot={-4} />
    <Big at={ph(46, 2)} top={420} left={140} value="2.000.000" note="✅ họ nhà người" size={110} />
    <Big at={ph(46, 3)} top={420} right={140} value="300.000" note="❌ bạn (người hiện đại)" size={110} color={C.sea} />
    <Big at={ph(46, 4)} top={680} value="trẻ hơn ≈ 7 lần" size={80} color={C.coral} />
  </>
);

const S47: Scene = ({ d }) => (
  <>
    <Photo src={IMG.skull} d={d} credit={CR.skull} note="Bản đúc sọ người đứng thẳng, Hòa Huyện (Trung Quốc)" dim={0.5} from={{ scale: 1.1 }} to={{ scale: 1.3 }} />
    <Headline at={ph(47, 0)} top={130} size={64}>nỗi cô đơn hai triệu năm tuổi?</Headline>
    <Chip at={ph(47, 1)} top={270} left={640} color={C.coral}>→ không phải của bạn</Chip>
    <Big at={ph(47, 2)} top={430} value="🧳 tài sản thừa kế" note="từ các cụ người đứng thẳng" size={110} plate />
  </>
);

// ───────────── 9. Bảng điểm ─────────────
const ROWS: [string, Verdict][] = [
  ["1 · Bé nhỏ giữa vũ trụ", "ĐÚNG"], ["2 · Biển và cát qua hàng triệu năm", "GẦN ĐÚNG"], ["3 · Hóa đá bên nhau", "GẦN ĐÚNG"], ["4 · Con người và lửa", "ĐÚNG"],
  ["5 · Thời đồ đá", "SAI"], ["6 · Darwin và nỗi cô đơn", "SAI"], ["⚖️ Hai triệu năm", "GẦN ĐÚNG"],
];
const S48: Scene = () => {
  const f = useCurrentFrame();
  const hi = (v: Verdict) => (v === "ĐÚNG" ? ph(48, 1) : v === "GẦN ĐÚNG" ? ph(48, 2) : ph(48, 3));
  return (
    <>
      <Night a="#2b2418" b="#0b1418" />
      <Panel at={0} box={[300, 70, 1320, 720]} pad={34}>
        <div style={{ fontSize: 46, fontWeight: 800, marginBottom: 10 }}>📋 Bảng điểm: “Hai Triệu Năm”</div>
        {ROWS.map(([t, v], i) => {
          const on = f >= hi(v) && f < hi(v) + 40;
          return (
            <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 38, fontWeight: 700, padding: "9px 18px", borderRadius: 14, opacity: fade(f, 4 + i * 5), background: on ? "rgba(242,193,78,.35)" : i === 6 ? "rgba(0,0,0,.06)" : "transparent" }}>
              <span>{t}</span>
              <span style={{ fontWeight: 800, color: v === "GẦN ĐÚNG" ? "#a87b00" : VC[v], border: `4px solid ${v === "GẦN ĐÚNG" ? "#a87b00" : VC[v]}`, borderRadius: 10, padding: "0 14px" }}>{v}</span>
            </div>
          );
        })}
      </Panel>
    </>
  );
};

const S49: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Stars seed="v2s49" />
      <Globe r={interpolate(f, [0, d], [700, 380], clamp)} cy={interpolate(f, [0, d], [760, 540], clamp)} spin={0.6} />
      <Credit text={CR.nasa} />
      <Headline at={ph(49, 0)} top={110} size={52}>bài hát không cần chấm bằng thước của nhà địa chất</Headline>
      <Chip at={ph(49, 2)} top={260} left={300} color={C.sea}>🔭 ngẩng lên trời</Chip>
      <Chip at={ph(49, 3)} top={260} right={300} color={C.rock}>🪨 cúi xuống đá</Chip>
      <Big at={ph(49, 5)} top={420} value="mình từ đâu tới?" size={100} plate />
    </>
  );
};

const S50: Scene = ({ d }) => (
  <>
    <Paper><TreeImg d={d} s0={1.0} s1={1.3} ox="74% 38%" /></Paper>
    <DiagTag text={CR.tree} dark />
    <Headline at={ph(50, 0)} top={130} size={66} color={C.ink} pill="rgba(253,248,238,.93)">một nhánh nhỏ trên cây sự sống</Headline>
    <Headline at={ph(50, 2)} top={480} size={62} color="#c0392b" pill="rgba(253,248,238,.93)">…nhánh duy nhất biết viết bài hát về nó</Headline>
    <Headline at={ph(50, 3)} top={620} size={62} color="#1f7a46" pill="rgba(253,248,238,.93)">…và biết kiểm chứng nó ✅</Headline>
  </>
);

const S51: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [d - 20, d], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Stars seed="v2s51" />
      <Globe r={interpolate(f, [0, d], [380, 250], clamp)} cy={450} spin={0.6} />
      <Credit text={CR.nasa} />
      <Headline at={ph(51, 0)} top={100} size={64}>Bạn chấm bài hát mấy điểm / 10? 💬</Headline>
      <Headline at={ph(51, 2)} top={730} size={110} color={C.sand}>MINDTOBURN</Headline>
      <div style={{ position: "absolute", left: 0, right: 0, top: 210, textAlign: "center", fontFamily, fontSize: 30, fontWeight: 700, color: "#fff", opacity: fade(f, ph(51, 1)), textShadow: "0 2px 8px #000" }}>🎵 Nghe bài gốc “Hai Triệu Năm” (Đen ft. Biên) trên kênh chính thức của Đen</div>
    </AbsoluteFill>
  );
};

export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51];
void T; void darkCap; void MapPin; void Img; void staticFile; void Montage; void PhotoCard; void Streak; void MiniTree; void EveClock;
