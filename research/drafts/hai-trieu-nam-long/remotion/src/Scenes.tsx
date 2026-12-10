// Long "Hai Triệu Năm" — 55 narration scenes (README S01–S17). Every phrase triggers a visual change. AI stills carry "Minh họa", diagrams carry "Sơ đồ".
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

// ───────────── 1. Hai triệu năm là bao lâu? ─────────────
const S1: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [2, 40], [0, 2000000], clamp) / 1000) * 1000;
  return (
    <>
      <Montage srcs={[IMG.volcano, IMG.cell, IMG.forest, IMG.tools, IMG.skull, IMG.homann]} every={14} />
      <AbsoluteFill style={{ background: "rgba(0,0,0,.35)" }} />
      <Big at={2} top={300} value={n.toLocaleString("vi-VN")} note="năm" size={210} />
      <Chip at={ph(1, 2)} top={640} left={760} color={C.sea}>…đúng không?</Chip>
      <Credit text="Ảnh: AI (minh họa) · D. R. Braun · J. Chen · Homann Heirs" />
    </>
  );
};

const S2: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const zoom = ph(2, 1);
  const sliver = interpolate(f, [zoom, zoom + 20], [0, 1], clamp);
  return (
    <>
      <Stars seed="s2" />
      <YearCalendar at={4} top={120} dim={1 - sliver * 0.6} marks={[{ at: 10, m: 1, d: 1, label: "1/1: Trái Đất ra đời", color: C.sea }]} />
      <Headline at={ph(2, 0)} top={500} size={60}>Cả lịch sử Trái Đất = <span style={{ color: C.sand }}>1 năm</span></Headline>
      {f > zoom && <EveClock at={ph(2, 2)} time="20:08" label="→ 24:00 · chưa đầy 4 tiếng cuối" top={560} />}
    </>
  );
};

const S3: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const r = interpolate(f, [0, d], [520, 300], clamp);
  const title = ph(3, 2);
  return (
    <>
      <Stars seed="s3" />
      <Globe r={r} cy={500} />
      <Credit text={CR.nasa} />
      <Chip at={ph(3, 0)} top={130} color={C.paper}>🎵 Một bài hát Việt tên “Hai Triệu Năm”</Chip>
      <Chip at={ph(3, 1)} top={230} color={C.coral}>Hôm nay: không hát · đi kiểm tra con số</Chip>
      <FadeIn at={title} len={10}>
        <AbsoluteFill style={{ background: "rgba(0,0,0,.45)" }} />
        <Headline at={title} top={330} size={170} color={C.sand}>HAI TRIỆU NĂM</Headline>
        <Headline at={title + 8} top={540} size={54}>từ Trái Đất sơ khai đến con người</Headline>
      </FadeIn>
    </>
  );
};

// ───────────── 2. Trái Đất lúc mới sinh ─────────────
const S4: Scene = ({ d }) => (
  <>
    <Photo src={IMG.volcano} d={d} credit={AI} note={ILL} dim={0.15} from={{ scale: 1.25, x: 3 }} to={{ scale: 1.1, x: 0 }} />
    <Big at={ph(4, 0)} top={150} left={80} value="≈ 4,54 tỷ năm" note="trước: Trái Đất ra đời" size={120} />
    <Headline at={ph(4, 2)} top={520} size={96} color={C.coral}>…và nó không hề xanh</Headline>
  </>
);

const S5: Scene = ({ d }) => (
  <>
    <Photo src={IMG.volcano} d={d} credit={AI} note={ILL} dim={0.1} from={{ scale: 1.15, x: 4, y: 2 }} to={{ scale: 1.45, x: -4, y: -6 }} />
    <Chip at={ph(5, 0)} top={180} color={C.coral}>🌋 bề mặt: dung nham</Chip>
    <Chip at={ph(5, 1)} top={280} color={C.coral}>núi lửa khắp nơi</Chip>
    <Chip at={ph(5, 2)} top={380} color={C.coral}>☄️ va chạm liên tục</Chip>
    <Panel at={ph(5, 3)} box={[1060, 170, 780, 300]}>
      <div style={{ fontSize: 64, fontWeight: 800 }}>Liên đại Hỏa thành</div>
      <div style={{ fontSize: 40, fontWeight: 700, marginTop: 6, color: "#444" }}>Hadean ← <i>Hades</i>, thần cai quản địa ngục (Hy Lạp)</div>
    </Panel>
  </>
);

const S6: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <MapView d={d} fx={ll(-26.1, 116.3).x} fy={ll(-26.1, 116.3).y} s0={1.6} s1={2.6}>
        <Dot at={ph(6, 2) - 4} lat={-26.1} lon={116.3} label="Jack Hills, Tây Úc" size={24} flip />
      </MapView>
      <Credit text={CR.nasa} note="Bản đồ ngày nay" />
      <Panel at={ph(6, 1) - 4} box={[110, 170, 760, 330]}>
        <div style={{ fontSize: 46, fontWeight: 800 }}>Tinh thể zircon</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#444", marginTop: 6 }}>nhỏ hơn hạt cát · ít nhất <b style={{ color: "#b2401f" }}>4,4 tỷ năm</b></div>
        <svg width={600} height={110} style={{ marginTop: 10 }}>
          <circle cx={90} cy={55} r={46} fill="#d8c08a" stroke="#7a6230" strokeWidth={4} />
          <text x={160} y={66} fontSize={30} fontFamily={fontFamily} fontWeight={700}>hạt cát</text>
          <polygon points="380,45 392,30 404,45 398,75 386,75" fill="#c0392b" />
          <text x={430} y={66} fontSize={30} fontFamily={fontFamily} fontWeight={700}>zircon</text>
        </svg>
      </Panel>
      <Headline at={ph(6, 3)} top={790} size={64}>Không ai than nóng… <span style={{ color: C.sand, opacity: fade(f, ph(6, 4)) }}>vì chưa có ai cả.</span></Headline>
    </>
  );
};

