// Short: "Rừng trong hang lớn nhất thế giới có loài ốc riêng" (Sơn Đoòng; Calybium plicatus, Ruthenica 2025) — 12 scenes.
import { Chip } from "./kit";
import { Crop, K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, DolineX, G, Illustr, Night, Outro, Photo } from "./fx";

const DB = "Ảnh: Dave Bunnell · CC BY-SA 4.0";
const KNUTH = "Ảnh: Doug Knuth · CC BY-SA 2.0";

const S1: Scene = ({ d }) => (
  <>
    <Photo src="sd3.jpg" d={d} credit={DB} dim={0.2} pos="45% 50%" />
    <Chip at={ph(1, 0)} top={200} color={K.bone} size={44}>hang động lớn nhất thế giới</Chip>
    <Stamp at={ph(1, 1)} top={520} size={96}>CÓ CẢ RỪNG</Stamp>
    <Chip at={ph(1, 3)} top={800} left={150} color={G.gold} size={42}>và một loài ốc chỉ thấy ở đây</Chip>
  </>
);
const S2: Scene = ({ d }) => (
  <>
    <Photo src="beam.jpg" d={d} credit="Ảnh: Trantuanviet · CC BY-SA 4.0" dim={0.2} pos="38% 50%" />
    <Stamp at={ph(2, 0)} top={240} size={96}>SƠN ĐOÒNG</Stamp>
    <Card at={ph(2, 3)} top={800} size={50}>chứa vừa cả một dãy nhà chọc trời</Card>
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Photo src="pnkb.jpg" d={d} credit="Ảnh: Genghiskhanviet · phạm vi công cộng" illustr="Phong Nha - Kẻ Bàng" dim={0.35} />
    <BigNum at={ph(3, 0)} top={220} value="1990" note="anh Hồ Khanh tìm thấy cửa hang" size={170} />
    <Stamp at={ph(3, 4)} top={760} size={96}>QUÊN ĐƯỜNG</Stamp>
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Photo src="sd5.jpg" d={d} credit={KNUTH} dim={0.3} />
    <BigNum at={ph(4, 0)} top={260} value="2009" note="dẫn đoàn thám hiểm Anh quay lại" size={180} />
  </>
);
const S5: Scene = ({ d }) => (
  <>
    <Photo src="sd1.jpg" d={d} credit={DB} dim={0.4} />
    <BigNum at={ph(5, 1)} top={300} value="> 38 triệu" note="mét khối" size={140} />
  </>
);
const S6: Scene = () => (
  <>
    <Night tint="#15181c" />
    <DolineX at={0} collapseAt={ph(6, 0) + 8} growAt={9999} />
    <Chip at={ph(6, 0)} top={120} color={K.bone} size={44}>trần hang sập xuống</Chip>
  </>
);
const S7: Scene = ({ d }) => (
  <>
    <Photo src="doline.jpg" d={d} credit="Ảnh: Linhcandng · CC BY-SA 3.0" dim={0.25} pos="60% 50%" />
    <Chip at={ph(7, 0)} top={220} color={K.bone} size={46}>nắng và mưa lọt vào</Chip>
    <Card at={ph(7, 1)} top={380} size={56}>rừng mọc ngay trong lòng hang</Card>
  </>
);
const S8: Scene = ({ d }) => (
  <>
    <Photo src="burka.jpg" d={d} credit="Ảnh: Daniel Burka · CC0" dim={0.35} />
    <Chip at={ph(8, 0)} top={220} color={K.bone} size={46}>đầu năm 2023</Chip>
    <Card at={ph(8, 2)} top={400} size={56}>nhặt được một con ốc cạn lạ</Card>
  </>
);
const S9: Scene = ({ d }) => (
  <>
    <Night tint="#101010" />
    <Crop src="img/helic.jpg" rect={[0, 0, 1280, 1291]} box={[215, 290, 650, 656]} dur={d} zoom={1.06} />
    <Chip at={ph(9, 0)} top={180} color={K.bone} size={46}>2025 · công bố loài mới</Chip>
    <Stamp at={ph(9, 2)} top={985} size={72}>ỐC NÓN SƠN ĐOÒNG</Stamp>
    <Illustr text="Một loài ốc cùng họ (minh họa, không phải loài mới) · Phung, Yu & Liew 2017 · CC BY 4.0" />
  </>
);
const S10: Scene = ({ d }) => (
  <>
    <Photo src="sd2.jpg" d={d} credit={DB} dim={0.6} />
    <Chip at={ph(10, 0)} top={240} color={K.bone} size={44}>chi ốc Calybium, cả thế giới</Chip>
    <BigNum at={ph(10, 1)} top={400} value="1 → 2" note="loài" size={220} />
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Night tint="#101010" />
    <Crop src="img/helic.jpg" rect={[660, 0, 620, 640]} box={[190, 330, 700, 722]} dur={d} zoom={1.08} />
    <Card at={ph(11, 0)} top={180} size={50}>vỏ hình nón, nhỏ hơn loài họ hàng</Card>
    <Illustr text="Một loài ốc cùng họ (minh họa, không phải loài mới) · CC BY 4.0" />
  </>
);
const S12: Scene = ({ d }) => (
  <>
    <Photo src="sd3.jpg" d={d} credit={DB} dim={0.5} pos="45% 50%" from={{ scale: 1.2 }} to={{ scale: 1.34 }} />
    <Outro at={ph(12, 2)} top={380} size={92}>Trong đó còn gì nữa?</Outro>
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
