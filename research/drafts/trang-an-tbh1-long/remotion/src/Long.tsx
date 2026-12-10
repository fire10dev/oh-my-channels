// Long (16:9, ~5 min): "Hồ sơ TBH1 — vụ án 12.000 năm ở Tràng An". 36 scenes in 8 chapters; timing from narration.json + script.json.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import narrationJson from "./narration.json";
import script from "../script.json";
import { Bg, Captions, Chip, Credit, Crop, FadeIn, K, KenBurns, Port, Rows, Scrim, Stamp, Txt, clamp, fade, fontFamily, usePop } from "./kit";
import { DotGrid, HandChain, NeckRib, Scale, Timeline } from "./evidence";
import { AgeBar, GeoMap, Haft, Height, MuseumLabel, Options, RockFall, SeaLevel } from "./diagrams";

type Phrase = { text: string; start: number; end: number };
type Narr = { id: number; audio: string; duration: number; phrases: Phrase[] };
const narration = narrationJson as Narr[];
export const FPS = 30;
const T = (sec: number) => Math.round(sec * FPS);
const EXTRA = script.extra as Record<string, number>;
export const sceneFrames = narration.map((s) => T(s.duration + (EXTRA[String(s.id)] ?? 0)));
export const totalFrames = sceneFrames.reduce((a, b) => a + b, 0);
const sceneStart = sceneFrames.map((_, i) => sceneFrames.slice(0, i).reduce((a, b) => a + b, 0));
/** Scene-local frame at which phrase `i` (0-based) of scene `id` (1-based) starts. */
const ph = (id: number, i: number) => {
  const p = narration[id - 1].phrases;
  return T(p[Math.min(i, p.length - 1)].start);
};
type Scene = React.FC<{ d: number }>;

const PAPER = "Hình: Stimpson và cộng sự 2025, Proc. R. Soc. B · CC BY 4.0";
const HALUN = "Ảnh: Jakub Hałun · CC BY 4.0";
const MAPPD = "Bản đồ nền: Wikimedia Commons · Public domain";

/** The laid-out skeleton (paper fig. 5) turned on its side, head to the left. */
const Skeleton: React.FC<{ x: number; y: number; w: number; at?: number }> = ({ x, y, w, at = 0 }) => {
  const f = useCurrentFrame();
  const h = (w * 648) / 2150;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: fade(f, at, 14), mixBlendMode: "lighten" }}>
      <Img src={staticFile("img/paper-fig5.jpg")} style={{ position: "absolute", maxWidth: "none", width: h, height: w, left: (w - h) / 2, top: (h - w) / 2, transform: "rotate(-90deg)" }} />
    </div>
  );
};

// ───────── 00 Mở hồ sơ ─────────
const S1: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const hit = ph(1, 2);
  const flash = interpolate(f, [hit, hit + 3, hit + 16], [0, 0.6, 0], clamp);
  return (
    <>
      <KenBurns src="img/ta7.jpg" dur={d} from={{ scale: 1.04 }} to={{ scale: 1.22, y: -2 }} dim={interpolate(f, [0, hit], [0.1, 0.55], clamp)} />
      <Chip at={ph(1, 1)} x={120} y={170} size={44}>Tràng An · Ninh Bình</Chip>
      <Txt at={2} x={120} y={260} size={110} color={K.gold} w={1200}>12.000 năm trước</Txt>
      <Stamp at={hit + 8} cx={620} cy={560} size={96}>HỒ SƠ TBH1</Stamp>
      <AbsoluteFill style={{ background: K.red, opacity: flash, mixBlendMode: "multiply" }} />
      <Crop src="img/paper-fig6.jpg" rect={[462, 262, 86, 146]} box={[1320, 250, 380, 600]} at={ph(1, 3)} dur={d} zoom={1.12} />
      <Chip at={ph(1, 3) + 8} x={1350} y={870} color={K.red} fg="#fff" size={36}>hung khí: dài 18 mm</Chip>
      <Credit text={`${HALUN} · ${PAPER}`} />
    </>
  );
};
const S2: Scene = () => (
  <>
    <Bg />
    <Skeleton x={210} y={330} w={1500} />
    <Chip at={ph(2, 0)} x={200} y={170} size={46}>0 nhân chứng</Chip>
    <Chip at={ph(2, 1)} x={640} y={170} size={46}>0 camera</Chip>
    <Chip at={ph(2, 2)} x={1000} y={170} size={46} color={K.gold}>1 bộ xương</Chip>
    <Stamp at={ph(2, 3) + 20} cx={960} cy={800} size={72}>KHÁM NGHIỆM SAU 12.000 NĂM</Stamp>
    <Credit text={PAPER} />
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Bg tint="#33262a" />
    <Crop src="img/paper-fig6.jpg" rect={[455, 228, 330, 184]} box={[130, 250, 900, 500]} dur={d} zoom={1.1} />
    <Txt at={ph(3, 1)} x={1110} y={260} w={700} size={64}>Càng khám,<br />càng lạ…</Txt>
    <Txt at={ph(3, 3)} x={1110} y={470} w={720} size={72} color={K.red}>Hung khí không thuộc về nơi này?</Txt>
    <Credit text={PAPER} />
  </>
);