// ───────────── 3. Sự sống đầu tiên ─────────────
const S7: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const dive = interpolate(f, [ph(7, 2) - 6, d], [1, 1.35], clamp);
  return (
    <>
      <KenBurns src={IMG.volcano} dur={ph(7, 1)} dim={0.4} blur={6} from={{ scale: 1.1 }} to={{ scale: 1.1 }} />
      <AbsoluteFill style={{ opacity: fade(f, ph(7, 1) - 6, 14), transform: `scale(${dive})` }}>
        <KenBurns src={IMG.ocean} dur={d} start={ph(7, 1)} dim={0.1} from={{ scale: 1.05, y: -3 }} to={{ scale: 1.2, y: 3 }} />
      </AbsoluteFill>
      <Credit text={AI} note={ILL} />
      <Chip at={ph(7, 0)} top={150}>🌡️ Trái Đất nguội dần</Chip>
      <Chip at={ph(7, 1)} top={250} color={C.sea}>💧 hơi nước ngưng tụ</Chip>
      <Chip at={ph(7, 2)} top={350} color={C.sea}>🌊 đại dương gần như phủ kín</Chip>
    </>
  );
};

const S8: Scene = ({ d }) => (
  <>
    <Photo src={IMG.ocean} d={d} credit={AI} note={ILL} dim={0.25} from={{ scale: 1.2, y: 2 }} to={{ scale: 1.45, y: -2 }} />
    <Headline at={ph(8, 1)} top={200} size={88}>…sự sống bắt đầu</Headline>
    <Big at={ph(8, 2)} top={350} value="?" size={260} color={C.sand} />
    <Chip at={ph(8, 4)} top={680} left={560} color={C.paper}>🤷 Khoa học: chưa biết chắc</Chip>
  </>
);

const S9: Scene = ({ d }) => (
  <>
    <Photo src={IMG.strom} d={d} credit={CR.strom} note="Stromatolite hóa thạch ở New York (Mỹ), trẻ hơn nhiều" dim={0.2} from={{ scale: 1.05 }} to={{ scale: 1.25, x: -2 }} />
    <Chip at={ph(9, 0)} top={150}>Stromatolite</Chip>
    <Chip at={ph(9, 1)} top={250} color={C.sea}>mẫu cổ nhất: 3,48 tỷ năm · Tây Úc</Chip>
    <FadeIn at={ph(9, 3) - 4}><Layers at={ph(9, 3)} box={[1080, 300, 740, 520]} /></FadeIn>
  </>
);

const S10: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Photo src={IMG.strom} d={d} credit={CR.strom} dim={0.25} from={{ scale: 1.3, x: 4, y: 4 }} to={{ scale: 1.7, x: 6, y: 6 }} />
      <Headline at={ph(10, 0)} top={170} size={70}>Hóa thạch của sự sống đầu tiên trông giống…</Headline>
      <Big at={ph(10, 2)} top={380} value="một tảng đá 🪨" size={130} />
      <Chip at={ph(10, 3)} top={650} left={700} color={C.paper}>Vì nó đúng là đá.</Chip>
      <div style={{ opacity: 0 * f }} />
    </>
  );
};

const S11: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const k = ph(11, 3);
  const count = f < k ? 1 : f < k + 12 ? 2 : f < k + 24 ? 4 : 8;
  return (
    <>
      <Photo src={IMG.cell} d={d} credit={AI} note={ILL} dim={0.15} from={{ scale: 1.05 }} to={{ scale: 1.45 }} />
      <Chip at={ph(11, 0)} top={150}>≈ 3 tỷ năm: chủ yếu là sinh vật đơn bào</Chip>
      {f >= ph(11, 2) && <Big at={ph(11, 2)} top={620} right={110} value={`${count} tế bào`} size={90} color={C.paper} />}
      <Chip at={ph(11, 4)} top={260} color={C.coral}>💐 hẹn hò? không cần</Chip>
      <Chip at={ph(11, 5)} top={360} color={C.coral}>🎁 quà? không cần</Chip>
    </>
  );
};

// ───────────── 4. Cây, không phải cái thang ─────────────
const S12: Scene = ({ d }) => (
  <>
    <Night a="#22313a" b="#0b1418" />
    <Headline at={ph(12, 0)} top={120} size={60}>Hình dung phổ biến (nhưng SAI):</Headline>
    <Ladder at={ph(12, 1)} xAt={ph(12, 2) + 20} />
    <DiagTag text="Sơ đồ" />
  </>
);

const S13: Scene = ({ d }) => (
  <>
    <Paper><TreeImg d={d} s0={0.85} s1={1.05} /></Paper>
    <DiagTag text={CR.tree} dark />
    <Headline at={ph(13, 0)} top={70} size={84} color={C.ink} pill="rgba(253,248,238,.93)">Nó là một CÁI CÂY 🌳</Headline>
    <Chip at={ph(13, 2)} top={300} left={80} color={C.sea}>vi khuẩn … bạn</Chip>
    <Chip at={ph(13, 3)} top={600} left={760} color={C.sand}>cùng một gốc</Chip>
  </>
);

const S14: Scene = ({ d }) => (
  <>
    <Night a="#2a3a2e" b="#0b1418" />
    <MiniTree at={ph(14, 0)} nodeAt={ph(14, 2)} />
    <Chip at={ph(14, 3)} top={830} left={1240} color={C.coral}>họ hàng xa thôi 😅</Chip>
  </>
);

