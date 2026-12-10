// Short: "Hòn đảo mọc lên rồi biến mất năm 1923" (Hòn Tro / Île des Cendres, gần đảo Phú Quý) — 12 scenes.
import { Chip } from "./kit";
import { Dossier, K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { interpolate, useCurrentFrame } from "remotion";
import { BigNum, Card, G, IslandCycle, label, Night, Outro, Photo } from "./fx";

const NOAA = "Ảnh: NOAA · phạm vi công cộng";
const SURT = "Đảo Surtsey, Iceland, 1963 (minh họa)";

const S1: Scene = ({ d }) => (
  <>
    <Photo src="surtsey1.jpg" d={d} credit="Ảnh: Howell Williams, NOAA · phạm vi công cộng" illustr={SURT} dim={0.25} pos="64% 50%" />
    <BigNum at={ph(1, 0)} top={240} value="1923" note="biển Việt Nam mọc một hòn đảo" size={200} />
    <Stamp at={ph(1, 3)} top={760} size={110}>BIẾN MẤT</Stamp>
  </>
);
const S2: Scene = ({ d }) => (
  <>
    <Photo src="iss.jpg" d={d} credit="Ảnh: NASA · phạm vi công cộng" illustr="Đảo Phú Quý nhìn từ trạm ISS" dim={0.3} pos="50% 40%" />
    <Chip at={ph(2, 0)} top={200} color={K.bone} size={46}>2 tháng 3 năm 1923</Chip>
    <Card at={ph(2, 2)} top={760} size={54}>cột khói trắng giữa biển</Card>
    <Chip at={ph(2, 3)} top={900} left={300} color={G.gold} size={42}>gần đảo Phú Quý</Chip>
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Photo src="ship.jpg" d={d} credit="Ảnh: Hải quân Mỹ, khoảng 1916 · phạm vi công cộng" illustr="Một tàu hơi nước Nhật cùng thời (minh họa)" dim={0.3} />
    <Card at={ph(3, 0)} top={300} size={56}>"Có tàu đang cháy!"</Card>
    <Stamp at={ph(3, 3)} top={720} size={110}>NÚI LỬA</Stamp>
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Photo src="surtsey2.jpg" d={d} credit={NOAA} illustr={SURT} dim={0.3} pos="40% 50%" />
    <Chip at={ph(4, 0)} top={200} color={K.bone} size={44}>núi lửa dưới đáy biển</Chip>
    <BigNum at={ph(4, 1)} top={360} value="> 2.000 m" note="cột hơi nước" size={150} />
  </>
);
const S5: Scene = ({ d }) => (
  <>
    <Night tint="#101820" />
    <IslandCycle at={0} riseAt={ph(5, 0)} />
    <Chip at={ph(5, 0)} top={220} color={G.gold} size={44}>tro và xỉ chất chồng</Chip>
    <Card at={ph(5, 2)} top={330} size={54}>đảo hình móng ngựa</Card>
  </>
);
const S6: Scene = ({ d }) => (
  <>
    <Photo src="japan.jpg" d={d} credit="Ảnh: Liên minh châu Âu, Copernicus Sentinel-2" illustr="Đảo núi lửa mới ở Nhật, 2023 (minh họa)" dim={0.35} pos="80% 50%" />
    <Chip at={ph(6, 0)} top={200} color={K.bone} size={46}>một tuần sau</Chip>
    <Card at={ph(6, 1)} top={330} size={54}>tàu chiến Anh đo và vẽ lại đảo</Card>
  </>
);
const S7: Scene = () => (
  <>
    <Night tint="#101820" />
    <IslandCycle at={0} riseAt={-80} />
    <Dossier at={ph(7, 0)} top={240} rows={[["DÀI", "hơn 400 m"], ["CAO", "khoảng 30 m"], ["TÊN", "Île des Cendres: đảo Tro"]]} />
  </>
);
const S8: Scene = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [ph(8, 1), ph(8, 1) + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Night tint="#101820" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={90} y={230} width={900} height={860} rx={24} fill={G.seaDeep} stroke="rgba(236,230,216,.6)" strokeWidth={5} />
        <path d="M 470 330 a 90 90 0 1 0 140 0" fill="none" stroke="#3d3733" strokeWidth={46} strokeLinecap="round" />
        <text x={540} y={560} textAnchor="middle" fontSize={44} fontWeight={800} fill="#fff" style={label}>đảo Tro</text>
        <g opacity={k}>
          <line x1={540} y1={600} x2={540} y2={880} stroke={G.gold} strokeWidth={5} strokeDasharray="14 12" />
          <text x={570} y={750} fontSize={44} fontWeight={800} fill={G.gold} style={label}>gần 4 km</text>
          <circle cx={540} cy={920} r={30} fill="#3d3733" stroke="#000" strokeWidth={4} />
          <text x={540} y={1010} textAnchor="middle" fontSize={44} fontWeight={800} fill="#fff" style={label}>đảo nhỏ thứ hai</text>
        </g>
        <text x={120} y={1070} fontSize={28} fontWeight={700} fill="rgba(255,255,255,.7)" style={label}>sơ đồ nhìn từ trên xuống, không theo tỷ lệ</text>
      </svg>
    </>
  );
};
const S9: Scene = ({ d }) => (
  <>
    <Photo src="steam.jpg" d={d} credit="Ảnh: gail · CC BY 2.0" illustr="Dung nham gặp biển, Hawaii (minh họa)" dim={0.4} />
    <Card at={ph(9, 0)} top={320} size={58}>chỉ là tro và xỉ rời rạc</Card>
    <Card at={ph(9, 1)} top={480} size={52} color={K.red}>chưa kết thành đá cứng</Card>
  </>
);
const S10: Scene = ({ d }) => (
  <>
    <Night tint="#101820" />
    <IslandCycle at={0} riseAt={-80} sinkAt={ph(10, 2)} plume={false} />
    <Chip at={ph(10, 0)} top={220} color={K.bone} size={44}>tháng 5 · ngừng phun</Chip>
    <Chip at={ph(10, 3)} top={320} color={G.gold} size={44}>tháng 9 · chìm hẳn</Chip>
    <BigNum at={ph(10, 5)} top={840} value="− 20 m" note="dưới mặt nước" size={130} color="#fff" />
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Photo src="pagoda.jpg" d={d} credit="Ảnh: Thái Nhi · phạm vi công cộng" illustr="Đảo Phú Quý hôm nay" dim={0.45} />
    <Card at={ph(11, 0)} top={340} size={56}>lần núi lửa phun gần nhất được ghi nhận ở Việt Nam</Card>
  </>
);
const S12: Scene = ({ d }) => (
  <>
    <Photo src="surtsey1.jpg" d={d} credit="Ảnh: Howell Williams, NOAA · phạm vi công cộng" illustr={SURT} dim={0.55} pos="64% 50%" from={{ scale: 1.2 }} to={{ scale: 1.35 }} />
    <Outro at={ph(12, 1)} top={380} size={88}>Nếu đảo mọc lại, bạn có ra xem không?</Outro>
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
