// Short: "Vách núi Tràng An có vết sóng biển" (ngấn biển, Kahlert et al. 2021) — 12 scenes.
import { Chip, Credit } from "./kit";
import { K, Stamp } from "./evidence";
import { ph, Scene } from "./engine";
import { BigNum, Card, G, Illustr, label, Night, Outro, Photo, SeaNotch, TimeBar, VNMap } from "./fx";

const HALUN = "Ảnh: Jakub Hałun · CC BY 4.0";

const S1: Scene = ({ d }) => (
  <>
    <Photo src="ta3.jpg" d={d} credit={HALUN} dim={0.25} from={{ scale: 1.05 }} to={{ scale: 1.25, y: -3 }} />
    <Chip at={ph(1, 0)} top={170} color={K.bone} size={44}>Tràng An · Ninh Bình</Chip>
    <Chip at={ph(1, 1)} top={270} color={G.gold} size={42}>cách biển hơn 30 km</Chip>
    <Stamp at={ph(1, 3)} top={620} size={84}>VẾT SÓNG BIỂN?</Stamp>
  </>
);
const S2: Scene = ({ d }) => (
  <>
    <Photo src="ta7.jpg" d={d} credit={HALUN} illustr="Vách đá ở Tràng An" dim={0.1} pos="72% 50%" from={{ scale: 1.15 }} to={{ scale: 1.6, y: -12 }} />
    <Chip at={ph(2, 1)} top={200} color={K.bone} size={44}>đường khoét ngang chân vách</Chip>
  </>
);
const S3: Scene = () => (
  <>
    <Night tint="#1c2a33" />
    <Chip at={ph(3, 0)} top={150} color={G.gold} size={50}>NGẤN BIỂN</Chip>
    <SeaNotch at={0} riseLen={ph(3, 1)} carveAt={ph(3, 2)} />
    <Illustr text="Hình vẽ minh họa" />
  </>
);
const S4: Scene = ({ d }) => (
  <>
    <Photo src="ta2.jpg" d={d} credit={HALUN} dim={0.4} pos="50% 55%" from={{ scale: 1.2 }} to={{ scale: 1.4 }} />
    <Card at={ph(4, 0)} top={420} size={64}>ngấn càng sâu</Card>
    <Card at={ph(4, 1)} top={600} size={64} color={G.gold}>= biển dừng càng lâu</Card>
  </>
);
const S5: Scene = ({ d }) => (
  <>
    <Photo src="ta5.jpg" d={d} credit={HALUN} dim={0.5} />
    <Chip at={ph(5, 0)} top={200} color={K.bone} size={42}>Nghiên cứu công bố năm 2021</Chip>
    <BigNum at={ph(5, 1)} top={430} value="27" note="ngấn biển được đo" />
    <Chip at={ph(5, 2)} top={860} left={150} color={G.gold} size={40}>trên một khối núi ở Tràng An</Chip>
  </>
);
const S6: Scene = () => (
  <>
    <Night tint="#1c2a33" />
    <VNMap at={0} lat={20.45} lon={106.25} span={2.6} box={[170, 190, 740, 620]} pins={[{ lat: 20.25, lon: 105.9, name: "Tràng An", dx: -26, anchor: "end" }]}>
      {(geo) => {
        const a = geo(20.25, 105.9), b = geo(19.98, 106.12);
        return (
          <g>
            <path d={`M ${b.x} ${b.y} L ${a.x + 14} ${a.y + 14}`} stroke="#1d6fa3" strokeWidth={9} strokeDasharray="16 12" />
            <text x={b.x + 16} y={b.y + 50} fontSize={36} fontWeight={800} fill="#fff" style={label}>Biển Đông</text>
          </g>
        );
      }}
    </VNMap>
    <TimeBar at={ph(6, 1)} top={880} left="10.000 năm trước" right="hôm nay" marks={[{ p: 0.2, w: 0.4, text: "biển tràn vào: 8.000–4.000 năm trước", at: ph(6, 1) + 6, color: "#3db4e6" }]} />
  </>
);
const S7: Scene = ({ d }) => (
  <>
    <Photo src="halong.jpg" d={d} credit="Ảnh: Kris Martyn · CC BY-SA 4.0" illustr="Ảnh minh họa: vịnh Hạ Long" dim={0.2} />
    <Chip at={ph(7, 2)} top={200} color={K.bone} size={46}>Tràng An khi đó = quần đảo</Chip>
  </>
);
const S8: Scene = ({ d }) => (
  <>
    <Photo src="mangrove.jpg" d={d} credit="Ảnh: Nevillenguyen310 · CC BY-SA 4.0" illustr="Ảnh minh họa: rừng ngập mặn Cà Mau" dim={0.3} />
    <Chip at={ph(8, 1)} top={200} color={G.ok} size={44}>phấn hoa rừng ngập mặn</Chip>
    <Chip at={ph(8, 1) + 12} top={300} color={K.bone} size={38}>trong trầm tích thung lũng Tràng An</Chip>
  </>
);
const S9: Scene = () => (
  <>
    <Night tint="#1c2a33" />
    <SeaNotch at={0} riseLen={1} carveAt={-60} outAt={ph(9, 0)} />
    <Chip at={ph(9, 1)} top={200} color={K.bone} size={44}>phù sa sông Hồng bồi lấp</Chip>
    <Illustr text="Hình vẽ minh họa" />
  </>
);
const S10: Scene = ({ d }) => (
  <>
    <Photo src="ta8.jpg" d={d} credit="Ảnh: Benjamin Smith · CC BY-SA 4.0" dim={0.45} />
    <BigNum at={ph(10, 0) + 20} top={380} value="30.000" note="năm có dấu vết con người" size={170} />
    <Chip at={ph(10, 0) + 34} top={760} left={250} color={K.bone} size={38}>Di sản thế giới UNESCO</Chip>
  </>
);
const S11: Scene = ({ d }) => (
  <>
    <Photo src="field.jpg" d={d} credit="Ảnh: Teddy Dundj · CC BY-SA 4.0" dim={0.35} />
    <Chip at={ph(11, 1)} top={220} color={G.ok} size={50}>dân miền núi</Chip>
    <Chip at={ph(11, 2)} top={340} left={420} color="#7fd0f0" size={50}>dân đảo</Chip>
  </>
);
const S12: Scene = ({ d }) => (
  <>
    <Photo src="ta1.jpg" d={d} dim={0.5} from={{ scale: 1.1 }} to={{ scale: 1.3 }} />
    <Outro at={ph(12, 1)} top={380} size={88}>Lần tới, bạn thử ngước lên tìm xem</Outro>
    <Credit text={HALUN} />
  </>
);
export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12];