// ───────────── 5. Lục địa trôi, khủng long lên ngôi ─────────────
const S15: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Stars seed="s15" />
      <Globe r={interpolate(f, [0, d], [330, 380], clamp)} cx={620} cy={500} spin={0.8} />
      <PhotoCard src={IMG.panNow} at={ph(15, 1)} box={[1120, 150, 560, 700]} pos="50% 50%" />
      <Credit text={`${CR.nasa} · ${CR.panNow}`} note="Sơ đồ: lục địa trôi" />
    </>
  );
};

const S16: Scene = ({ d }) => (
  <>
    <Photo src={IMG.pan200} d={d} credit={CR.pan200} note="Sơ đồ: Pangaea ~200 triệu năm trước" dim={0} from={{ scale: 1.0 }} to={{ scale: 1.25, x: -3 }} />
    <Big at={ph(16, 0)} top={150} left={70} value="≈ 335 triệu năm trước" size={70} plate />
    <Headline at={ph(16, 2)} top={760} size={84} color={C.sand} pill="rgba(5,10,16,.68)">Siêu lục địa PANGAEA</Headline>
  </>
);

const S17: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const x = fade(f, ph(17, 1), 40);
  const fit = ll(0, -20);
  return (
    <>
      <AbsoluteFill style={{ opacity: 1 - x }}><Photo src={IMG.pan200} d={d} dim={0} from={{ scale: 1.25, x: -3 }} to={{ scale: 1.3, x: -3 }} /></AbsoluteFill>
      <AbsoluteFill style={{ opacity: x }}>
        <MapView d={d} fx={fit.x} fy={fit.y} s0={1.1} s1={1.9}>
          <div style={{ position: "absolute", left: fit.x - 150, top: fit.y - 170, width: 300, height: 380, borderRadius: "50%", border: `8px dashed ${C.sand}`, opacity: fade(f, ph(17, 4)) }} />
        </MapView>
      </AbsoluteFill>
      <Credit text={x < 0.5 ? CR.pan200 : CR.nasa} note={x < 0.5 ? "Sơ đồ" : "Bản đồ ngày nay"} />
      <Chip at={ph(17, 2)} top={150} color={C.sea}>vài cm / năm</Chip>
      <Chip at={ph(17, 3)} top={250}>💅 ≈ tốc độ móng tay mọc</Chip>
      <Chip at={ph(17, 5)} top={760} left={1200} color={C.paper}>🧩 Nam Mỹ + châu Phi</Chip>
    </>
  );
};

const S18: Scene = ({ d }) => (
  <>
    <Photo src={IMG.forest} d={d} credit={AI} note={ILL} dim={0.1} from={{ scale: 1.05, x: 3 }} to={{ scale: 1.15, x: -3 }} />
    <Chip at={ph(18, 1)} top={150}>🦕 khủng long thống trị</Chip>
    <Big at={ph(18, 2)} top={250} left={80} value="> 130 triệu năm" note="≈ 201 → 66 triệu năm trước" size={110} />
  </>
);

const S19: Scene = ({ d }) => (
  <>
    <Photo src={IMG.forest} d={d} credit={AI} note={ILL} dim={0.15} from={{ scale: 1.15, x: -3 }} to={{ scale: 1.5, x: -12, y: 8 }} />
    <Chip at={ph(19, 0)} top={150} color={C.ok}>🌿 rừng dương xỉ</Chip>
    <Chip at={ph(19, 1)} top={250}>cổ dài · hàng chục tấn</Chip>
    <PhotoCard src={IMG.trex} at={ph(19, 2)} box={[120, 360, 640, 460]} label="Xương: bản đúc T. rex “Stan”" pos="50% 40%" rot={-2} />
    <PhotoCard src={IMG.foot} at={ph(19, 3)} box={[1140, 360, 660, 460]} label="Dấu chân · Daegu (Hàn Quốc)" pos="50% 60%" rot={2} />
    <div style={{ position: "absolute", left: 36, bottom: 150, fontFamily, fontSize: 20, color: "rgba(255,255,255,.8)", opacity: fade(useCurrentFrame(), ph(19, 2)) }}>{CR.trex} · {CR.foot}</div>
  </>
);

const S20: Scene = ({ d }) => (
  <>
    <Photo src={IMG.trex} d={d} credit={CR.trex} note="Bản đúc T. rex “Stan”, Bảo tàng Manchester" dim={0.55} blur={4} from={{ scale: 1.1 }} to={{ scale: 1.2 }} />
    <Chip at={ph(20, 0)} top={130}>😄 Một chuyện vui</Chip>
    <TimeBars top={330} max={160} ticks={[150, 100, 66, 0]} rowH={120} bars={[
      { from: 155, to: 145, label: "Stegosaurus", color: "#7fb069", at: ph(20, 1) },
      { from: 69.4, to: 66, label: "T. rex", color: C.coral, at: ph(20, 1) + 10 },
      { from: 0.6, to: 0, label: "Bạn", color: C.sea, at: ph(20, 3) },
    ]} />
    <Chip at={ph(20, 2)} top={740} left={420} color={C.sand}>Stego → T. rex: &gt; 75 triệu năm</Chip>
    <Chip at={ph(20, 3)} top={830} left={420} color={C.sea}>T. rex → bạn: 66 triệu năm</Chip>
  </>
);