// ───────── 01 Hiện trường ─────────
const S4: Scene = ({ d }) => (
  <>
    <KenBurns src="img/trangan-nasa.jpg" dur={d} from={{ scale: 1.25 }} to={{ scale: 1.05 }} dim={0.5} />
    <Crop src="img/paper-fig1.jpg" rect={[262, 132, 228, 228]} box={[150, 190, 660, 660]} at={ph(4, 1)} dur={d} zoom={1.05} />
    <Chip at={ph(4, 1) + 6} x={180} y={770} color={K.red} fg="#fff" size={36}>▲ hang Thung Bình 1</Chip>
    <Txt at={ph(4, 0)} x={900} y={200} size={84} color={K.gold} w={900}>Hiện trường</Txt>
    <Txt at={ph(4, 2)} x={900} y={340} size={50} w={900}>Một ngọn núi đá vôi<br />đứng riêng giữa đồng</Txt>
    <Txt at={ph(4, 3)} x={900} y={520} size={50} w={900} color={K.bone}>Rìa tây bắc quần thể Tràng An<br />Ninh Bình</Txt>
    <Credit text={`Ảnh vệ tinh: NASA Earth Observatory · Public domain · ${PAPER}`} />
  </>
);
const S5: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const dig = interpolate(f, [ph(5, 2), ph(5, 3)], [0, 1], clamp);
  return (
    <>
      <Bg />
      <Crop src="img/paper-fig1.jpg" rect={[512, 0, 222, 366]} box={[130, 150, 500, 740]} dur={d} zoom={1.08} />
      <Chip at={ph(5, 0)} x={700} y={170} size={42}>12/2017 → 4/2018</Chip>
      <Txt at={ph(5, 1)} x={700} y={270} size={42} w={1100} color={K.bone}>Nhóm khảo cổ Việt Nam và quốc tế đào ở cửa hang</Txt>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: fade(f, ph(5, 2) - 6, 6) }}>
        <line x1={760} x2={760} y1={470} y2={470 + 360 * dig} stroke={K.gold} strokeWidth={10} strokeLinecap="round" />
        <line x1={730} x2={790} y1={470} y2={470} stroke={K.bone} strokeWidth={6} />
        <text x={810} y={480} fontFamily={fontFamily} fontWeight={700} fontSize={32} fill={K.bone}>mặt nền hang</text>
        <text x={810} y={470 + 360 * dig + 12} fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={K.gold}>−{(0.9 * dig).toFixed(1).replace(".", ",")} m</text>
      </svg>
      <Crop src="img/paper-fig2.jpg" rect={[14, 10, 208, 176]} box={[1230, 400, 560, 470]} at={ph(5, 3)} dur={d} zoom={1.1} />
      <Chip at={ph(5, 3) + 6} x={1260} y={330} color={K.red} fg="#fff" size={38}>một hộp sọ</Chip>
      <Credit text={PAPER} />
    </>
  );
};
const S6: Scene = ({ d }) => (
  <>
    <Bg />
    <Crop src="img/paper-fig2.jpg" rect={[432, 0, 312, 345]} box={[110, 140, 700, 760]} dur={d} zoom={1.04} />
    <Crop src="img/snail.jpg" rect={[0, 0, 1920, 1007]} box={[900, 150, 880, 460]} at={ph(6, 0) + 10} dur={d} />
    <Chip at={ph(6, 0) + 14} x={930} y={560} size={32} color="rgba(0,0,0,.7)" fg="#fff">Ảnh minh họa: vỏ ốc núi Cyclophorus</Chip>
    <Chip at={ph(6, 1)} x={900} y={650} size={38}>vỏ ốc · xương thú · than củi</Chip>
    <Stamp at={ph(6, 3)} cx={1340} cy={790} size={70}>ĐỐNG RÁC BẾP</Stamp>
    <Chip at={ph(6, 5)} x={1010} y={860} color={K.gold} size={40}>rác bếp &gt; vàng (với dân khảo cổ)</Chip>
    <Credit text={`${PAPER} · Ảnh ốc: H. Zell · CC BY-SA 3.0`} />
  </>
);

