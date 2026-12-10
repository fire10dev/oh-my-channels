// Short: "Nếu Trái Đất là 1 năm, bạn xuất hiện lúc 23:25 đêm giao thừa" — cut from the Long "Hai Triệu Năm" (v2.3). 12 scenes.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Chip, FadeIn, fontFamily, usePop } from "./kit";
import { K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, G, Illustr, label, Night, Outro, Photo } from "./fx";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const AI = "Ảnh tạo bằng AI · Minh họa";
const SODO = "Sơ đồ: tự tính theo tỉ lệ (Trái Đất 4,54 tỷ năm = 1 năm)";
const CR = {
  skull: "Ảnh: Jonathan Chen · CC BY 4.0 · bản đúc sọ người đứng thẳng",
  trex: "Ảnh: akhenatenator · CC0 · bộ xương đúc khủng long bạo chúa",
  tools: "Ảnh: David R. Braun · CC BY-SA 2.0",
  nasa: "Ảnh: NASA Blue Marble 2002 · Public domain",
};
const SONG = "#ffb36b";

/** Digital clock card: date line + big time. */
const Clock: React.FC<{ at: number; top: number; time: string; date?: string; note?: string; color?: string; size?: number }> = ({ at, top, time, date = "31 tháng 12", note, color = G.gold, size = 200 }) => {
  const p = usePop(at, 13);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", opacity: p, transform: `scale(${0.75 + 0.25 * p})`, fontFamily }}>
      <div style={{ display: "inline-block", border: `6px solid ${color}`, borderRadius: 32, background: "rgba(8,10,14,.8)", padding: "18px 56px 26px", boxShadow: "0 16px 50px rgba(0,0,0,.6)" }}>
        <div style={{ fontSize: 46, fontWeight: 800, color: "#fff" }}>{date}</div>
        <div style={{ fontSize: size, fontWeight: 800, color, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{time}</div>
      </div>
      {note && <div style={{ marginTop: 22, fontSize: 48, fontWeight: 800, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.9)" }}>{note}</div>}
    </div>
  );
};

/** 12-month calendar grid (3 x 4). Marks light up a month with a label. */
type Mark = { m: number; at: number; text: string; color?: string };
const Calendar: React.FC<{ top?: number; marks: Mark[]; title?: string }> = ({ top = 300, marks, title = "Nếu cả lịch sử Trái Đất là 1 năm" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8], [0, 1], clamp);
  const W = 270, H = 130, gx = 30, gy = 26, x0 = (1080 - 3 * W - 2 * gx) / 2;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", top: top - 90, left: 0, right: 0, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 50, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,.9)" }}>{title}</div>
      {Array.from({ length: 12 }, (_, i) => {
        const mk = marks.filter((k) => k.m === i + 1 && f >= k.at).pop();
        const p = mk ? interpolate(f, [mk.at, mk.at + 8], [0, 1], clamp) : 0;
        const c = mk?.color ?? G.gold;
        const x = x0 + (i % 3) * (W + gx), y = top + Math.floor(i / 3) * (H + gy);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: W, height: H, borderRadius: 20, background: `rgba(14,16,20,${0.78 - 0.2 * p})`, border: `4px solid ${p ? c : "rgba(236,230,216,.35)"}`, boxShadow: p ? `0 0 ${30 * p}px ${c}` : "none", fontFamily, textAlign: "center", transform: `scale(${1 + 0.06 * p})` }}>
            <div style={{ fontSize: 34, fontWeight: 800, color: p ? c : "rgba(255,255,255,.75)", marginTop: 12 }}>Tháng {i + 1}</div>
            {mk && <div style={{ fontSize: 34, fontWeight: 800, color: "#fff", opacity: p, marginTop: 4, whiteSpace: "nowrap" }}>{mk.text}</div>}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Range bars on a 0–3 million-year axis (left = 3 tr. năm trước, right = nay). */
type Bar = { from: number; to: number; text: string; color: string; at: number };
const Ranges: React.FC<{ top: number; bars: Bar[] }> = ({ top, bars }) => {
  const f = useCurrentFrame();
  const X = (ma: number) => 120 + 840 * (1 - ma / 3);
  return (
    <svg width={1080} height={620} style={{ position: "absolute", top, left: 0 }}>
      <line x1={120} x2={960} y1={520} y2={520} stroke={K.bone} strokeWidth={5} />
      {[3, 2, 1, 0].map((t) => (
        <g key={t}>
          <line x1={X(t)} x2={X(t)} y1={508} y2={532} stroke={K.bone} strokeWidth={4} />
          <text x={X(t)} y={580} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff" style={label}>{t === 0 ? "nay" : `${t} tr. năm`}</text>
        </g>
      ))}
      {bars.map((b, i) => {
        const p = interpolate(f, [b.at, b.at + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const x1 = X(b.from), x2 = X(b.to), y = 40 + i * 150;
        return (
          <g key={i} opacity={Math.min(1, p * 2)}>
            <rect x={x1} y={y + 56} width={Math.max(14, (x2 - x1) * p)} height={52} rx={12} fill={b.color} />
            <text x={b.from < 1 ? 960 : x1} textAnchor={b.from < 1 ? "end" : "start"} y={y + 36} fontSize={44} fontWeight={800} fill={b.color} style={label}>{b.text}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** Flat Blue Marble (1920x960) cropped to Africa–Asia, with animated routes. */
const OutOfAfrica: React.FC<{ d: number; at: number }> = ({ d, at }) => {
  const f = useCurrentFrame();
  const S = 1080 / 700, ox = 980, oy = 140; // crop x 980–1680, y 140–~760
  const P = (x: number, y: number) => ({ x: (x - ox) * S, y: (y - oy) * S });
  const africa = P(1157, 469), georgia = P(1196, 260), java = P(1547, 520);
  const z = interpolate(f, [0, d], [1, 1.06], clamp);
  const r1 = interpolate(f, [at, at + 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const r2 = interpolate(f, [at + 26, at + 64], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const route = (a: { x: number; y: number }, b: { x: number; y: number }, bend: number) => `M${a.x},${a.y} Q${(a.x + b.x) / 2 + bend},${(a.y + b.y) / 2 - Math.abs(bend)} ${b.x},${b.y}`;
  const pin = (g: { x: number; y: number }, name: string, k: number, dx = 26, anchor: "start" | "end" = "start", dy = 14) => (
    <g opacity={k}>
      <circle cx={g.x} cy={g.y} r={16} fill={K.red} stroke="#fff" strokeWidth={4} />
      <text x={g.x + dx} y={g.y + dy} textAnchor={anchor} fontSize={46} fontWeight={800} fill="#fff" style={label}>{name}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#02060c" }}>
      <div style={{ position: "absolute", top: 230, left: 0, width: 1080, height: 960, overflow: "hidden", borderRadius: 0 }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 960, transform: `scale(${z})`, transformOrigin: `${africa.x}px ${africa.y}px` }}>
          <Img src={staticFile("img/s01-earth-blue-marble.png")} style={{ position: "absolute", width: 1920 * S, height: 960 * S, left: -ox * S, top: -oy * S, filter: "brightness(.8)" }} />
          <svg width={1080} height={960} style={{ position: "absolute", inset: 0 }}>
            <path d={route(africa, georgia, -60)} fill="none" stroke={G.gold} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - r1} />
            <path d={route(georgia, java, 80)} fill="none" stroke={G.gold} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - r2} />
            {pin(africa, "châu Phi", 1, -26, "end")}
            {pin(georgia, "Gruzia · ~1,8 tr. năm", r1 > 0.95 ? 1 : 0, -40, "start", -34)}
            {pin(java, "Java", r2 > 0.95 ? 1 : 0, -26, "end")}
          </svg>
        </div>
      </div>
      <div style={{ position: "absolute", top: 1150, left: 40, fontFamily, fontSize: 22, color: "rgba(255,255,255,.6)" }}>{CR.nasa} · đường đi minh họa</div>
    </AbsoluteFill>
  );
};

const Fireworks: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const cols = [G.gold, G.sea, K.red, G.ok, "#d68bff"];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {[[220, 290, 0], [860, 260, 8], [540, 170, 16], [250, 980, 22], [830, 1000, 12]].map(([x, y, dl], i) => {
        const t = interpolate(f, [at + dl, at + dl + 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const o = interpolate(f, [at + dl, at + dl + 4, at + dl + 40], [0, 1, 0], clamp);
        return (
          <g key={i} opacity={o}>
            {Array.from({ length: 14 }, (_, k) => {
              const a = (k / 14) * Math.PI * 2, r = 120 * t;
              return <line key={k} x1={x + Math.cos(a) * r * 0.45} y1={y + Math.sin(a) * r * 0.45} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke={cols[i]} strokeWidth={7} strokeLinecap="round" />;
            })}
          </g>
        );
      })}
    </svg>
  );
};

// ───────────────────────── scenes ─────────────────────────

const S1: Scene = () => (
  <>
    <Night tint="#1a2233" />
    <Chip at={ph(1, 0)} top={200} color={K.bone} size={44}>🌍 nếu Trái Đất = 1 năm</Chip>
    <Clock at={ph(1, 1)} top={360} time="23:25" note="BẠN xuất hiện" />
    <Card at={ph(1, 2)} top={880} size={60} color={G.gold}>2 triệu năm là của ai? 🤔</Card>
  </>
);
const S2: Scene = () => (
  <>
    <Night tint="#2a1f1a" />
    <Chip at={ph(2, 0)} top={220} color={SONG} size={44}>🎵 “Hai Triệu Năm” · Đen ft. Biên</Chip>
    <BigNum at={ph(2, 1)} top={400} value="2.000.000" note="năm loài người có mặt?" size={170} />
    <Stamp at={ph(2, 2)} top={800} size={88}>KIỂM CHỨNG</Stamp>
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Photo src="s03-early-earth-volcanic.webp" d={d} illustr={AI} dim={0.62} />
    <Calendar marks={[{ m: 1, at: ph(3, 1), text: "Trái Đất ra đời" }]} />
    <Card at={ph(3, 2)} top={960} size={48}>≈ 4,5 tỷ năm trước</Card>
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Photo src="s05-single-cell-division.webp" d={d} illustr={AI} dim={0.62} />
    <Calendar marks={[{ m: 1, at: 0, text: "Trái Đất" }, { m: 3, at: ph(4, 1), text: "🦠 vi khuẩn", color: G.ok }, { m: 12, at: ph(4, 3), text: "🦕 khủng long", color: G.leaf }]} />
  </>
);
const S5: Scene = ({ d }) => (
  <>
    <Photo src="s08-dinosaur-fossil.jpg" d={d} dim={0.6} />
    <Calendar marks={[{ m: 1, at: 0, text: "Trái Đất" }, { m: 3, at: 0, text: "🦠 vi khuẩn", color: G.ok }, { m: 12, at: ph(5, 1), text: "☄️ 26/12", color: K.red }]} />
    <Card at={ph(5, 2)} top={960} size={48}>khủng long biến mất</Card>
    <Illustr text={CR.trex} />
  </>
);
const S6: Scene = ({ d }) => (
  <>
    <Photo src="s15-homo-erectus-skull.jpg" d={d} dim={0.45} credit={CR.skull} />
    <Clock at={ph(6, 0)} top={200} time="20:08" note="≈ 2 triệu năm trước" size={170} />
    <Chip at={ph(6, 2)} top={760} color={G.gold} size={44}>họ nhà người · châu Phi</Chip>
    <Chip at={ph(6, 3)} top={860} left={200} color={G.sea} size={44}>người đứng thẳng</Chip>
  </>
);
const S7: Scene = ({ d }) => (
  <>
    <OutOfAfrica d={d} at={ph(7, 1)} />
    <Chip at={ph(7, 0)} top={150} color={K.bone} size={42}>dáng khá giống ta</Chip>
    <Chip at={ph(7, 1)} top={240} left={300} color={G.gold} size={42}>đầu tiên rời châu Phi</Chip>
  </>
);
const S8: Scene = ({ d }) => (
  <>
    <Photo src="s10-oldowan-tools.jpg" d={d} dim={0.45} credit={CR.tools} />
    <Chip at={ph(8, 0)} top={240} color={K.bone} size={46}>🪨 đẽo dao đá</Chip>
    <Chip at={ph(8, 1)} top={350} left={160} color={G.lava} size={46}>🔥 có lẽ biết giữ lửa</Chip>
    <BigNum at={ph(8, 2)} top={560} value="> 1,5 triệu" note="năm tồn tại" size={150} />
  </>
);
const S9: Scene = () => (
  <>
    <Night tint="#1c2430" />
    <div style={{ position: "absolute", top: 200, left: 0, right: 0, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 52, color: "#fff" }}>Họ nhà người theo thời gian</div>
    <Ranges top={320} bars={[
      { from: 2.8, to: 0, text: "họ nhà người", color: G.gold, at: 0 },
      { from: 1.9, to: 0.11, text: "người đứng thẳng", color: G.ok, at: 6 },
      { from: 0.3, to: 0, text: "BẠN · 300.000 năm", color: G.sea, at: ph(9, 1) },
    ]} />
    <Illustr text="Sơ đồ đơn giản hóa" />
  </>
);
const S10: Scene = () => (
  <>
    <Night tint="#14203a" />
    <Fireworks at={ph(10, 2)} />
    <Clock at={ph(10, 0)} top={380} time="23:25" note="35 phút trước giao thừa" color={G.sea} />
    <Illustr text={SODO} />
  </>
);
const S11: Scene = () => (
  <>
    <Night tint="#1a1a26" />
    <Chip at={ph(11, 0)} top={220} color={K.bone} size={44}>📜 toàn bộ lịch sử có chữ viết</Chip>
    <Clock at={ph(11, 1)} top={400} time="23:59:22" note="< 40 giây cuối" color={K.red} size={170} />
    <Illustr text={SODO} />
  </>
);
const S12: Scene = () => {
  const out = ph(12, 4) - 6;
  return (
    <>
      <Night tint="#22201a" />
      <FadeIn at={0} out={out}>
        <Stamp at={ph(12, 0)} top={200} size={84}>GẦN ĐÚNG</Stamp>
        <BigNum at={ph(12, 0) + 6} top={420} value="2.000.000" note="✅ họ nhà người" size={120} />
        <BigNum at={ph(12, 1)} top={640} value="300.000" note="❌ bạn: trẻ hơn ~7 lần" size={120} color={G.sea} />
        <Card at={ph(12, 3)} top={920} size={52} color={G.gold}>🎁 tài sản thừa kế</Card>
      </FadeIn>
      <Outro at={ph(12, 4)} top={360} size={92}>Bạn chấm bài hát mấy điểm / 10?</Outro>
    </>
  );
};

export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