const S21: Scene = ({ d }) => {
  const c = ll(21.3, -89.5);
  return (
    <>
      <MapView d={d} fx={c.x} fy={c.y} s0={1.3} s1={2.4}>
        <Streak at={ph(21, 1)} len={18} x={c.x} y={c.y} />
        <Dot at={ph(21, 1) + 18} lat={21.3} lon={-89.5} label="Chicxulub (Mexico)" size={30} />
      </MapView>
      <Credit text={CR.nasa} note="Bản đồ ngày nay" />
      <Big at={ph(21, 0)} top={150} left={70} value="66 triệu năm trước" size={84} />
      <Chip at={ph(21, 1) + 20} top={620} color={C.coral}>☄️ tiểu hành tinh rộng 10–15 km</Chip>
      <Big at={ph(21, 2)} top={520} right={90} value="¾ số loài" note="biến mất" size={110} color={C.coral} />
    </>
  );
};

const S22: Scene = ({ d }) => (
  <>
    <Photo src={IMG.trex} d={d} credit={CR.trex} dim={0.35} from={{ scale: 1.2, y: 4 }} to={{ scale: 1.5, y: 8 }} />
    <Chip at={ph(22, 0)} top={150} color={C.coral}>khủng long không bay: tuyệt chủng</Chip>
    <Chip at={ph(22, 1)} top={250} color={C.sea}>🐦 chim: còn</Chip>
    <Headline at={ph(22, 2)} top={400} size={92}>chim = <span style={{ color: C.sand }}>khủng long</span></Headline>
    <Big at={ph(22, 4)} top={600} right={120} value="🍗" note="khủng long rán?" size={130} />
  </>
);

// ───────────── 6. Lửa và đá ─────────────
const S23: Scene = ({ d }) => {
  const a = ll(2, 25);
  return (
    <>
      <MapView d={d} fx={a.x} fy={a.y} s0={1.2} s1={2.2} />
      <Credit text={CR.nasa} note="Bản đồ ngày nay" />
      <Chip at={ph(23, 0)} top={150}>⏩ vài triệu năm gần đây</Chip>
      <Chip at={ph(23, 1)} top={250} color={C.sea}>📍 châu Phi</Chip>
      <Chip at={ph(23, 2)} top={350} color={C.paper}>các loài họ người đi bằng hai chân</Chip>
    </>
  );
};

const FireTag: React.FC = () => <Credit text="Hình vẽ trong video" note="Minh họa" />;
const S24: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Campfire zoom={interpolate(f, [0, d], [1.25, 1.05], clamp)} />
      <FireTag />
      <Big at={ph(24, 1)} top={130} left={80} value="🔥 LỬA" size={140} />
      <Panel at={ph(24, 3)} box={[1000, 160, 840, 290]}>
        <div style={{ fontSize: 44, fontWeight: 800 }}>Hang Wonderwerk · Nam Phi</div>
        <div style={{ fontSize: 36, fontWeight: 700, color: "#444", marginTop: 8 }}>dùng lửa: ≈ 1 triệu năm trước</div>
        <div style={{ fontSize: 32, fontWeight: 700, color: "#b2401f", marginTop: 6, opacity: fade(f, ph(24, 5)) }}>có thể sớm hơn (còn tranh luận)</div>
      </Panel>
    </>
  );
};

const S25: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const spark = Math.max(0, Math.sin((f - ph(25, 1)) * 0.5)) * (f > ph(25, 1) && f < ph(25, 2) ? 1 : 0);
  return (
    <>
      <Campfire zoom={1.05} people={false} />
      <AbsoluteFill style={{ background: "rgba(0,0,0,.45)" }} />
      <FireTag />
      <Chip at={ph(25, 0)} top={150}>Tự TẠO ra lửa</Chip>
      <Chip at={ph(25, 1)} top={250} color={C.paper}>🪨 đá lửa + quặng pyrit = ✨</Chip>
      <div style={{ position: "absolute", left: 1350, top: 250, fontSize: 120, opacity: spark }}>✨</div>
      <Big at={ph(25, 2)} top={420} left={80} value="≈ 400.000 năm trước" note="bằng chứng chắc chắn sớm nhất · nước Anh" size={100} />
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

const S27: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const hit = ph(27, 3);
  const k = interpolate(f, [hit, hit + 8, hit + 10], [0, 1, 0.9], clamp);
  return (
    <>
      <Photo src={IMG.tools} d={d} credit={CR.tools} note="Ảnh từ bài báo khoa học (Braun và cộng sự, 2019)" dim={0.2} pos="80% 50%" from={{ scale: 1.05 }} to={{ scale: 1.2, x: -3 }} />
      <Headline at={ph(27, 0)} top={150} size={84}>Nhưng trước cả lửa… <span style={{ color: C.sand }}>đã có ĐÁ</span></Headline>
      <Chip at={ph(27, 2)} top={300}>Công cụ Oldowan</Chip>
      <div style={{ position: "absolute", left: 120 + k * 260, top: 430, fontSize: 130, opacity: fade(f, hit - 6) }}>🪨</div>
      <div style={{ position: "absolute", left: 520, top: 430, fontSize: 130, opacity: fade(f, hit - 6) }}>🪨</div>
      <Chip at={ph(27, 4)} top={620} left={480} color={C.coral}>→ một cạnh sắc 🔪</Chip>
    </>
  );
};

