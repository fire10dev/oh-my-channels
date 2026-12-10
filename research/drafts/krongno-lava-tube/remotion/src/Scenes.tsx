// Short: "Cái hang do dung nham đào ra" (hang C7, Krông Nô) — 12 scenes. No CC photo of C7 exists on Commons → lava-tube photos are labelled illustrations.
import { Chip } from "./kit";
import { K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, G, Illustr, LavaTubeX, Night, Outro, Photo, VNMap } from "./fx";

const S1: Scene = ({ d }) => (
  <>
    <Photo src="lava2.jpg" d={d} credit="Ảnh: Frank Schulenburg · CC BY-SA 3.0" illustr="Ảnh minh họa: hang dung nham ở Hawaii" dim={0.2} />
    <Chip at={ph(1, 0)} top={170} color={K.bone} size={44}>Tây Nguyên</Chip>
    <Stamp at={ph(1, 3)} top={600} size={80}>DUNG NHAM<br />ĐÀO HANG</Stamp>
  </>
);
const S2: Scene = () => (
  <>
    <Night tint="#2a2018" />
    <VNMap at={0} lat={13.2} lon={107.6} span={7} box={[170, 170, 740, 720]} pins={[{ lat: 12.5, lon: 107.9, name: "Hang C7 · Krông Nô", dx: -26, anchor: "end" }]} />
    <BigNum at={ph(2, 2)} top={930} value="> 1.200 m" note="dài nhất Đông Nam Á" size={110} />
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Photo src="draysap.jpg" d={d} credit="Ảnh: Y Kpia Mlo · CC BY-SA 3.0" illustr="Thác Đray Sáp, sông Sêrêpôk" dim={0.25} />
    <BigNum at={ph(3, 0) + 10} top={420} value="25 km" note="hệ thống hang dọc sông Sêrêpôk" size={170} />
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Photo src="karst.jpg" d={d} credit="Ảnh: Peter Jackal · CC BY-SA 4.0" illustr="Hang đá vôi: Sơn Đoòng" dim={0.25} />
    <Chip at={ph(4, 1)} top={200} color={K.bone} size={44}>nước hòa tan đá vôi</Chip>
    <Chip at={ph(4, 2)} top={300} color={G.gold} size={44}>mất hàng triệu năm</Chip>
  </>
);
const S5: Scene = ({ d }) => (
  <>
    <Photo src="channel.jpg" d={d} credit="Ảnh: USGS · Public domain" illustr="Ảnh minh họa: núi lửa Kīlauea, Hawaii" dim={0.3} />
    <Card at={ph(5, 1)} top={520} size={62} color={G.gold}>hình thành ngay trong lúc núi lửa phun</Card>
  </>
);
const S6: Scene = () => (
  <>
    <Night tint="#2a2018" />
    <Chip at={2} top={170} color={G.gold} size={46}>Mặt cắt dòng dung nham</Chip>
    <LavaTubeX at={0} crustAt={ph(6, 2)} />
    <Illustr text="Hình vẽ minh họa" />
  </>
);
const S7: Scene = ({ d }) => (
  <>
    <Photo src="skylight.jpg" d={d} credit="Ảnh: Hawaiian Volcano Observatory, USGS · Public domain" illustr="Ảnh minh họa: nhìn qua lỗ thủng trên ống dung nham, Hawaii" dim={0.15} />
    <Chip at={ph(7, 0)} top={210} color={K.bone} size={44}>vỏ giữ nhiệt như cái phích</Chip>
    <Chip at={ph(7, 2)} top={310} color={G.gold} size={44}>bên trong vẫn chảy</Chip>
  </>
);
const S8: Scene = () => (
  <>
    <Night tint="#2a2018" />
    <Chip at={2} top={170} color={K.bone} size={46}>Núi lửa ngừng phun</Chip>
    <LavaTubeX at={0} crustAt={-60} drainAt={ph(8, 1)} />
    <Illustr text="Hình vẽ minh họa" />
  </>
);
const S9: Scene = ({ d }) => (
  <>
    <Photo src="lava1.jpg" d={d} credit="Ảnh: Dave Bunnell · CC BY-SA 4.0" illustr="Ảnh minh họa: hang dung nham ở Arizona, Mỹ" dim={0.15} />
    <Chip at={ph(9, 0)} top={210} color={K.bone} size={46}>ngấn dung nham trên vách</Chip>
  </>
);
const S10: Scene = ({ d }) => (
  <>
    <Photo src="vulture.jpg" d={d} credit="Ảnh: Leitmotiv · CC BY-SA 4.0" illustr="Ảnh minh họa: miệng một hang dung nham ở Mỹ" dim={0.25} pos="50% 70%" />
    <Chip at={ph(10, 0)} top={210} color={K.bone} size={46}>miệng hang sâu cả chục mét</Chip>
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Photo src="jeju.jpg" d={d} credit="Ảnh: lumoplank · CC0" illustr="Ảnh minh họa: hang dung nham ở Jeju" dim={0.5} />
    <Chip at={ph(11, 2)} top={210} color={K.bone} size={44}>dấu vết người tiền sử</Chip>
    <BigNum at={ph(11, 3)} top={430} value="6.000–7.000" note="năm trước" size={130} />
  </>
);
const S12: Scene = ({ d }) => (
  <>
    <Photo src="kaeleku.jpg" d={d} credit="Ảnh: Allie_Caulfield · CC BY 2.0" illustr="Ảnh minh họa: hang dung nham ở Hawaii" dim={0.5} />
    <Outro at={ph(12, 2)} top={400}>Bạn có dám chui vào không?</Outro>
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