// ───────── 02 Nạn nhân ─────────
const S7: Scene = ({ d }) => (
  <>
    <Bg />
    <Crop src="img/paper-fig2.jpg" rect={[240, 4, 176, 182]} box={[220, 170, 640, 660]} dur={d} zoom={1.1} />
    <Txt at={ph(7, 0)} x={960} y={280} size={50} w={820} color={K.bone}>Câu hỏi đầu tiên của mọi cuộc điều tra:</Txt>
    <Txt at={ph(7, 1)} x={960} y={440} size={120} w={860} color={K.gold}>Nạn nhân<br />là ai?</Txt>
    <Credit text={PAPER} />
  </>
);
const S8: Scene = ({ d }) => (
  <>
    <Bg />
    <Crop src="img/paper-fig2.jpg" rect={[240, 4, 176, 182]} box={[220, 170, 640, 660]} dur={d} zoom={1.06} />
    <Rows x={960} y={230} w={800} size={64} kw={320} rows={[["Giới tính", "NAM", ph(8, 0) + 8]]} />
    <Chip at={ph(8, 1)} x={960} y={430} size={44}>xương to, chắc</Chip>
    <Chip at={ph(8, 2)} x={960} y={540} size={44} color={K.ok}>ADN xác nhận ✓</Chip>
    <Credit text={PAPER} />
  </>
);
const S9: Scene = () => (
  <>
    <Bg />
    <Txt at={2} x={150} y={120} size={64} color={K.gold} w={1600}>Bao nhiêu tuổi? Hỏi răng và xương.</Txt>
    <AgeBar times={[ph(9, 1), ph(9, 2), ph(9, 3), ph(9, 4), ph(9, 5), ph(9, 6)]} />
  </>
);
const S10: Scene = () => <><Bg /><Height at={ph(10, 0)} nowAt={ph(10, 1)} milkAt={ph(10, 3)} /><Chip at={ph(10, 3) + 6} x={1320} y={740} size={36} color={K.gold}>chưa ai có sữa hộp</Chip></>;
const S11: Scene = ({ d }) => (
  <>
    <Bg />
    <Crop src="img/paper-fig2.jpg" rect={[248, 100, 160, 86]} box={[150, 250, 820, 440]} dur={d} zoom={1.1} />
    <Chip at={ph(11, 1)} x={170} y={720} color={K.red} fg="#fff" size={40}>răng cửa mòn ở mặt trong</Chip>
    <Txt at={ph(11, 2)} x={1110} y={230} w={700} size={58}>Răng = “bàn tay thứ ba”</Txt>
    <Txt at={ph(11, 3)} x={1110} y={400} w={700} size={46} color={K.bone}>có lẽ để tước cây, tước sợi</Txt>
    <Chip at={ph(11, 5)} x={1110} y={590} size={44} color={K.gold}>Nha sĩ: *thở dài*</Chip>
    <Credit text={PAPER} />
  </>
);
const S12: Scene = () => (
  <>
    <Bg />
    <Skeleton x={90} y={170} w={1080} />
    <Rows x={1210} y={190} w={630} size={40} kw={230} rows={[["Bệnh tật", "gần như không", ph(12, 1)], ["Thể trạng", "khỏe mạnh", ph(12, 2)], ["Độ tuổi", "sung sức", ph(12, 3)]]} />
    <Txt at={ph(12, 4)} x={160} y={600} w={1600} size={120} color={K.red} align="center">Vậy cái gì đã giết ông?</Txt>
    <Credit text={PAPER} />
  </>
);