const S28: Scene = ({ d }) => {
  const n = ll(-0.4, 34.4);
  const f = useCurrentFrame();
  const part2 = ph(28, 4) - 6;
  return (
    <>
      <AbsoluteFill style={{ opacity: 1 - fade(f, part2, 10) }}>
        <MapView d={part2 + 10} fx={n.x} fy={n.y} s0={1.6} s1={3.2}>
          <Dot at={ph(28, 0) + 10} lat={-0.4} lon={34.4} label="Nyayanga, Kenya" size={24} below />
        </MapView>
        <Credit text={CR.nasa} note="Bản đồ ngày nay" />
        <Big at={ph(28, 0)} top={140} left={70} value="≈ 2,9 triệu năm" note="bộ công cụ Oldowan cổ nhất được biết" size={100} plate />
        <Panel at={ph(28, 1)} box={[1040, 150, 800, 260]}>
          <div style={{ fontSize: 42, fontWeight: 800 }}>nằm cạnh răng <i>Paranthropus</i></div>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#444", marginTop: 8 }}>một nhánh họ người khác</div>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#b2401f", marginTop: 4, opacity: fade(f, ph(28, 3)) }}>không phải tổ tiên trực tiếp của ta</div>
        </Panel>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: fade(f, part2, 10) }}>
        <Photo src={IMG.tools} d={d - part2} start={part2} credit={CR.tools} note="Công cụ Oldowan, Bokol Dora (Ethiopia), > 2,58 triệu năm" dim={0.2} pos="85% 40%" from={{ scale: 1.6, x: -12 }} to={{ scale: 1.9, x: -16 }} />
        <Big at={ph(28, 4)} top={160} left={80} value="> 1 triệu năm" note="cùng một kiểu dao" size={110} plate />
        <Chip at={ph(28, 5)} top={520} color={C.coral}>📱 điện thoại của bạn: 3–5 năm?</Chip>
      </AbsoluteFill>
    </>
  );
};

// ───────────── 7. Hai lần bị giáng chức ─────────────
const S29: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Stars seed="s29" n={420} />
      <AbsoluteFill style={{ transform: `translateY(${interpolate(f, [0, d], [0, -40], clamp)}px)` }} />
      <Headline at={ph(29, 1)} top={300} size={80}>con người ngẩng lên trời…</Headline>
      <Big at={ph(29, 3)} top={460} value="mình đang ở đâu?" size={110} />
    </>
  );
};

const S30: Scene = ({ d }) => (
  <>
    <Photo src={IMG.homann} d={d} credit={CR.homann} note="Bản đồ in 1753, không phải bản vẽ của Copernicus" dim={0.15} pos="50% 55%" from={{ scale: 1.1 }} to={{ scale: 2.1, y: -4 }} />
    <Big at={ph(30, 0)} top={140} left={70} value="1543" size={150} plate />
    <Chip at={ph(30, 1)} top={330}>Copernicus: ☀️ Mặt Trời ở trung tâm</Chip>
    <Chip at={ph(30, 2)} top={430} color={C.coral}>🌍 Trái Đất: không phải</Chip>
  </>
);

const S31: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Photo src={IMG.galileo} d={d} credit={CR.galileo} dim={0.2} pos="50% 25%" from={{ scale: 1.05, x: -12 }} to={{ scale: 1.2, x: -14 }} />
      <Big at={ph(31, 0)} top={140} left={70} value="1610" size={150} />
      <Jupiter at={ph(31, 1) + 6} />
      <Chip at={ph(31, 3)} top={760} left={1000} color={C.paper}>không phải mọi thứ quay quanh ta</Chip>
      <FadeIn at={ph(31, 4)}>
        <AbsoluteFill style={{ background: "rgba(0,0,0,.55)" }} />
        <Headline at={ph(31, 4)} top={250} size={90} color={C.coral}>Trái Đất bị giáng chức</Headline>
        <Headline at={ph(31, 5)} top={420} size={70}><s>trung tâm vũ trụ</s></Headline>
        <Headline at={ph(31, 6)} top={540} size={80} color={C.sand}>→ hành tinh thứ 3</Headline>
      </FadeIn>
      <div style={{ opacity: 0 * f }} />
    </>
  );
};

const S32: Scene = ({ d }) => (
  <>
    <Photo src={IMG.darwin} d={d} credit={CR.darwin} dim={0.15} pos="50% 30%" from={{ scale: 1.05, x: 10 }} to={{ scale: 1.25, x: 12 }} />
    <Big at={ph(32, 0)} top={140} right={80} value="1859" size={150} />
    <Chip at={ph(32, 1)} top={340} right={80}>📖 Nguồn gốc các loài</Chip>
    <Chip at={ph(32, 2)} top={440} right={80} color={C.sea}>chung tổ tiên</Chip>
    <Chip at={ph(32, 3)} top={540} right={80} color={C.ok}>chọn lọc tự nhiên</Chip>
  </>
);

const S33: Scene = ({ d }) => (
  <>
    <Paper />
    <Photo src={IMG.finch} d={d} credit="" dim={0} from={{ scale: 0.92 }} to={{ scale: 1.05 }} />
    <DiagTag text={`${CR.finch} · Sơ đồ`} dark />
    <Chip at={ph(33, 0)} top={60} left={60} color={C.sea}>Sẻ Galápagos</Chip>
    <Chip at={ph(33, 1)} top={160} left={60}>mỏ khác nhau ↔ thức ăn khác nhau</Chip>
    <Chip at={ph(33, 3)} top={700} left={420} color={C.coral}>⛵ trên tàu Beagle: Darwin chưa thấy chúng quan trọng 🤷</Chip>
  </>
);

// ───────────── 8. Chỉ là một nhánh ─────────────
const S34: Scene = ({ d }) => {
  const a = usePop(ph(34, 1), 9), b = usePop(ph(34, 2), 9);
  const stamp = (p: number, t: string, top: number, rot: number) => (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", opacity: p, transform: `scale(${2 - p}) rotate(${rot}deg)` }}>
      <span style={{ fontFamily, fontWeight: 800, fontSize: 70, color: C.coral, border: `8px solid ${C.coral}`, borderRadius: 18, padding: "10px 34px", background: "rgba(0,0,0,.5)" }}>{t}</span>
    </div>
  );
  return (
    <>
      <Stars seed="s34" />
      <Globe r={260} cx={960} cy={520} />
      <Headline at={ph(34, 0)} top={110} size={80}>Hai lần giáng chức</Headline>
      {stamp(a, "Trái Đất ≠ trung tâm", 330, -4)}
      {stamp(b, "Con người ≠ ngoại lệ", 560, 3)}
    </>
  );
};

