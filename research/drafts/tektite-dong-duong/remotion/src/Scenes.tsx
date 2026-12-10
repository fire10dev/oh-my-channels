// Short: "Thiên thạch rơi xuống Đông Dương, không tìm thấy hố" (tektite; Sieh et al. 2020, PNAS) — 11 scenes.
import { Chip } from "./kit";
import { Crop, K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, G, Illustr, ImpactSplash, Night, Outro, Photo } from "./fx";

const JSJ = "Ảnh: James St. John · CC BY 2.0";

const S1: Scene = () => (
  <>
    <Night tint="#141a24" />
    <ImpactSplash at={0} hitAt={ph(1, 1) + 20} />
    <BigNum at={ph(1, 0)} top={230} value="800.000" note="năm trước" size={170} />
    <Stamp at={ph(1, 3)} top={600} size={92}>KHÔNG THẤY HỐ</Stamp>
  </>
);
const S2: Scene = ({ d }) => (
  <>
    <Photo src="tek13.jpg" d={d} credit={JSJ} illustr="Tektite Đông Dương" dim={0.15} />
    <Chip at={ph(2, 1)} top={220} color={K.bone} size={44}>đen bóng như thủy tinh</Chip>
    <Chip at={ph(2, 2)} top={330} color={G.gold} size={44}>có ở nhiều nơi tại Việt Nam</Chip>
  </>
);
const S3: Scene = () => (
  <>
    <Night tint="#141a24" />
    <ImpactSplash at={0} hitAt={ph(3, 1)} />
    <Stamp at={ph(3, 0)} top={230} size={96}>TEKTITE</Stamp>
    <Chip at={ph(3, 1)} top={430} color={G.gold} size={42}>đất đá nóng chảy bắn lên trời</Chip>
    <Chip at={ph(3, 3)} top={530} color={K.bone} size={42}>nguội nhanh → thủy tinh</Chip>
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Night tint="#141a24" />
    <Crop src="img/strewn.jpg" rect={[0, 0, 1280, 1189]} box={[90, 250, 900, 836]} dur={d} zoom={1.06} />
    <Chip at={ph(4, 0)} top={130} color={K.bone} size={42}>vùng tìm thấy tektite (màu nâu, cam)</Chip>
    <BigNum at={ph(4, 1)} top={860} value="1/10" note="bề mặt Trái Đất" size={130} />
    <Illustr text="Bản đồ: syncmedia · CC0" />
  </>
);
const S5: Scene = ({ d }) => (
  <>
    <Photo src="tek27.jpg" d={d} credit={JSJ} illustr="Tektite Đông Dương" dim={0.5} />
    <Card at={ph(5, 0)} top={330} size={58}>vụ va chạm lớn nhất được biết</Card>
    <Card at={ph(5, 1)} top={500} size={52} color={G.gold}>trong khoảng 1 triệu năm qua</Card>
  </>
);
const S6: Scene = ({ d }) => (
  <>
    <Photo src="phil.jpg" d={d} credit="Ảnh: NathanScientific · CC0" illustr="Bề mặt một viên tektite" dim={0.65} />
    <BigNum at={ph(6, 0)} top={260} value="> 10 km" note="miệng hố phải rộng cỡ đó" size={150} />
    <Chip at={ph(6, 1)} top={640} left={250} color={K.bone} size={42}>tìm gần một thế kỷ</Chip>
    <Stamp at={ph(6, 2)} top={780} size={104}>KHÔNG THẤY</Stamp>
  </>
);
const S7: Scene = ({ d }) => (
  <>
    <Photo src="muong.jpg" d={d} credit="Ảnh: NathanScientific · CC0" illustr="Tektite dạng khối Mường Nong, 587 gam" dim={0.3} />
    <Chip at={ph(7, 0)} top={220} color={K.bone} size={42}>càng gần Đông Dương: càng to, càng nhiều</Chip>
    <BigNum at={ph(7, 2)} top={760} value="≈ 30 kg" note="viên lớn nhất" size={130} />
  </>
);
const S8: Scene = ({ d }) => (
  <>
    <Night tint="#141a24" />
    <Crop src="img/bolmap.png" rect={[330, 500, 950, 1000]} box={[90, 250, 900, 860]} dur={d} zoom={1.1} />
    <Chip at={ph(8, 0)} top={130} color={K.bone} size={44}>2020 · tạp chí PNAS</Chip>
    <Card at={ph(8, 3)} top={880} size={48}>cao nguyên Bolaven, Nam Lào</Card>
    <Chip at={ph(8, 4)} top={1010} left={200} color={G.gold} size={40}>cách biên giới Việt Nam ~100 km</Chip>
    <Illustr text="Bản đồ: PBrieux · CC BY-SA 4.0" />
  </>
);
const S9: Scene = ({ d }) => (
  <>
    <Photo src="bolaven.jpg" d={d} credit="Ảnh: Basile Morin · CC BY-SA 4.0" illustr="Cao nguyên Bolaven, Lào" dim={0.4} />
    <Chip at={ph(9, 0)} top={220} color={K.bone} size={44}>đo trọng lực</Chip>
    <BigNum at={ph(9, 2)} top={380} value="≈ 15 km" note="vùng trũng dưới lớp dung nham" size={140} />
  </>
);
const S10: Scene = ({ d }) => (
  <>
    <Photo src="tek34.jpg" d={d} credit={JSJ} illustr="Tektite Đông Dương" dim={0.45} />
    <Stamp at={ph(10, 0)} top={420} size={96}>CHƯA NGÃ NGŨ</Stamp>
    <Card at={ph(10, 1)} top={760} size={50}>nhiều nhà khoa học chưa đồng ý</Card>
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Photo src="tek22.jpg" d={d} credit={JSJ} illustr="Tektite Đông Dương" dim={0.5} />
    <Outro at={ph(11, 2)} top={360} size={86}>Bạn đã từng nhặt được viên đá trời nào chưa?</Outro>
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