// ───────── 03 Vết thương ─────────
const S13: Scene = ({ d }) => (
  <>
    <Bg tint="#33262a" />
    <Crop src="img/paper-fig2.jpg" rect={[14, 10, 208, 176]} box={[130, 170, 860, 700]} dur={d} zoom={1.12} />
    <Stamp at={ph(13, 0) + 6} cx={1420} cy={280} size={64}>NGHI PHẠM #1</Stamp>
    <Txt at={ph(13, 1)} x={1070} y={420} w={720} size={84}>Hộp sọ vỡ nát</Txt>
    <Txt at={ph(13, 2)} x={1070} y={600} w={720} size={54} color={K.gold}>Bị đánh vào đầu?</Txt>
    <Credit text={PAPER} />
  </>
);
const S14: Scene = () => (
  <>
    <Bg />
    <RockFall at={ph(14, 1) - 8} dropAt={ph(14, 3)} />
    <Txt at={ph(14, 0)} x={1240} y={170} w={560} size={130} color={K.gold}>Không.</Txt>
    <Txt at={ph(14, 1)} x={1240} y={370} w={600} size={44} color={K.bone}>Một tảng đá lớn đè ngay bên trên</Txt>
    <Txt at={ph(14, 3)} x={1240} y={520} w={600} size={54}>Thủ phạm: trần hang</Txt>
    <Stamp at={ph(14, 5)} cx={1520} cy={760} size={92} color={K.ok} rot={-7}>TRẮNG ÁN</Stamp>
  </>
);
const S15: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const o = fade(f, ph(15, 1), 10);
  return (
    <>
      <Bg />
      <Crop src="img/cervrib.jpg" rect={[0, 0, 1280, 992]} box={[110, 150, 900, 700]} dur={d} zoom={1.05} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: o }}>
        <ellipse cx={330} cy={420} rx={120} ry={60} fill="none" stroke={K.red} strokeWidth={8} />
        <ellipse cx={810} cy={415} rx={120} ry={60} fill="none" stroke={K.red} strokeWidth={8} />
      </svg>
      <Chip at={ph(15, 1)} x={300} y={770} color={K.red} fg="#fff" size={38}>xương sườn cổ (mọc thừa)</Chip>
      <Txt at={ph(15, 0)} x={1090} y={160} w={740} size={58} color={K.gold}>Manh mối thật nằm ở cổ</Txt>
      <Txt at={ph(15, 2)} x={1090} y={330} w={740} size={120}>0,2–1%</Txt>
      <Txt at={ph(15, 3)} x={1090} y={480} w={740} size={42} color={K.bone}>dân số có: 1/100 đến 1/500 người</Txt>
      <Stamp at={ph(15, 5)} cx={1440} cy={730} size={110}>BỊ GÃY</Stamp>
      <Credit text={`Hình giải phẫu: Popular Science Monthly, 1884 · Public domain`} />
    </>
  );
};
const S16: Scene = () => (
  <>
    <Bg />
    <Port x={40} y={-330} s={0.92}><NeckRib at={2} ribAt={T(0.8)} hitAt={ph(16, 4)} /></Port>
    <Chip at={ph(16, 0)} x={1040} y={170} size={38}>cơ bọc kín quanh xương</Chip>
    <Txt at={ph(16, 1)} x={1040} y={280} w={800} size={48} color={K.bone}>Muốn làm gãy, phải là một vật:</Txt>
    <Chip at={ph(16, 2)} x={1040} y={400} size={56} color={K.gold}>nhỏ</Chip>
    <Chip at={ph(16, 3)} x={1230} y={400} size={56} color={K.gold}>nhọn</Chip>
    <Chip at={ph(16, 4)} x={1460} y={400} size={56} color={K.gold}>rất nhanh</Chip>
    <Txt at={ph(16, 5)} x={1040} y={560} w={800} size={50}>To hơn một chút →</Txt>
    <Txt at={ph(16, 6)} x={1040} y={640} w={800} size={72} color={K.red}>chết tại chỗ</Txt>
    <Chip at={8} x={1040} y={800} size={26} color="rgba(0,0,0,.6)" fg="#fff">Hình vẽ minh họa, không theo tỷ lệ</Chip>
  </>
);
const S17: Scene = ({ d }) => (
  <>
    <Bg tint="#33262a" />
    <Crop src="img/paper-fig6.jpg" rect={[25, 100, 220, 170]} box={[110, 230, 880, 640]} dur={d} zoom={1.12} />
    <Stamp at={ph(17, 0) + 4} cx={550} cy={160} size={64}>KHÔNG CHẾT NGAY</Stamp>
    <Txt at={ph(17, 1)} x={1070} y={250} w={760} size={56}>① Lỗ thoát mủ</Txt>
    <Txt at={ph(17, 2)} x={1070} y={330} w={760} size={46} color={K.gold}>→ nhiễm trùng</Txt>
    <Txt at={ph(17, 3)} x={1070} y={480} w={760} size={56}>② Xương không liền</Txt>
    <Txt at={ph(17, 4)} x={1070} y={560} w={760} size={46} color={K.gold}>→ cọ vào nhau thành khớp giả</Txt>
    <Credit text={PAPER} />
  </>
);
const S18: Scene = () => (
  <>
    <Bg />
    <div style={{ position: "absolute", left: 420, top: 130 }}><Timeline at={ph(18, 0)} top={0} /></div>
    <Txt at={ph(18, 1)} x={160} y={420} w={1600} size={50} align="center" color={K.bone}>Ông sống thêm có lẽ</Txt>
    <Txt at={ph(18, 1) + 8} x={160} y={490} w={1600} size={170} align="center" color={K.gold}>vài tháng</Txt>
    <Chip at={ph(18, 2)} x={380} y={760} color={K.red} fg="#fff" size={40}>vết thương mưng mủ ở cổ</Chip>
    <Chip at={ph(18, 3)} x={950} y={760} size={40}>kháng sinh: còn 12.000 năm nữa</Chip>
  </>
);
const S19: Scene = ({ d }) => (
  <>
    <Bg tint="#33262a" />
    <Crop src="img/paper-fig6.jpg" rect={[0, 0, 440, 412]} box={[130, 170, 760, 700]} dur={d} zoom={1.06} />
    <Crop src="img/paper-fig6.jpg" rect={[462, 262, 86, 146]} box={[1150, 330, 330, 540]} at={ph(19, 1)} dur={d} zoom={1.15} />
    <Stamp at={ph(19, 1) + 6} cx={1320} cy={220} size={72}>TANG VẬT #268</Stamp>
    <Credit text={PAPER} />
  </>
);