const S35: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const dot = usePop(ph(35, 4), 10);
  return (
    <>
      <Paper><TreeImg d={d} s0={2.4} s1={0.85} ox="50% 50%" /></Paper>
      <DiagTag text={`${CR.tree} · sơ đồ minh họa, không phải cây thật`} dark />
      <Chip at={ph(35, 2)} top={120} left={80} color={C.sea}>hàng triệu nhánh</Chip>
      <div style={{ position: "absolute", left: 1385, top: 395, width: 34, height: 34, borderRadius: "50%", background: C.coral, border: "5px solid #fff", boxShadow: `0 0 ${20 + 10 * Math.sin(f * 0.3)}px ${C.coral}`, transform: `scale(${dot})` }} />
      <div style={{ position: "absolute", left: 1430, top: 380, fontFamily, fontWeight: 800, fontSize: 44, color: "#c0392b", opacity: dot }}>← người (đâu đó)</div>
    </>
  );
};

const S36: Scene = ({ d }) => (
  <>
    <Paper><TreeImg d={d} s0={0.85} s1={0.9} dim={0.75} /></Paper>
    <DiagTag text={CR.tree} dark />
    <Big at={ph(36, 0)} top={240} value="> 99,9%" note="các loài từng sống: đã tuyệt chủng" size={220} color="#c0392b" />
    <Chip at={ph(36, 3)} top={640} left={650} color={C.sand}>chúng chỉ đến trước ⏳</Chip>
  </>
);

const S37: Scene = ({ d }) => (
  <>
    <Paper><TreeImg d={d} s0={1.6} s1={2.0} ox="74% 38%" /></Paper>
    <DiagTag text={CR.tree} dark />
    <Headline at={ph(37, 0)} top={150} size={70} color={C.ink} pill="rgba(253,248,238,.93)"><s>ngọn cây</s></Headline>
    <Big at={ph(37, 1)} top={360} value="🌿 một chiếc lá" note="còn đang xanh" size={120} color={C.ok} plate />
  </>
);

// ───────────── 9. Lịch sử Trái Đất trong một năm ─────────────
const S38: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Night a="#1c2836" b="#070b10" />
      <AbsoluteFill style={{ opacity: 1 - fade(f, ph(38, 1), 12) }}>
        <Paper />
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <Img src={staticFile(IMG.clock)} style={{ height: 860, transform: `scale(${interpolate(f, [0, ph(38, 1)], [1, 1.1], clamp)})` }} />
        </AbsoluteFill>
        <DiagTag text={`${CR.clock} · Sơ đồ đồng hồ địa chất (tiếng Tây Ban Nha)`} dark />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: fade(f, ph(38, 1), 12) }}>
        <Headline at={ph(38, 1)} top={130} size={60}>4,54 tỷ năm → <span style={{ color: C.sand }}>1 năm dương lịch</span></Headline>
        <YearCalendar at={ph(38, 1)} top={260} marks={[{ at: ph(38, 3), m: 1, d: 1, label: "0:00 1/1: Trái Đất ra đời", color: C.sea }]} />
        <DiagTag text="Sơ đồ · tự tính theo tỷ lệ" />
      </AbsoluteFill>
    </>
  );
};

const CAL_BASE = { m: 1, d: 1, label: "Trái Đất", color: C.sea };
const S39: Scene = () => (
  <>
    <Night a="#1c2836" b="#070b10" />
    <Headline at={0} top={130} size={60}>Nếu cả lịch sử Trái Đất là 1 năm</Headline>
    <YearCalendar at={0} top={260} marks={[{ ...CAL_BASE, at: 0 }, { at: ph(39, 0), m: 3, d: 27, label: "27/3: stromatolite" }, { at: ph(39, 2), m: 6, d: 19, label: "19/6: oxy tích tụ", color: C.ok }]} />
    <DiagTag text="Sơ đồ · tự tính theo tỷ lệ" />
  </>
);

const S40: Scene = () => (
  <>
    <Night a="#1c2836" b="#070b10" />
    <Headline at={0} top={130} size={60}>Nếu cả lịch sử Trái Đất là 1 năm</Headline>
    <YearCalendar at={0} top={260} marks={[{ ...CAL_BASE, at: 0 }, { at: 0, m: 3, d: 27, label: "stromatolite" }, { at: 0, m: 6, d: 19, label: "oxy", color: C.ok },
      { at: ph(40, 0), m: 11, d: 18, label: "18/11: kỷ Cambri", color: C.paper }, { at: ph(40, 2), m: 12, d: 16, label: "16/12: khủng long", color: "#7fb069" }, { at: ph(40, 4), m: 12, d: 26, label: "26/12: tiểu hành tinh", color: C.coral, low: true }]} />
    <DiagTag text="Sơ đồ · tự tính theo tỷ lệ" />
  </>
);

const S41: Scene = () => (
  <>
    <Stars seed="s41" />
    <Headline at={ph(41, 0)} top={130} size={80}>Và hai triệu năm?</Headline>
    <EveClock at={ph(41, 1)} time="20:08" label="tối 31/12 · còn ≈ 3 giờ 52 phút" top={300} />
  </>
);

