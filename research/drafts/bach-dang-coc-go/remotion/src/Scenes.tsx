// Short: "Cọc gỗ 700 năm dưới bùn chưa mục" (bãi cọc Bạch Đằng, 1288) — 12 scenes.
import { Chip } from "./kit";
import { Crop, K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, G, Illustr, MudSeal, Night, Outro, Photo, StakeTide } from "./fx";

const TODD = "Ảnh: Gary Todd · CC0";
const HP = "Ảnh: Goodmorninghpvn · phạm vi công cộng";

const S1: Scene = ({ d }) => (
  <>
    <Photo src="stake1.jpg" d={d} credit={TODD} illustr="Cọc Bạch Đằng trong Bảo tàng Lịch sử Quốc gia" dim={0.25} />
    <BigNum at={ph(1, 1)} top={240} value="700 năm" note="cắm dưới bùn" size={150} />
    <Stamp at={ph(1, 2)} top={700} size={110}>CHƯA MỤC</Stamp>
  </>
);
const S2: Scene = ({ d }) => (
  <>
    <Night tint="#1c2420" />
    <Crop src="img/baicoc1.jpg" rect={[0, 0, 500, 337]} box={[90, 420, 900, 607]} dur={d} zoom={1.05} />
    <BigNum at={ph(2, 0)} top={200} value="1953" size={140} />
    <Illustr text={`Bãi cọc Yên Giang, Quảng Ninh · ${HP}`} />
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Photo src="thd.jpg" d={d} credit="Ảnh: Bùi Thụy Đào Nguyên · CC BY-SA 3.0" illustr="Tượng Trần Hưng Đạo" dim={0.3} pos="50% 30%" />
    <Stamp at={ph(3, 0)} top={640} size={62}>TRẬN ĐỊA CỌC BẠCH ĐẰNG</Stamp>
    <BigNum at={ph(3, 1)} top={840} value="1288" size={150} />
  </>
);
const S4: Scene = () => (
  <>
    <Night tint="#14202a" />
    <StakeTide at={0} highAt={ph(4, 0)} />
    <Chip at={ph(4, 1)} top={220} color={K.bone} size={44}>cọc chìm dưới mặt nước</Chip>
    <Chip at={ph(4, 3)} top={330} color={G.gold} size={44}>nhử thuyền quân Nguyên đuổi theo</Chip>
  </>
);
const S5: Scene = () => (
  <>
    <Night tint="#14202a" />
    <StakeTide at={0} highAt={-200} lowAt={ph(5, 0)} />
    <Chip at={ph(5, 2)} top={220} color={K.red} size={46}>mắc kẹt · vỡ · chìm</Chip>
    <BigNum at={ph(5, 5)} top={340} value="≈ 400" note="chiến thuyền bị bắt (sử chép)" size={130} />
  </>
);
const S6: Scene = ({ d }) => (
  <>
    <Night tint="#1c2420" />
    <Crop src="img/baicoc2.jpg" rect={[0, 0, 500, 314]} box={[90, 300, 900, 565]} dur={d} zoom={1.05} />
    <Card at={ph(6, 0)} top={900} size={52}>còn hàng trăm cây</Card>
    <Chip at={ph(6, 1)} top={1040} left={250} color={G.gold} size={42}>phần lớn chếch về một hướng</Chip>
    <Illustr text={`Bãi cọc Yên Giang hôm nay · ${HP}`} />
  </>
);
const S7: Scene = ({ d }) => (
  <>
    <Photo src="cocnhon.jpg" d={d} credit="Ảnh: Bình Giang · phạm vi công cộng" illustr="Cọc Bạch Đằng 1288 trong bảo tàng" dim={0.35} />
    <Stamp at={ph(7, 0)} top={520} size={82}>VÌ SAO KHÔNG MỤC?</Stamp>
  </>
);
const S8: Scene = () => (
  <>
    <Night tint="#14202a" />
    <MudSeal at={0} sealAt={ph(8, 2)} />
    <Chip at={ph(8, 0)} top={130} color={K.bone} size={42}>nấm, vi khuẩn làm mục gỗ cần ô-xy</Chip>
  </>
);
const S9: Scene = ({ d }) => (
  <>
    <Photo src="stake1.jpg" d={d} credit={TODD} illustr="Cọc Bạch Đằng trong Bảo tàng Lịch sử Quốc gia" dim={0.4} from={{ scale: 1.3 }} to={{ scale: 1.45 }} />
    <Stamp at={ph(9, 0)} top={300} size={110}>GỖ LIM</Stamp>
    <Card at={ph(9, 1)} top={560} size={54}>cứng và nặng như sắt</Card>
  </>
);
const S10: Scene = ({ d }) => (
  <>
    <Photo src="paint1.jpg" d={d} credit={TODD} illustr="Tranh trận Bạch Đằng 1288 (bảo tàng)" dim={0.4} />
    <Card at={ph(10, 0)} top={320} size={54}>đóng cọc xuống lòng sông bằng cách nào?</Card>
    <Stamp at={ph(10, 1)} top={700} size={84}>CHƯA AI BIẾT CHẮC</Stamp>
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Photo src="river.jpg" d={d} credit="Ảnh: Viethavvh · phạm vi công cộng" illustr="Cửa sông Bạch Đằng" dim={0.35} />
    <BigNum at={ph(11, 0)} top={220} value="2019" note="thêm một bãi cọc ở Hải Phòng" size={170} />
    <Stamp at={ph(11, 3)} top={760} size={78}>NIÊN ĐẠI CÒN TRANH LUẬN</Stamp>
  </>
);
const S12: Scene = ({ d }) => (
  <>
    <Photo src="coc.jpg" d={d} credit="Ảnh: Bùi Thụy Đào Nguyên · CC BY-SA 3.0" illustr="Cọc Bạch Đằng và tranh trận đánh (bảo tàng)" dim={0.5} />
    <Outro at={ph(12, 1)} top={380} size={92}>Bạn đã tận mắt thấy chưa?</Outro>
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