// ───────── 04 Hung khí ─────────
const S20: Scene = ({ d }) => (
  <>
    <Bg />
    <Crop src="img/paper-fig6.jpg" rect={[455, 228, 330, 184]} box={[110, 220, 900, 500]} dur={d} zoom={1.1} />
    <Rows x={1080} y={200} w={750} size={44} kw={230} rows={[["Chất liệu", "thạch anh sữa", ph(20, 0) + 6], ["Hình", "tam giác", ph(20, 1)], ["Dài", "18,28 mm", ph(20, 2)], ["Nặng", "0,4 g", ph(20, 3)]]} />
    <Chip at={ph(20, 4)} x={1080} y={600} color={K.gold} size={44}>nhẹ hơn một chiếc kẹp giấy</Chip>
    <Chip at={10} x={130} y={760} size={30} color="rgba(0,0,0,.6)" fg="#fff">4 mặt của cùng một mảnh đá · thước: 5 mm</Chip>
    <Credit text={PAPER} />
  </>
);
const S21: Scene = ({ d }) => (
  <>
    <Bg />
    <Txt at={ph(21, 0)} x={150} y={150} w={1000} size={76} color={K.gold}>Bé thế thì làm được gì?</Txt>
    <Haft at={ph(21, 2) - 6} flyAt={ph(21, 3)} />
    <Chip at={ph(21, 3) + 10} x={420} y={330} color={K.red} fg="#fff" size={48}>= đầu đạn</Chip>
    <Crop src="img/paper-fig6.jpg" rect={[618, 22, 120, 170]} box={[1320, 190, 460, 600]} at={ph(21, 4)} dur={d} zoom={1.2} />
    <Chip at={ph(21, 5)} x={1320} y={820} size={36}>ô đỏ: vết mẻ do va đập</Chip>
    <Credit text={PAPER} />
  </>
);
const S22: Scene = () => (
  <>
    <Bg />
    <Port x={0} y={-290}><DotGrid at={ph(22, 1)} quartzAt={ph(22, 2)} oneAt={ph(22, 3)} /></Port>
    <Txt at={ph(22, 0)} x={1040} y={140} w={800} size={56} color={K.gold}>Chỗ lạ nhất</Txt>
    <Txt at={ph(22, 1)} x={1040} y={250} w={800} size={100}>615 <span style={{ fontSize: 46 }}>món đồ đá</span></Txt>
    <Txt at={ph(22, 2)} x={1040} y={390} w={800} size={100} color={K.quartz}>25 <span style={{ fontSize: 46 }}>bằng thạch anh</span></Txt>
    <Txt at={ph(22, 3)} x={1040} y={530} w={800} size={100} color={K.red}>0 <span style={{ fontSize: 46 }}>món cùng kiểu chế tác</span></Txt>
    <Chip at={ph(22, 4)} x={1040} y={700} size={40}>cả vùng Tràng An cũng không</Chip>
  </>
);
const S23: Scene = ({ d }) => (
  <>
    <KenBurns src="img/milky-quartz.jpg" dur={d} from={{ scale: 1.15 }} to={{ scale: 1.3 }} dim={0.72} blur={5} />
    <Txt at={ph(23, 0)} x={160} y={170} w={1600} size={54} align="center" color={K.bone}>Như khám một hiện trường ở làng…</Txt>
    <Txt at={ph(23, 1)} x={160} y={270} w={1600} size={64} align="center">…mà nhặt được vỏ đạn của một loại súng</Txt>
    <Txt at={ph(23, 2)} x={160} y={370} w={1600} size={64} align="center" color={K.gold}>cả vùng không ai có.</Txt>
    <Stamp at={ph(23, 4)} cx={960} cy={680} size={170}>NGOẠI LAI</Stamp>
    <Chip at={ph(23, 4) + 12} x={770} y={850} size={30} color="rgba(0,0,0,.6)" fg="#fff">nguyên văn bài báo: “exotic”</Chip>
    <Credit text="Ảnh minh họa (thạch anh sữa): James St. John · CC BY 2.0" />
  </>
);