const S42: Scene = () => {
  const f = useCurrentFrame();
  const t = f < ph(42, 3) ? "23:59:22" : f < ph(42, 5) ? "23:59:57" : "23:59:59";
  const lbl = f < ph(42, 3) ? "chữ viết (~5.000 năm): < 40 giây cuối" : f < ph(42, 5) ? "Copernicus (1543): ~3 giây trước giao thừa" : "Darwin (1859): ~1 giây";
  return (
    <>
      <Stars seed="s42" />
      <EveClock key={t} at={t === "23:59:22" ? ph(42, 0) : t === "23:59:57" ? ph(42, 3) : ph(42, 5)} time={t} label={lbl} top={220} color={t === "23:59:22" ? C.sand : C.coral} />
      <DiagTag text="tự tính: 4,54 tỷ năm = 1 năm" />
    </>
  );
};

// ───────────── 10. Hai triệu năm của ai? ─────────────
const S43: Scene = ({ d }) => (
  <>
    <Photo src={IMG.skull} d={d} credit={CR.skull} note="Bản đúc sọ Homo erectus, Hòa Huyện (Trung Quốc)" dim={0.3} from={{ scale: 1.05 }} to={{ scale: 1.2 }} />
    <Headline at={4} top={380} size={110} color={C.sand}>✏️ Đính chính</Headline>
  </>
);

const S44: Scene = ({ d }) => (
  <>
    <Photo src={IMG.skull} d={d} credit={CR.skull} note="Bản đúc sọ Homo erectus, Hòa Huyện (Trung Quốc)" dim={0.15} from={{ scale: 1.2 }} to={{ scale: 1.5, y: -3 }} />
    <Big at={ph(44, 0)} top={150} left={70} value="2 triệu năm trước" size={90} />
    <Chip at={ph(44, 1)} top={300}>chi <i>Homo</i> (họ nhà người)</Chip>
    <Chip at={ph(44, 2)} top={400} color={C.sea}><i>Homo erectus</i> = người đứng thẳng</Chip>
  </>
);

const S45: Scene = ({ d }) => {
  const a = ll(2, 36), g = ll(41.3, 44.4), j = ll(-7.5, 110.4);
  const f = useCurrentFrame();
  const draw = interpolate(f, [ph(45, 1), ph(45, 2) + 20], [0, 1], clamp);
  return (
    <>
      <MapView d={d} fx={1300} fy={420} s0={1.3} s1={1.6}>
        <svg width={1920} height={960} style={{ position: "absolute", inset: 0 }}>
          <path d={`M ${a.x} ${a.y} Q ${g.x - 40} ${g.y + 40} ${g.x} ${g.y} Q ${(g.x + j.x) / 2} ${g.y + 40} ${j.x} ${j.y}`} stroke={C.sand} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        </svg>
        <Dot at={ph(45, 1)} lat={2} lon={36} label="châu Phi" size={28} below />
        <Dot at={ph(45, 2)} lat={41.3} lon={44.4} label="Dmanisi ~1,8 tr. năm" size={24} />
        <Dot at={ph(45, 2) + 10} lat={-7.5} lon={110.4} label="Java" size={24} below />
      </MapView>
      <Credit text={CR.nasa} note="Bản đồ ngày nay · đường đi minh họa" />
      <Chip at={ph(45, 0)} top={150}>dáng cơ thể giống ta đầu tiên</Chip>
      <Chip at={ph(45, 1)} top={250} color={C.sea}>thường được coi là đầu tiên rời châu Phi</Chip>
    </>
  );
};

const HomoBars: React.FC<{ step: number; s: number }> = ({ step, s }) => (
  <TimeBars top={300} max={3} ticks={[3, 2, 1, 0.3, 0]} unit="triệu năm trước" bars={[
    { from: 2.8, to: 0, label: "chi Homo", color: C.sand, at: step >= 1 ? s : 1e9 },
    { from: 2.0, to: 0.1, label: "Homo erectus (≈)", color: "#7fb069", at: step >= 1 ? s + 8 : 1e9 },
    { from: 0.3, to: 0, label: "Homo sapiens", color: C.sea, at: step >= 2 ? s : 1e9 },
  ]} />
);

const S46: Scene = () => (
  <>
    <Night a="#1c2836" b="#070b10" />
    <Headline at={0} top={110} size={60}>Họ nhà người theo thời gian</Headline>
    <HomoBars step={1} s={ph(46, 0)} />
    <Chip at={ph(46, 1)} top={760} left={200} color={C.paper}>mẫu hàm cổ nhất (Ethiopia): ≈ 2,8 triệu năm</Chip>
    <DiagTag text="Sơ đồ đơn giản hóa" />
  </>
);

const S47: Scene = () => (
  <>
    <Night a="#1c2836" b="#070b10" />
    <Headline at={0} top={110} size={60}>Họ nhà người theo thời gian</Headline>
    <TimeBars top={300} max={3} ticks={[3, 2, 1, 0.3, 0]} unit="triệu năm trước" bars={[
      { from: 2.8, to: 0, label: "chi Homo", color: C.sand, at: -30 },
      { from: 2.0, to: 0.1, label: "Homo erectus (≈)", color: "#7fb069", at: -30 },
      { from: 0.3, to: 0, label: "Homo sapiens: CHÚNG TA", color: C.sea, at: ph(47, 0) },
    ]} />
    <Chip at={ph(47, 2)} top={760} left={200} color={C.sea}>≈ 300.000 năm · châu Phi</Chip>
    <DiagTag text="Sơ đồ đơn giản hóa" />
  </>
);

