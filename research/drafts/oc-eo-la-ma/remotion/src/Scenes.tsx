// Short: "Vàng La Mã dưới ruộng An Giang" (Óc Eo, Phù Nam; Malleret 1944) — 12 scenes.
import { useCurrentFrame, interpolate } from "remotion";
import { Chip } from "./kit";
import { Crop, K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, G, Illustr, label, Night, Outro, Photo, VNMap } from "./fx";

const TODD = "Ảnh: Gary Todd · CC0";
const NGUYEN = "Ảnh: Bùi Thụy Đào Nguyên · CC BY-SA 3.0";
const OE = { lat: 10.25, lon: 105.15 }, AB = { lat: 10.99, lon: 104.98 };
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const S1: Scene = ({ d }) => (
  <>
    <Photo src="field.jpg" d={d} credit="Ảnh: Khả Vân Đại Hãn · CC BY-SA 4.0 · ANS · CC0" illustr="Ruộng lúa An Giang · đồng vàng La Mã (minh họa)" dim={0.3} />
    <Chip at={ph(1, 0)} top={200} color={K.bone} size={46}>dưới ruộng lúa An Giang</Chip>
    <Crop src="img/aureus.jpg" rect={[40, 0, 1200, 1233]} box={[290, 380, 500, 514]} start={ph(1, 2)} dur={d - ph(1, 2)} />
    <Stamp at={ph(1, 2) + 8} top={930} size={84}>VÀNG LA MÃ</Stamp>
  </>
);
const S2: Scene = ({ d }) => (
  <>
    <Photo src="bathe.jpg" d={d} credit={NGUYEN} illustr="Núi Ba Thê, An Giang" dim={0.25} />
    <BigNum at={ph(2, 0)} top={240} value="1944" note="khai quật cánh đồng Óc Eo" size={180} />
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Night tint="#1c1a14" />
    <Crop src="img/aureus.jpg" rect={[40, 0, 1200, 1233]} box={[140, 280, 800, 822]} dur={d} zoom={1.1} />
    <Chip at={ph(3, 1)} top={150} color={G.gold} size={44}>hoàng đế Antoninus Pius · thế kỷ 2</Chip>
    <Illustr text="Đồng vàng cùng vị hoàng đế (minh họa) · ANS · CC0" />
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Photo src="ptolemy.png" d={d} dim={0.75} illustr="Bản đồ thế giới theo Ptolemy (bản vẽ lại năm 1911)" />
    <BigNum at={ph(4, 0)} top={300} value="≈ 9.000 km" note="từ Rome tới An Giang" size={140} />
    <Card at={ph(4, 1)} top={720} size={54}>Vàng tới đây bằng cách nào?</Card>
  </>
);
const S5: Scene = ({ d }) => (
  <>
    <Photo src="bathe2.jpg" d={d} credit={NGUYEN} illustr="Óc Eo nhìn từ núi Ba Thê hôm nay" dim={0.3} />
    <Chip at={ph(5, 0)} top={200} color={K.bone} size={44}>gần 2.000 năm trước</Chip>
    <Stamp at={ph(5, 2)} top={520} size={96}>THƯƠNG CẢNG</Stamp>
    <Chip at={ph(5, 2) + 12} top={760} left={260} color={G.gold} size={46}>vương quốc Phù Nam</Chip>
  </>
);
const S6: Scene = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [ph(6, 0), ph(6, 0) + 30], [0, 1], cl);
  const X = [210, 540, 870], Y = [520, 760, 520];
  const sx = X[0] + (X[2] - X[0]) * ((f % 90) / 90);
  return (
    <>
      <Night tint="#12202a" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${X[0]} ${Y[0]} Q 350 760 ${X[1]} ${Y[1]} Q 730 760 ${X[2]} ${Y[2]}`} fill="none" stroke={G.gold} strokeWidth={8} strokeDasharray="18 14" pathLength={1} opacity={k} />
        {[["Ấn Độ", K.bone], ["Óc Eo", K.red], ["Trung Hoa", K.bone]].map(([n, c], i) => (
          <g key={n} opacity={k}>
            <circle cx={X[i]} cy={Y[i]} r={i === 1 ? 30 : 22} fill={c} stroke="#fff" strokeWidth={5} />
            <text x={X[i]} y={Y[i] + (i === 1 ? 90 : -50)} textAnchor="middle" fontSize={i === 1 ? 60 : 48} fontWeight={800} fill="#fff" style={label}>{n}</text>
          </g>
        ))}
        <g opacity={k} transform={`translate(${sx}, ${520 + 240 * Math.sin(((sx - X[0]) / (X[2] - X[0])) * Math.PI) - 36})`}>
          <path d="M -34 0 L 34 0 L 22 20 L -22 20 Z" fill="#6b4a2b" stroke="#000" strokeWidth={3} />
          <path d="M 0 -2 L 0 -52 L 30 -8 Z" fill={K.bone} stroke="#000" strokeWidth={3} />
        </g>
        <text x={540} y={1010} textAnchor="middle" fontSize={30} fontWeight={700} fill="rgba(255,255,255,.7)" style={label}>sơ đồ, không theo tỷ lệ</text>
      </svg>
      <Chip at={ph(6, 0)} top={240} color={K.bone} size={44}>thuyền buôn Ấn Độ ⇄ Trung Hoa</Chip>
    </>
  );
};
const S7: Scene = ({ d }) => (
  <>
    <Photo src="beads.jpg" d={d} credit={TODD} illustr="Hiện vật văn hóa Óc Eo" dim={0.25} pos="50% 40%" />
    <Chip at={ph(7, 1)} top={200} color={K.bone} size={44}>hạt chuỗi</Chip>
    <Crop src="img/gold3.jpg" rect={[400, 60, 1120, 1160]} box={[80, 620, 440, 456]} start={ph(7, 2)} dur={d - ph(7, 2)} />
    <Crop src="img/orn1.jpg" rect={[560, 180, 800, 920]} box={[580, 620, 420, 483]} start={ph(7, 4)} dur={d - ph(7, 4)} />
  </>
);
const S8: Scene = ({ d }) => (
  <>
    <Photo src="bathe2.jpg" d={d} credit={NGUYEN} illustr="Cánh đồng Óc Eo hôm nay" dim={0.45} pos="60% 50%" from={{ scale: 1.25 }} to={{ scale: 1.4 }} />
    <Chip at={ph(8, 0)} top={200} color={K.bone} size={44}>ảnh chụp từ máy bay</Chip>
    <Card at={ph(8, 1)} top={380} size={56}>dấu vết những con kênh cổ thẳng tắp</Card>
  </>
);
const S9: Scene = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [ph(9, 0) + 6, ph(9, 0) + 30], [0, 1], cl);
  return (
    <>
      <Night tint="#12202a" />
      <VNMap lat={10.6} lon={105.3} span={2.6} box={[110, 250, 860, 840]} pins={[{ ...OE, name: "Óc Eo", dy: 70, dx: 0 }, { ...AB, name: "Angkor Borei", color: G.gold, dy: -40, dx: 0, at: ph(9, 1) }]}>
        {(geo) => { const a = geo(OE.lat, OE.lon), b = geo(AB.lat, AB.lon); return <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * k} y2={a.y + (b.y - a.y) * k} stroke={G.gold} strokeWidth={9} strokeDasharray="16 10" />; }}
      </VNMap>
      <Chip at={ph(9, 0)} top={140} color={K.bone} size={46}>một con kênh dài gần 70 km</Chip>
    </>
  );
};
const S10: Scene = ({ d }) => (
  <>
    <Night tint="#1c1a14" />
    <Crop src="img/ptolemy.png" rect={[1000, 150, 900, 620]} box={[90, 290, 900, 620]} dur={d} zoom={1.12} />
    <Chip at={ph(10, 0)} top={170} color={K.bone} size={42}>bản đồ của Ptolemy, thế kỷ 2</Chip>
    <Stamp at={ph(10, 1)} top={960} size={92}>KATTIGARA ?</Stamp>
    <Illustr text="Bản vẽ lại năm 1911 · phạm vi công cộng" />
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Photo src="orn2.jpg" d={d} credit={TODD} illustr="Hiện vật văn hóa Óc Eo" dim={0.4} from={{ scale: 1 }} to={{ scale: 1.1 }} />
    <Chip at={ph(11, 0)} top={220} color={K.bone} size={46}>sau thế kỷ 7</Chip>
    <Card at={ph(11, 1)} top={400} size={56}>thương cảng lụi tàn</Card>
    <Card at={ph(11, 2)} top={560} size={50} color={G.gold}>nằm im dưới lớp phù sa</Card>
  </>
);
const S12: Scene = ({ d }) => (
  <>
    <Photo src="bathe.jpg" d={d} credit={NGUYEN} illustr="Núi Ba Thê, An Giang" dim={0.5} from={{ scale: 1.2 }} to={{ scale: 1.34 }} />
    <Outro at={ph(12, 1)} top={340} size={80}>Bạn có biết miền Tây từng có một thương cảng quốc tế?</Outro>
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