// ───────── 05 Ba hướng điều tra ─────────
const S24: Scene = () => (
  <>
    <Bg />
    <Txt at={ph(24, 0)} x={160} y={170} w={1600} size={120} align="center" color={K.gold}>Nó từ đâu tới?</Txt>
    <Options y={470} times={[ph(24, 1), ph(24, 1) + 8, ph(24, 1) + 16]} items={["Người lạ phương xa", "Hàng trao đổi", "Người trong vùng"]} />
  </>
);
const HOME: [number, number] = [20.25, 105.9];
const S25: Scene = () => {
  const f = useCurrentFrame();
  const t = ph(25, 3), a = ph(25, 4);
  return (
    <>
      <Bg />
      <GeoMap map="sea" lon={[94, 132]} lat={[26, -11.5]} box={[90, 110, 790]} credit={MAPPD}
        pins={[
          { lat: HOME[0], lon: HOME[1], name: "Tràng An", at: 4, color: K.red, size: 44 },
          { lat: 1.0, lon: 117.8, name: "Borneo", note: "~10.500 năm", at: t, dx: -22, anchor: "end" },
          { lat: -5.0, lon: 119.7, name: "Sulawesi", note: "~4.800 năm", at: t + 7, dx: 24, dy: -20 },
          { lat: -8.3, lon: 124.6, name: "Alor", note: "~12.000 năm", at: t + 14, dx: 24, dy: 30 },
        ]}
        arcs={[{ a: [1.0, 117.8], b: HOME, at: a }, { a: [-5.0, 119.7], b: HOME, at: a + 5 }, { a: [-8.3, 124.6], b: HOME, at: a + 10 }]}>
        {(geo) => <text x={geo(-10.2, 100).x} y={geo(-10.2, 100).y} fontSize={36} fontWeight={800} fill={K.gold} letterSpacing={4} opacity={fade(f, t, 10)} style={{ fontFamily, paintOrder: "stroke", stroke: "rgba(0,0,0,.85)", strokeWidth: 8 }}>INDONESIA</text>}
      </GeoMap>
      <Stamp at={2} cx={1420} cy={190} size={60}>HƯỚNG 1</Stamp>
      <Txt at={ph(25, 1)} x={1010} y={280} w={820} size={62}>Người lạ từ phương xa?</Txt>
      <Txt at={ph(25, 2)} x={1010} y={380} w={820} size={40} color={K.bone}>Mũi nhọn tí hon kiểu này mới chỉ thấy trên các đảo của Indonesia</Txt>
      <Txt at={a + 8} x={1010} y={530} w={820} size={110} color={K.gold}>&gt; 2.000 km</Txt>
      <Chip at={ph(25, 5)} x={1010} y={700} size={36}>Hà Nội → Cà Mau (đường bộ): ~2.000 km</Chip>
    </>
  );
};
const S26: Scene = ({ d }) => (
  <>
    <Bg />
    <Port x={0} y={-330}><HandChain at={ph(26, 3)} len={d - ph(26, 3) - 40} /></Port>
    <Stamp at={2} cx={1420} cy={190} size={60}>HƯỚNG 2</Stamp>
    <Txt at={ph(26, 1)} x={1010} y={290} w={820} size={62}>Người không đi,<br />nhưng hàng thì đi?</Txt>
    <Txt at={ph(26, 3)} x={1010} y={480} w={820} size={42} color={K.bone}>Đổi chác qua nhiều tay rồi mới tới Tràng An</Txt>
    <Chip at={ph(26, 5)} x={1010} y={640} color={K.gold} size={34}>Suy luận của kênh · bài báo không viết</Chip>
  </>
);
const S27: Scene = ({ d }) => (
  <>
    <Bg />
    <GeoMap map="vn" lon={[103.5, 108.1]} lat={[23.6, 19.4]} box={[90, 110, 790]} credit="Bản đồ nền: Uwe Dedering · CC BY-SA 3.0"
      pins={[
        { lat: HOME[0], lon: HOME[1], name: "Tràng An", at: 4, color: K.red, size: 40, dx: 24, dy: 40 },
        { lat: 21.03, lon: 105.85, name: "Hà Nội", at: ph(27, 5), color: K.bone, size: 36, dx: -22, anchor: "end" },
        { lat: 21.83, lon: 105.93, name: "Mái đá Ngườm", note: "Thái Nguyên", at: ph(27, 4), size: 42, dx: 24, dy: -14 },
      ]}
      arcs={[{ a: [21.03, 105.85], b: [21.83, 105.93], at: ph(27, 5) + 6, bend: -40 }]} />
    <Stamp at={2} cx={1420} cy={190} size={60}>HƯỚNG 3</Stamp>
    <Txt at={ph(27, 2)} x={960} y={280} w={880} size={58}>Dân vùng này vốn cũng biết làm?</Txt>
    <Chip at={ph(27, 5)} x={960} y={460} size={38}>cách Hà Nội ~100 km</Chip>
    <Crop src="img/microliths-obsidian-jp.jpg" rect={[0, 200, 1920, 1000]} box={[960, 560, 560, 300]} at={ph(27, 6)} dur={d} />
    <Chip at={ph(27, 6) + 6} x={1550} y={580} size={32} color={K.gold}>mảnh đá 2–3 cm</Chip>
    <Chip at={ph(27, 7)} x={1550} y={660} size={28}>18.500–10.700 năm</Chip>
    <Credit text="Ảnh minh họa (vi thạch khí ở Nhật): Pekachu · CC BY-SA 4.0" />
  </>
);
const S28: Scene = ({ d }) => (
  <>
    <KenBurns src="img/microliths-kebaran.jpg" dur={d} from={{ scale: 1.1 }} to={{ scale: 1.25 }} dim={0.6} blur={3} />
    <Txt at={ph(28, 0)} x={160} y={180} w={1600} size={60} align="center">Biết đâu câu trả lời đã nằm sẵn trong kho bảo tàng…</Txt>
    <MuseumLabel at={ph(28, 2)} x={560} y={470} small="KHO · NGĂN 12" big="mảnh tước nhỏ" />
    <Credit text="Ảnh minh họa (vi thạch khí ở Israel): Gary Todd · CC0" />
  </>
);