const S48: Scene = () => (
  <>
    <Night a="#24303a" b="#0b1418" />
    <Big at={ph(48, 1)} top={150} left={120} value="2.000.000" note="tuổi của họ nhà người (chi Homo)" size={130} />
    <Big at={ph(48, 2)} top={150} right={120} value="300.000" note="tuổi của bạn (Homo sapiens)" size={130} color={C.sea} />
    <Big at={ph(48, 3)} top={520} value="trẻ hơn ≈ 7 lần" size={110} color={C.coral} />
  </>
);

const S49: Scene = () => (
  <>
    <Night a="#1c2836" b="#070b10" />
    <Headline at={ph(49, 1)} top={110} size={64}>Ta từng không đơn độc</Headline>
    <TimeBars top={300} max={0.6} ticks={[0.6, 0.4, 0.2, 0]} unit="triệu năm trước (ước lượng thô)" bars={[
      { from: 0.3, to: 0, label: "Homo sapiens", color: C.sea, at: ph(49, 1) },
      { from: 0.4, to: 0.04, label: "Neanderthal", color: C.sand, at: ph(49, 2) },
      { from: 0.3, to: 0.05, label: "Denisova", color: "#c39bd3", at: ph(49, 3) },
    ]} />
    <Chip at={ph(49, 5)} top={760} left={200} color={C.paper}>🧬 một ít gen của họ vẫn còn trong nhiều người hôm nay</Chip>
    <DiagTag text="Sơ đồ đơn giản hóa · mốc thời gian gần đúng" />
  </>
);

const S50: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Stars seed="s50" />
      <Globe r={300} cx={960} cy={560} spin={0.5} />
      <Big at={ph(50, 0)} top={150} value="🎵 2.000.000" size={110} color={`rgba(242,193,78,${1 - 0.6 * fade(f, ph(50, 1))})`} />
      <Big at={ph(50, 2)} top={330} value="300.000" note="con số chính xác cho bạn" size={150} color={C.sea} />
      <Chip at={ph(50, 3)} top={760} left={560} color={C.paper}>…vẫn đủ cho một bài hát rất dài 🎶</Chip>
    </>
  );
};

// ───────────── 11. Về lại hành tinh xanh ─────────────
const S51: Scene = ({ d }) => (
  <>
    <Photo src={IMG.ocean} d={d} credit={AI} note={ILL} dim={0.35} from={{ scale: 1.4, y: -3 }} to={{ scale: 1.05, y: 2 }} />
    <Chip at={ph(51, 1)} top={170} color={C.paper}>❓ Sự sống bắt đầu thế nào?</Chip>
    <Chip at={ph(51, 2)} top={280} color={C.paper}>❓ Loài người đầu tiên: chính xác khi nào?</Chip>
    <Chip at={ph(51, 3)} top={420} color={C.sand}>🦴 mỗi hóa thạch mới → viết lại một trang</Chip>
  </>
);

const S52: Scene = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Stars seed="s52" />
      <Globe r={interpolate(f, [0, d], [700, 380], clamp)} cy={interpolate(f, [0, d], [760, 520], clamp)} spin={0.6} />
      <Credit text={CR.nasa} />
      <Headline at={ph(52, 2)} top={120} size={70}>…trên cùng một hòn đá xanh</Headline>
    </>
  );
};

const S53: Scene = () => {
  const starts = [0, 1, 2, 3, 4, 5].map((i) => ph(53, i));
  const f = useCurrentFrame();
  const i = Math.max(0, starts.filter((s) => f >= s - 3).length - 1);
  const src = [IMG.volcano, IMG.cell, IMG.forest, IMG.tools, IMG.galileo][Math.min(i, 4)];
  return (
    <>
      {i < 5 ? (
        <KenBurns key={i} src={src} start={starts[i]} dur={40} dim={0.15} pos={i === 4 ? "50% 22%" : "center"} from={{ scale: 1.15 }} to={{ scale: 1.3 }} />
      ) : (
        <>
          <Stars seed="s53" />
          <div style={{ position: "absolute", left: 610, top: 170, width: 700, height: 440, borderRadius: 26, border: "14px solid #222", background: "#0a1420", overflow: "hidden", boxShadow: "0 0 80px rgba(80,160,255,.5)" }}>
            <Globe r={180} cx={350} cy={220} glow={false} />
          </div>
        </>
      )}
      <Credit text={["Ảnh tạo bằng AI", "Ảnh tạo bằng AI", "Ảnh tạo bằng AI", CR.tools, CR.galileo, CR.nasa][i]} note={i < 3 ? ILL : undefined} />
    </>
  );
};

const S54: Scene = ({ d }) => (
  <>
    <Paper><TreeImg d={d} s0={1.0} s1={1.3} ox="74% 38%" /></Paper>
    <DiagTag text={CR.tree} dark />
    <Headline at={ph(54, 0)} top={150} size={70} color={C.ink} pill="rgba(253,248,238,.93)">một nhánh trên cây sự sống</Headline>
    <Headline at={ph(54, 1)} top={560} size={74} color="#c0392b" pill="rgba(253,248,238,.93)">…nhánh duy nhất biết kể lại câu chuyện</Headline>
  </>
);

const S55: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [d - 20, d], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Stars seed="s55" />
      <Globe r={interpolate(f, [0, d], [380, 250], clamp)} cy={430} spin={0.6} />
      <Credit text={CR.nasa} />
      <Headline at={ph(55, 1)} top={110} size={64}>Quay về một mốc, bạn chọn mốc nào? 💬</Headline>
      <Headline at={ph(55, 3)} top={720} size={110} color={C.sand}>MINDTOBURN</Headline>
    </AbsoluteFill>
  );
};

export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55];
void T; void darkCap; void HomoBars; void MapPin;
