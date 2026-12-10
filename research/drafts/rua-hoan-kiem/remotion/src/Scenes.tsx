// Short: "Loài rùa nước ngọt lớn nhất thế giới chỉ còn biết chắc 2 con" (Rafetus swinhoei, Cụ Rùa Hồ Gươm) — 12 scenes.
import { Chip } from "./kit";
import { Crop, K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, G, Illustr, Night, Outro, Photo, Tally, VNMap } from "./fx";

const MARTIN = "Ảnh: Christof Martin · CC BY-SA 3.0";
const DM = "Ảnh: Nguyen QuocTrung · CC BY-SA 4.0";

const S1: Scene = ({ d }) => (
  <>
    <Photo src="leloii.jpg" d={d} credit={MARTIN} illustr="Cụ Rùa nổi trên Hồ Gươm" dim={0.2} pos="60% 50%" />
    <Chip at={ph(1, 0)} top={200} color={K.bone} size={42}>rùa nước ngọt lớn nhất thế giới</Chip>
    <BigNum at={ph(1, 2)} top={360} value="2" note="con còn biết chắc" size={300} />
  </>
);
const S2: Scene = ({ d }) => (
  <>
    <Photo src="thaprua.jpg" d={d} credit="Ảnh: P. Hughes · CC BY 4.0" illustr="Tháp Rùa, Hồ Gươm" dim={0.3} pos="62% 50%" />
    <Stamp at={ph(2, 0)} top={300} size={84}>CỤ RÙA HỒ GƯƠM</Stamp>
    <Card at={ph(2, 1)} top={760} size={50}>truyền thuyết vua Lê Lợi trả gươm thần</Card>
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Night tint="#1d241c" />
    <Crop src="img/gray.jpg" rect={[20, 20, 460, 270]} box={[70, 330, 940, 552]} dur={d} zoom={1.06} />
    <Chip at={ph(3, 0)} top={180} color={K.bone} size={46}>dài hơn 1 mét</Chip>
    <Chip at={ph(3, 1)} top={930} left={330} color={G.gold} size={46}>nặng cả trăm ký</Chip>
    <Illustr text="Hình vẽ khoa học thế kỷ 19 · phạm vi công cộng" />
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Photo src="ngocson.jpg" d={d} credit="Ảnh: Casablanca1911 · phạm vi công cộng" illustr="Tiêu bản trong đền Ngọc Sơn" dim={0.3} pos="55% 50%" />
    <BigNum at={ph(4, 0)} top={200} value="1967" note="một Cụ Rùa chết · 200 kg" size={170} />
  </>
);
const S5: Scene = ({ d }) => (
  <>
    <Photo src="thaprua2.jpg" d={d} credit="Ảnh: Jon Rawlinson · CC BY 2.0" illustr="Tháp Rùa, Hồ Gươm" dim={0.45} />
    <BigNum at={ph(5, 0)} top={300} value="2016" note="Cụ Rùa cuối cùng của Hồ Gươm qua đời" size={190} />
  </>
);
const S6: Scene = ({ d }) => (
  <>
    <Night tint="#1d241c" />
    <Crop src="img/suzhou.jpg" rect={[0, 0, 475, 356]} box={[140, 300, 800, 600]} dur={d} zoom={1.06} />
    <Chip at={ph(6, 0)} top={180} color={K.bone} size={44}>2019 · vườn thú ở Trung Quốc</Chip>
    <Card at={ph(6, 1)} top={950} size={54} color={K.red}>con cái cuối cùng ở đó chết</Card>
    <Illustr text="Rùa trong vườn thú Tô Châu · Johnleung2000s · phạm vi công cộng" />
  </>
);
const S7: Scene = ({ d }) => (
  <>
    <Photo src="dongmo.jpg" d={d} credit={DM} illustr="Hồ Đồng Mô, Hà Nội" dim={0.3} />
    <Chip at={ph(7, 0)} top={200} color={K.bone} size={46}>hồ Đồng Mô · ngoại thành Hà Nội</Chip>
    <BigNum at={ph(7, 2)} top={330} value="2020" note="bắt được một con" size={170} />
    <Stamp at={ph(7, 5)} top={800} size={110}>RÙA CÁI</Stamp>
  </>
);
const S8: Scene = ({ d }) => (
  <>
    <Photo src="dongmo.jpg" d={d} credit={`${DM} · Phuongcacanh · CC BY-SA 3.0`} illustr="Rùa Đồng Mô (ảnh năm 2008)" dim={0.65} from={{ scale: 1.2 }} to={{ scale: 1.3 }} />
    <Crop src="img/ruadongmo.jpg" rect={[0, 0, 500, 375]} box={[140, 240, 800, 600]} dur={d} zoom={1.05} />
    <BigNum at={ph(8, 0)} top={880} value="4/2023" note="nó cũng chết" size={120} color={K.red} />
  </>
);
const S9: Scene = () => (
  <>
    <Night tint="#1d241c" />
    <Chip at={0} top={220} color={K.bone} size={44}>những con cuối cùng được biết</Chip>
    <Tally at={0} top={480} size={130} items={[{ label: "Hồ Gươm", goneAt: 4 }, { label: "Tô Châu ♀", goneAt: 8 }, { label: "Đồng Mô ♀", goneAt: 12 }, { label: "Tô Châu ♂", color: "#7a9a4e" }, { label: "Xuân Khanh ?", color: "#b9a04a" }]} />
    <Card at={ph(9, 0)} top={760} size={48}>một con đực già ở Trung Quốc</Card>
    <Card at={ph(9, 1)} top={900} size={48} color={G.gold}>một con ở hồ Xuân Khanh: chưa rõ đực hay cái</Card>
  </>
);
const S10: Scene = () => (
  <>
    <Night tint="#14222c" />
    <VNMap lat={21.08} lon={105.62} span={0.9} box={[110, 250, 860, 640]} pins={[{ lat: 21.1, lon: 105.43, name: "hồ Xuân Khanh", dy: -40, dx: 0 }, { lat: 21.029, lon: 105.852, name: "Hồ Gươm", color: G.gold, dy: 70, dx: -40, anchor: "end" }]} />
    <Card at={ph(10, 1)} top={930} size={50}>chỉ xác nhận nhờ dấu vết ADN trong nước hồ</Card>
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Photo src="leloii.jpg" d={d} credit={MARTIN} illustr="Cụ Rùa Hồ Gươm" dim={0.55} pos="60% 50%" from={{ scale: 1.2 }} to={{ scale: 1.32 }} />
    <BigNum at={ph(11, 0)} top={240} value="0" note="con cái được biết đến" size={260} />
    <Stamp at={ph(11, 2)} top={780} size={78}>SÁT BỜ TUYỆT CHỦNG</Stamp>
  </>
);
const S12: Scene = ({ d }) => (
  <>
    <Photo src="thaprua.jpg" d={d} credit="Ảnh: P. Hughes · CC BY 4.0" illustr="Tháp Rùa, Hồ Gươm" dim={0.5} pos="62% 50%" from={{ scale: 1.2 }} to={{ scale: 1.34 }} />
    <Outro at={ph(12, 2)} top={340} size={82}>Còn một Cụ Rùa chưa ai tìm thấy: bạn có tin không?</Outro>
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
