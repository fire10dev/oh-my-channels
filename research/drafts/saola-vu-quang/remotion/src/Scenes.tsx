// Short: "Sao la, kỳ lân châu Á" (Vũ Quang 1992; Garcia-Erill et al. 2025, Cell) — 12 scenes.
import { Chip } from "./kit";
import { Crop, K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, G, Illustr, Night, Outro, Photo } from "./fx";

const SILV = "Ảnh: Silviculture · CC BY-SA 3.0";
const HARD = "Ảnh: Dao Nguyen & James Hardcastle · CC BY 4.0";
const FUNK = "Ảnh: FunkMonk · CC BY-SA 4.0";

const S1: Scene = ({ d }) => (
  <>
    <Photo src="saola1.png" d={d} credit={SILV} dim={0.2} pos="60% 50%" from={{ scale: 1.05 }} to={{ scale: 1.2 }} />
    <Chip at={ph(1, 1)} top={180} color={K.bone} size={44}>sừng dài nửa mét</Chip>
    <BigNum at={ph(1, 3)} top={330} value="1992" note="khoa học mới biết đến" size={170} />
  </>
);
const S2: Scene = ({ d }) => (
  <>
    <Photo src="ngansau.jpg" d={d} credit={`Ảnh: Đông Sơn · CC BY-SA 3.0 · ${HARD}`} illustr="Sông Ngàn Sâu, Vũ Quang" dim={0.35} />
    <Chip at={ph(2, 0)} top={200} color={K.bone} size={46}>Vũ Quang · Hà Tĩnh</Chip>
    <Crop src="img/s200.jpg" rect={[300, 0, 500, 679]} box={[270, 350, 540, 720]} start={ph(2, 2)} dur={d - ph(2, 2)} />
  </>
);
const S3: Scene = ({ d }) => (
  <>
    <Photo src="s196.jpg" d={d} credit={HARD} illustr="Tiêu bản sao la" dim={0.15} pos="50% 30%" />
    <Stamp at={ph(3, 1)} top={760} size={96}>SAO LA</Stamp>
    <Chip at={ph(3, 2)} top={960} left={120} color={G.gold} size={38}>thú lớn mới đầu tiên sau hơn 50 năm</Chip>
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Photo src="horns.jpg" d={d} credit={FUNK} dim={0.25} />
    <Card at={ph(4, 2)} top={860} size={50}>"sao la" = trụ guồng quay sợi</Card>
  </>
);
const S5: Scene = ({ d }) => (
  <>
    <Night tint="#1d2b22" />
    <Crop src="img/range.png" rect={[330, 150, 620, 640]} box={[150, 230, 780, 800]} dur={d} zoom={1.12} />
    <Chip at={ph(5, 0)} top={130} color={G.gold} size={44}>chỉ có ở dãy Trường Sơn</Chip>
    <Chip at={ph(5, 1)} top={1060} left={300} color={K.bone} size={38}>vùng đỏ: nơi sao la sống</Chip>
    <Illustr text="Bản đồ: IUCN · CC BY-SA 3.0" />
  </>
);
const S6: Scene = ({ d }) => (
  <>
    <Photo src="saola2.png" d={d} credit={SILV} dim={0.2} />
    <Stamp at={ph(6, 2)} top={700} size={84}>KỲ LÂN CHÂU Á</Stamp>
  </>
);
const S7: Scene = ({ d }) => (
  <>
    <Photo src="pumat.jpg" d={d} credit="Ảnh: Rolf Müller · CC BY-SA 3.0" illustr="Dãy Trường Sơn, Pù Mát" dim={0.45} />
    <BigNum at={ph(7, 2)} top={380} value="0" note="nhà khoa học thấy nó trong rừng" size={260} />
  </>
);
const S8: Scene = ({ d }) => (
  <>
    <Photo src="s199.jpg" d={d} credit={HARD} dim={0.4} />
    <Card at={ph(8, 0)} top={420} size={58}>bắt về nuôi</Card>
    <Card at={ph(8, 1)} top={580} size={58} color={K.red}>→ đều chết sớm</Card>
  </>
);
const S9: Scene = ({ d }) => (
  <>
    <Photo src="giang.jpg" d={d} credit="Ảnh: KoheiU · CC0" illustr="Rừng Pù Mát, Nghệ An" dim={0.45} />
    <BigNum at={ph(9, 2)} top={400} value="2013" note="tấm ảnh bẫy ảnh cuối cùng" size={200} />
  </>
);
const S10: Scene = ({ d }) => (
  <>
    <Photo src="skin.jpg" d={d} credit="Ảnh: FunkMonk · CC BY-SA 3.0" illustr="Da và sừng sao la trong bảo tàng" dim={0.4} />
    <Chip at={ph(10, 0)} top={200} color={K.bone} size={44}>2025 · giải mã bộ gen</Chip>
    <BigNum at={ph(10, 1)} top={400} value="26" note="con sao la" size={220} />
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Photo src="skull.jpg" d={d} credit={FUNK} dim={0.6} />
    <Card at={ph(11, 1)} top={300} size={62}>2 quần thể tách biệt</Card>
    <BigNum at={ph(11, 2)} top={520} value="< 5.000" note="con, kể cả lúc đông nhất" size={150} />
  </>
);
const S12: Scene = ({ d }) => (
  <>
    <Photo src="saola1.png" d={d} credit={SILV} dim={0.5} pos="60% 50%" from={{ scale: 1.2 }} to={{ scale: 1.35 }} />
    <Outro at={ph(12, 2)} top={380} size={88}>Kỳ lân châu Á còn ngoài kia chứ?</Outro>
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
