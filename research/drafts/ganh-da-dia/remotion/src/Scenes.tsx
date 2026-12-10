// Short: "Hàng vạn cột đá sáu cạnh không ai đẽo" (Gành Đá Đĩa, khe nứt cột bazan) — 12 scenes.
import { Chip } from "./kit";
import { Crop, K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, G, HexCrack, Night, Outro, Photo } from "./fx";

const ROY = "Ảnh: Prince Roy · CC BY 2.0";
const DH = "Ảnh: Đông Hồ · CC BY-SA 2.0";

const S1: Scene = ({ d }) => (
  <>
    <Photo src="g1.jpg" d={d} credit={DH} dim={0.2} pos="60% 50%" />
    <Chip at={ph(1, 0)} top={200} color={K.bone} size={44}>hàng vạn cột đá sáu cạnh</Chip>
    <Stamp at={ph(1, 2)} top={700} size={100}>KHÔNG AI ĐẼO</Stamp>
  </>
);
const S2: Scene = ({ d }) => (
  <>
    <Photo src="g9.jpg" d={d} credit="Ảnh: Odessey · CC BY-SA 3.0 · Healthnutlady · CC BY 3.0" dim={0.2} pos="70% 50%" />
    <Stamp at={ph(2, 0)} top={220} size={90}>GÀNH ĐÁ ĐĨA</Stamp>
    <Crop src="img/honey.jpg" rect={[400, 200, 1100, 1000]} box={[560, 640, 440, 400]} start={ph(2, 2)} dur={d - ph(2, 2)} />
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Photo src="g3.jpg" d={d} credit="Ảnh: Sketyl · CC BY 2.0" dim={0.4} />
    <Chip at={ph(3, 0)} top={220} color={K.bone} size={46}>truyền thuyết</Chip>
    <Card at={ph(3, 1)} top={380} size={54}>kho báu bị lửa thiêu, rồi hóa đá</Card>
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Photo src="lava.jpg" d={d} credit="Ảnh: Brocken Inaglory · CC BY-SA 3.0" illustr="Dung nham ở Hawaii (minh họa)" dim={0.25} />
    <Chip at={ph(4, 1)} top={220} color={K.bone} size={46}>hàng triệu năm trước</Chip>
    <Card at={ph(4, 3)} top={380} size={54}>dung nham chảy tràn tới đây</Card>
  </>
);
const S5: Scene = () => (
  <>
    <Night tint="#1a1614" />
    <HexCrack at={0} crackAt={ph(5, 2)} len={45} />
    <Chip at={ph(5, 0)} top={170} color={G.gold} size={46}>nguội đi → co lại</Chip>
    <Chip at={ph(5, 3)} top={170} left={600} color={K.bone} size={46}>→ nứt</Chip>
  </>
);
const S6: Scene = ({ d }) => (
  <>
    <Photo src="mud.jpg" d={d} credit="Ảnh: James St. John · CC BY 2.0" illustr="Bùn khô nứt nẻ (minh họa)" dim={0.3} />
    <Card at={ph(6, 1)} top={300} size={52}>khối đá nguội rất đều</Card>
    <Card at={ph(6, 2)} top={450} size={52} color={G.gold}>→ các ô gần bằng nhau</Card>
  </>
);
const S7: Scene = ({ d }) => (
  <>
    <Photo src="honey.jpg" d={d} credit="Ảnh: Healthnutlady · CC BY 3.0" illustr="Tổ ong (minh họa)" dim={0.35} />
    <Chip at={ph(7, 0)} top={220} color={K.bone} size={44}>chia đều, ít tốn sức nhất</Chip>
    <Stamp at={ph(7, 1)} top={520} size={120}>6 CẠNH</Stamp>
  </>
);
const S8: Scene = ({ d }) => (
  <>
    <Photo src="g7.jpg" d={d} credit={ROY} dim={0.35} pos="50% 80%" />
    <Chip at={ph(8, 0)} top={220} color={K.bone} size={46}>có cột 5 cạnh</Chip>
    <Chip at={ph(8, 1)} top={330} color={K.bone} size={46}>có cột 7 cạnh</Chip>
    <BigNum at={ph(8, 2)} top={500} value="6 cạnh" note="là nhiều nhất" size={150} />
  </>
);
const S9: Scene = ({ d }) => (
  <>
    <Photo src="g4.jpg" d={d} credit="Ảnh: SiSi Ro · CC BY-SA 2.0" dim={0.3} pos="65% 50%" />
    <Card at={ph(9, 0)} top={260} size={52}>vết nứt ăn dần xuống sâu</Card>
    <Card at={ph(9, 1)} top={410} size={52} color={G.gold}>→ hàng vạn cây cột</Card>
  </>
);
const S10: Scene = ({ d }) => (
  <>
    <Photo src="g11.jpg" d={d} credit={ROY} dim={0.25} pos="75% 50%" />
    <Chip at={ph(10, 0)} top={220} color={K.bone} size={46}>sóng biển đánh thêm</Chip>
    <Card at={ph(10, 2)} top={380} size={54}>nứt ngang → như chồng đĩa</Card>
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Photo src="causeway.jpg" d={d} credit="Ảnh: Chmee2 · CC BY 3.0" illustr="Giant's Causeway, Bắc Ai Len" dim={0.3} pos="40% 50%" />
    <Chip at={ph(11, 0)} top={220} color={K.bone} size={46}>Bắc Ai Len cũng có</Chip>
    <Card at={ph(11, 4)} top={380} size={50}>truyền thuyết: người khổng lồ xây đường vượt biển</Card>
  </>
);
const S12: Scene = ({ d }) => (
  <>
    <Photo src="g5.jpg" d={d} credit={DH} dim={0.5} pos="35% 50%" from={{ scale: 1.2 }} to={{ scale: 1.34 }} />
    <Outro at={ph(12, 2)} top={380} size={92}>Bạn đã ra Gành Đá Đĩa chưa?</Outro>
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