// ───────── 06 Thế giới của ông ─────────
const S29: Scene = () => (
  <>
    <Bg tint="#1e2c36" />
    <Chip at={ph(29, 2)} x={150} y={130} size={44} color={K.gold}>12.000 năm trước · kỷ băng hà vừa tàn</Chip>
    <SeaLevel at={2} dropAt={ph(29, 4)} />
  </>
);
const S30: Scene = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Bg tint="#1e2c36" />
      <GeoMap map="sea" lon={[101.5, 112.5]} lat={[24, 15.6]} box={[90, 110, 790]} credit={MAPPD}
        pins={[{ lat: HOME[0], lon: HOME[1], name: "Tràng An", at: 4, color: K.red, size: 40, dx: -22, anchor: "end" }]}>
        {(geo) => {
          const c = geo(19.6, 107.6), o = fade(f, ph(30, 0) + 10, 14);
          return (
            <g opacity={o}>
              <defs><pattern id="hatch" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width={8} height={16} fill="rgba(120,96,60,.75)" /></pattern></defs>
              <ellipse cx={c.x} cy={c.y} rx={118} ry={205} fill="url(#hatch)" stroke={K.gold} strokeWidth={4} strokeDasharray="10 8" transform={`rotate(-18 ${c.x} ${c.y})`} />
              <text x={c.x} y={c.y + 10} textAnchor="middle" fontSize={34} fontWeight={800} fill="#fff" style={{ fontFamily, paintOrder: "stroke", stroke: "rgba(0,0,0,.85)", strokeWidth: 8 }}>Vịnh Bắc Bộ</text>
              <text x={geo(19.2, 109.75).x} y={geo(19.2, 109.75).y} textAnchor="middle" fontSize={24} fontWeight={700} fill="#333">Hải Nam</text>
            </g>
          );
        }}
      </GeoMap>
      <Txt at={ph(30, 0)} x={1070} y={180} w={780} size={58}>Vịnh Bắc Bộ: phần lớn là đất liền</Txt>
      <Chip at={ph(30, 0) + 16} x={1070} y={350} size={30}>phần lớn vịnh ngày nay nông hơn 60 m</Chip>
      <Txt at={ph(30, 1)} x={1070} y={470} w={780} size={50} color={K.bone}>Từ Tràng An ra tới biển:</Txt>
      <Txt at={ph(30, 2)} x={1070} y={540} w={780} size={110} color={K.gold}>vài trăm km</Txt>
      <Chip at={12} x={1070} y={760} size={24} color="rgba(0,0,0,.7)" fg="#fff">Vùng gạch chéo: minh họa, không phải bờ biển cổ chính xác</Chip>
    </>
  );
};
const S31: Scene = ({ d }) => (
  <>
    <Bg />
    <Crop src="img/snail.jpg" rect={[0, 0, 1920, 1007]} box={[110, 180, 800, 520]} dur={d} zoom={1.08} />
    <Chip at={8} x={130} y={720} size={28} color="rgba(0,0,0,.7)" fg="#fff">Ảnh minh họa: ốc núi Cyclophorus</Chip>
    <Chip at={ph(31, 0)} x={990} y={170} size={42}>✗ chưa trồng lúa</Chip>
    <Chip at={ph(31, 1)} x={1400} y={170} size={42}>✗ chưa chăn nuôi</Chip>
    <Chip at={ph(31, 2)} x={990} y={290} size={42} color={K.gold}>săn thú</Chip>
    <Chip at={ph(31, 3)} x={1220} y={290} size={42} color={K.gold}>hái lượm</Chip>
    <Chip at={ph(31, 4)} x={1470} y={290} size={42} color={K.gold}>ốc núi</Chip>
    <Rows x={990} y={460} w={840} size={46} kw={280} rows={[["ADN ty thể", "cổ nhất Việt Nam", ph(31, 6)], ["Dòng mẹ", "nhóm M", ph(31, 7)], ["Thuộc về", "thợ săn bản địa ĐNA", ph(31, 7) + 14]]} />
    <Credit text="Ảnh ốc: H. Zell · CC BY-SA 3.0" />
  </>
);
const S32: Scene = ({ d }) => (
  <>
    <KenBurns src="img/halong.jpg" dur={d} from={{ scale: 1.2, y: 4 }} to={{ scale: 1.05, y: 0 }} dim={0.35} pos="50% 30%" />
    <Chip at={ph(32, 0)} x={130} y={150} size={44} color={K.gold}>8.000–4.000 năm trước</Chip>
    <Txt at={ph(32, 1)} x={130} y={250} w={1300} size={72}>Biển dâng tràn vào Tràng An</Txt>
    <Txt at={ph(32, 2)} x={130} y={360} w={1300} size={48} color={K.bone}>→ một “vịnh Hạ Long thu nhỏ”</Txt>
    <Stamp at={ph(32, 3) + 10} cx={1380} cy={700} size={70} color={K.bone}>HỒ SƠ KHÁC</Stamp>
    <Credit text="Ảnh minh họa (vịnh Hạ Long ngày nay): Kris Martyn · CC BY-SA 4.0" />
  </>
);

// ───────── 07 Kết luận? ─────────
const S33: Scene = () => (
  <>
    <Bg />
    <Port x={30} y={-360} s={0.88}><Scale at={0} tipAt={ph(33, 3)} /></Port>
    <Txt at={ph(33, 1)} x={1010} y={160} w={840} size={84} color={K.gold}>Có phải án mạng?</Txt>
    <Txt at={ph(33, 2)} x={1010} y={330} w={840} size={42} color={K.bone}>Nhóm nghiên cứu:</Txt>
    <Txt at={ph(33, 3)} x={1010} y={400} w={840} size={56}>“có lẽ” là xung đột giữa người với người</Txt>
    <Chip at={ph(33, 4)} x={1010} y={620} color={K.red} fg="#fff" size={38}>sớm nhất ở Đông Nam Á lục địa</Chip>
  </>
);
const S34: Scene = () => (
  <>
    <Bg />
    <Stamp at={ph(34, 0)} cx={480} cy={240} size={110} color={K.gold} rot={-6}>CÓ LẼ</Stamp>
    <Txt at={ph(34, 1)} x={150} y={420} w={760} size={50}>Một mũi lao lạc hướng khi đi săn?</Txt>
    <Txt at={ph(34, 2)} x={150} y={570} w={760} size={40} color={K.bone}>Về lý thuyết cũng có thể để lại vết thương như thế.</Txt>
    <div style={{ position: "absolute", left: 1000, top: 200, width: 4, height: 600, background: "rgba(255,255,255,.2)" }} />
    <Txt at={ph(34, 3)} x={1070} y={240} w={760} size={46} color={K.bone}>Việc của một thám tử tử tế:</Txt>
    <Txt at={ph(34, 4)} x={1070} y={380} w={760} size={76}>Chưa đủ chứng cứ<br /><span style={{ color: K.red }}>→ chưa kết tội.</span></Txt>
  </>
);
const S35: Scene = ({ d }) => (
  <>
    <Bg />
    <Crop src="img/paper-fig2.jpg" rect={[5, 195, 420, 252]} box={[110, 170, 1000, 620]} dur={d} zoom={1.1} />
    <Txt at={ph(35, 1)} x={1180} y={170} w={660} size={60} color={K.gold}>Ông không bị bỏ mặc</Txt>
    <Txt at={ph(35, 3)} x={1180} y={330} w={660} size={42} color={K.bone}>Vài tháng cuối đời, ai mang thức ăn, nước uống cho ông?</Txt>
    <Chip at={ph(35, 5)} x={1180} y={560} size={38}>chôn ngay trong hang</Chip>
    <Chip at={ph(35, 6)} x={1180} y={650} size={38}>nằm co</Chip>
    <Chip at={ph(35, 7)} x={1360} y={650} size={38}>hai tay kê dưới mặt</Chip>
    <Credit text={PAPER} />
  </>
);
const S36: Scene = ({ d }) => {
  const q = ph(36, 3);
  return (
    <>
      <KenBurns src="img/ta7.jpg" dur={d} from={{ scale: 1.22, y: -2 }} to={{ scale: 1.04 }} dim={0.6} />
      <Stamp at={ph(36, 1)} cx={960} cy={170} size={64}>HỒ SƠ VẪN MỞ</Stamp>
      <Txt at={q} x={160} y={270} w={1600} size={92} align="center" color={K.gold}>Mũi thạch anh ấy từ đâu tới?</Txt>
      <Options y={440} times={[ph(36, 4), ph(36, 5), ph(36, 6)]} items={["Người lạ", "Hàng trao đổi", "Người trong vùng"]} />
      <Txt at={ph(36, 7)} x={160} y={770} w={1600} size={56} align="center">Bình luận giả thuyết của bạn ↓</Txt>
      <Credit text={HALUN} />
    </>
  );
};

const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36];

// ───────── HUD: case tag, chapter name, progress bar with chapter ticks ─────────
const CHAPTERS = (script.chapters as { from: number; no: string; title: string }[]).map((c) => ({ ...c, start: sceneStart[c.from - 1] }));
const Hud: React.FC = () => {
  const f = useCurrentFrame();
  const ci = CHAPTERS.reduce((a, c, i) => (f >= c.start ? i : a), 0);
  const c = CHAPTERS[ci];
  const p = usePop(c.start, 12);
  const big = interpolate(f, [c.start, c.start + 6, c.start + 34, c.start + 44], [0, 1, 1, 0], clamp);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: 1920, background: "rgba(255,255,255,.15)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, height: 8, width: (f / totalFrames) * 1920, background: K.red }} />
      {CHAPTERS.slice(1).map((x) => <div key={x.no} style={{ position: "absolute", top: 0, left: (x.start / totalFrames) * 1920 - 2, width: 4, height: 14, background: K.bone }} />)}
      <div style={{ position: "absolute", left: 36, top: 28, display: "flex", alignItems: "center", gap: 12, fontFamily, transform: `scale(${0.9 + 0.1 * p})`, transformOrigin: "left center" }}>
        <span style={{ background: K.red, color: "#fff", fontWeight: 800, fontSize: 24, padding: "5px 14px", borderRadius: 8 }}>HỒ SƠ TBH1</span>
        <span style={{ color: "#fff", fontWeight: 700, fontSize: 24, background: "rgba(0,0,0,.5)", padding: "5px 14px", borderRadius: 8 }}>{c.no} · {c.title.toUpperCase()}</span>
      </div>
      {ci > 0 && big > 0 && (
        <div style={{ position: "absolute", left: 36, top: 84, fontFamily, fontWeight: 800, fontSize: 54, color: K.night, background: K.gold, padding: "8px 28px", borderRadius: 14, opacity: big, transform: `translateX(${(1 - big) * -60}px)`, boxShadow: "0 12px 40px rgba(0,0,0,.6)" }}>
          {c.no} · {c.title}
        </div>
      )}
    </>
  );
};

// ───────── Music: "Cave Cold Case" (Google Flow Music) looped into a bed; ducked under speech ─────────
const MUSIC_SRC = "music/cave-cold-case-bed.mp3";
const speech: boolean[] = (() => {
  const on = new Array(totalFrames).fill(false);
  narration.forEach((s, i) => s.phrases.forEach((p) => {
    for (let f = T(p.start - 0.1); f < T(p.end + 0.15); f++) on[sceneStart[i] + f] = true;
  }));
  return on;
})();
const musicVol = (() => {
  const raw = speech.map((v) => (v ? 0.15 : 0.34));
  const k = 9;
  return raw.map((_, i) => {
    let a = 0, n = 0;
    for (let j = i - k; j <= i + k; j++) if (j >= 0 && j < raw.length) { a += raw[j]; n++; }
    return (a / n) * Math.min(1, (totalFrames - i) / 45);
  });
})();

export const TbhLong: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: K.night }}>
    <Audio src={staticFile(MUSIC_SRC)} volume={(f) => musicVol[f] ?? 0} />
    {SCENES.map((Sc, i) => {
      const n = narration[i];
      return (
        <Sequence key={n.id} name={`Cảnh ${n.id}`} from={sceneStart[i]} durationInFrames={sceneFrames[i]}>
          <Sc d={sceneFrames[i]} />
          <Scrim />
          <Captions phrases={n.phrases} />
          <Audio src={staticFile(n.audio)} />
        </Sequence>
      );
    })}
    <Hud />
  </AbsoluteFill>
);
export { FadeIn };
