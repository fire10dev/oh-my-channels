// Long "Hóa thạch đáy biển trên cao nguyên đá Đồng Văn" — 43 scenes, one per narration entry. Every phrase triggers a visual change.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Scene, T, ph } from "./engine";
import { C, Chip, Credit, FadeIn, Headline, KenBurns, Night, Panel, Photo, PhotoCard, clamp, fade, fontFamily, usePop } from "./kit";
import { CoinStalk, Crawler, Crinoid, EvidenceList, ExtinctionCurve, FoldUplift, GeoClock, IndexFossil, NailPlate, Rain, Rule, SeaDistance, Stamp, Strata14, StrataStack, UPbClock, WaterRise } from "./diagrams";

const ILL = "Ảnh minh họa, không phải mẫu ở Đồng Văn";
const CR = {
  smith: "Ảnh: Benjamin Smith · CC BY-SA 4.0",
  nks: "Ảnh: NKSTTSSHNVN · CC BY-SA 4.0",
  hoach: "Ảnh: Hoach Le Dinh · CC0",
  todd: "Ảnh: Gary Todd · CC0",
  dwerg: "Ảnh: Dwergenpaartje · CC BY-SA 3.0",
  stjohn: "Ảnh: James St. John · CC BY 2.0",
  noaa: "Ảnh: NOAA · CC BY 2.0",
  noaaPd: "Ảnh: NOAA · Public domain",
  bac: "Ảnh: BacLuong · CC BY-SA 4.0",
  bacPd: "Ảnh: BacLuong · Public domain",
};

const Big: React.FC<{ at: number; top: number; left?: number; right?: number; value: string; note?: string; color?: string; size?: number }> = ({ at, top, left, right, value, note, color = C.sand, size = 170 }) => {
  const p = usePop(at, 11);
  return (
    <div style={{ position: "absolute", top, left, right, fontFamily, textAlign: left === undefined ? "right" : "left", opacity: p, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: left === undefined ? "right center" : "left center", textShadow: "0 6px 30px rgba(0,0,0,.9)" }}>
      <div style={{ fontSize: size, fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
      {note && <div style={{ fontSize: size * 0.25, fontWeight: 700, color: "#fff", marginTop: 8 }}>{note}</div>}
    </div>
  );
};

const S1: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const alt = Math.round(interpolate(f, [ph(1, 1), ph(1, 1) + 24], [0, 1000], clamp) / 10) * 10;
  return (
    <>
      <Photo src="img/mapileng2.jpg" d={d} credit={CR.hoach} dim={0.1} from={{ scale: 1.04, y: 1 }} to={{ scale: 1.16, y: -1 }} />
      <Chip at={4} top={130}>Cao nguyên đá Đồng Văn · Tuyên Quang</Chip>
      <Chip at={ph(1, 1)} top={220} color={C.sea}>{`cao hơn mặt biển > ${alt.toLocaleString("vi-VN")} m`}</Chip>
      <SeaDistance at={ph(1, 2) - 6} lineAt={ph(1, 2) + 4} />
    </>
  );
};

const S2: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const fos = ph(2, 2);
  const iris = interpolate(f, [fos - 4, fos + 14], [0, 1400], clamp);
  return (
    <>
      <Photo src="img/dongvan-plateau.jpg" d={d} credit={CR.nks} dim={0.2} />
      <Chip at={ph(2, 0) + 4} top={130}>Đầu tháng 12 · xã Lũng Phìn</Chip>
      <Headline at={ph(2, 1)} top={380} size={110}>người ta tìm thấy…</Headline>
      <AbsoluteFill style={{ clipPath: `circle(${iris}px at 50% 45%)` }}>
        <Photo src="img/fossil-crinoids.jpg" d={d - fos} start={fos} credit={CR.todd} note={ILL} dim={0.2} from={{ scale: 1.25, x: -3 }} to={{ scale: 1.4, x: -5 }} />
        <Headline at={fos + 8} top={130} size={84} color={C.sand}>hóa thạch sinh vật ĐÁY BIỂN</Headline>
      </AbsoluteFill>
    </>
  );
};

const NoRow: React.FC<{ at: number; top: number; icon: string; text: string }> = ({ at, top, icon, text }) => {
  const p = usePop(at);
  const x = usePop(at + 16, 8);
  return (
    <div style={{ position: "absolute", top, left: 330, width: 1260, display: "flex", alignItems: "center", gap: 30, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, background: "rgba(253,248,238,.96)", borderRadius: 30, padding: "20px 36px", boxSizing: "border-box", fontFamily, fontWeight: 800, fontSize: 54, color: C.ink, boxShadow: "0 14px 40px rgba(0,0,0,.5)" }}>
      <span style={{ fontSize: 96 }}>{icon}</span>
      <span style={{ flex: 1 }}>{text}</span>
      <span style={{ fontSize: 110, color: "#d64545", transform: `scale(${x})`, lineHeight: 1 }}>✗</span>
    </div>
  );
};
const S3: Scene = ({ d }) => (
  <>
    <Photo src="img/dongvan-moon.jpg" d={d} credit={CR.nks} dim={0.5} blur={3} />
    <NoRow at={ph(3, 0) + 4} top={210} icon="🌊" text="Sóng thần cuốn lên núi?" />
    <NoRow at={ph(3, 1) + 2} top={460} icon="🦐" text="Ai đó bỏ quên hải sản?" />
  </>
);

const S4: Scene = ({ d }) => (
  <>
    <Photo src="img/dongvan-moon.jpg" d={d} credit={CR.nks} dim={0.15} from={{ scale: 1.1 }} to={{ scale: 1.22 }} />
    <Chip at={4} top={130}>Câu trả lời thật còn khó tin hơn…</Chip>
    <WaterRise at={ph(4, 1) - 4} len={d - ph(4, 1) - 6} to={90} />
    <Headline at={ph(4, 2)} top={360} size={100}>
      Ngọn núi này từng là <span style={{ color: C.sand }}>ĐÁY BIỂN</span>
    </Headline>
  </>
);

const S5: Scene = ({ d }) => {
  const title = ph(5, 1) + T(1.5);
  return (
    <>
      <KenBurns src="img/reef.png" dur={d} from={{ scale: 1.1, x: -2 }} to={{ scale: 1.25, x: 2 }} dim={0.3} />
      <Credit text={CR.noaaPd} note="Ảnh minh họa: biển nông ngày nay" />
      <GeoClock at={ph(5, 1) - 6} len={T(1.5)} to={480} top={150} size={260} />
      <Headline at={title} top={590} size={80}>
        KHI ĐỒNG VĂN CÒN LÀ <span style={{ color: C.sea }}>ĐÁY BIỂN</span>
      </Headline>
    </>
  );
};

const S6: Scene = ({ d }) => (
  <>
    <Photo src="img/dongvan-3.jpg" d={d} dim={0.25} pos="50% 62%" from={{ scale: 1.02, y: 2 }} to={{ scale: 1.14, y: -2 }} />
    <Headline at={ph(6, 1)} top={130} size={70} align="left" left={70} right={900}>Nhân vật chính 🎬</Headline>
    <Chip at={ph(6, 2)} top={250} color={C.sea}>4/12 · xã Lũng Phìn</Chip>
    <Chip at={ph(6, 4)} top={340}>Đoàn khảo sát của Công viên địa chất</Chip>
    <PhotoCard src="img/fossil-ulrichicrinus.jpg" at={ph(6, 4) + 10} box={[1050, 170, 760, 520]} label="Đá in hình bông hoa (ảnh minh họa)" rot={2} />
    <Credit text={`${CR.smith} · hóa thạch: Dwergenpaartje · CC BY-SA 3.0`} />
  </>
);

const S7: Scene = ({ d }) => {
  const live = ph(7, 2);
  return (
    <>
      <Photo src="img/fossil-crinoids.jpg" d={live} credit={CR.todd} note={ILL} dim={0.2} from={{ scale: 1.4, x: -5 }} to={{ scale: 1.15 }} />
      <Headline at={ph(7, 1)} top={160} size={130} color={C.sand}>Không phải hoa!</Headline>
      <FadeIn at={live} len={8}>
        <Photo src="img/live-proisocrinus.jpg" d={d - live} start={live} credit={CR.noaa} note="Huệ biển sống ngày nay" dim={0.2} from={{ scale: 1.15, x: 3 }} to={{ scale: 1.05, x: 0 }} />
        <Chip at={live + 6} top={130}>Huệ biển · Crinoidea</Chip>
        <Stamp at={ph(7, 3) + 6} top={300} left={170} color={C.coral} size={110}>ĐỘNG VẬT</Stamp>
      </FadeIn>
    </>
  );
};

const S8: Scene = () => {
  const f = useCurrentFrame();
  const x = usePop(ph(8, 3) + 10, 8);
  return (
    <>
      <Night a="#12303d" b="#0b1418" />
      <Chip at={2} top={110}>Ngành Da gai: họ hàng của huệ biển</Chip>
      <PhotoCard src="img/starfish.jpg" at={ph(8, 0) + 14} box={[90, 250, 420, 440]} label="Sao biển" rot={-2} />
      <PhotoCard src="img/urchin.jpg" at={ph(8, 1)} box={[560, 250, 420, 440]} label="Cầu gai" rot={1} />
      <PhotoCard src="img/cucumber.jpg" at={ph(8, 1) + 16} box={[1030, 250, 420, 440]} label="Hải sâm" rot={-1} />
      <div style={{ position: "absolute", left: 1500, top: 300, width: 360, textAlign: "center", fontSize: 250, opacity: fade(f, ph(8, 3), 6) }}>
        💐
        <div style={{ position: "absolute", inset: 0, fontFamily, fontWeight: 800, fontSize: 330, color: "#d64545", transform: `scale(${x})`, lineHeight: 1.05 }}>✗</div>
      </div>
      <Credit text="Ảnh: Avenue · CC BY-SA 3.0 / Jochen Weiland · CC BY 2.0 / Diego Delso · CC BY-SA 4.0" />
    </>
  );
};

const S9: Scene = ({ d }) => (
  <>
    <Photo src="img/live-stalked.jpg" d={d} credit={CR.noaa} note="Huệ biển có cuống, biển sâu Indonesia" dim={0.15} pos="30% 50%" from={{ scale: 1.1, x: 6 }} to={{ scale: 1.2, x: 9 }} />
    <Crinoid at={4} labelsAt={[ph(9, 2), ph(9, 1), ph(9, 0) + 12]} />
  </>
);

const S10: Scene = () => (
  <>
    <Night a="#12303d" b="#0b1418" />
    <Crinoid at={-60} left={150} top={60} labelsAt={[]} mouthAt={ph(10, 0) + 4} anusAt={ph(10, 3)} />
    <Headline at={ph(10, 1)} top={250} size={70} align="left" left={1010} right={60}>Miệng: hướng lên trên</Headline>
    <Headline at={ph(10, 3)} top={370} size={70} align="left" left={1010} right={60} color={C.coral}>Hậu môn: ngay cạnh miệng</Headline>
    <Chip at={ph(10, 5)} top={560} left={1010} size={46}>Tiến hóa: 🤐 không bình luận</Chip>
  </>
);

const S11: Scene = ({ d }) => (
  <>
    <Photo src="img/mapileng.jpg" d={d} credit={CR.hoach} dim={0.15} from={{ scale: 1.05, y: -2 }} to={{ scale: 1.18, y: 1 }} />
    <Headline at={ph(11, 0) + 4} top={140} size={84}>Sinh vật biển thì cần… biển</Headline>
    <Chip at={ph(11, 1)} top={300} left={520} color={C.sea} size={48}>Bờ biển gần nhất: ≈ 300 km</Chip>
    <Big at={ph(11, 3)} top={420} left={610} value="biển mây ☁️" size={130} />
  </>
);

const S12: Scene = ({ d }) => (
  <>
    <Photo src="img/reef.png" d={d} credit={CR.noaaPd} note="Ảnh minh họa: biển nông ngày nay" dim={0.4} from={{ scale: 1.2 }} to={{ scale: 1.3 }} />
    <Headline at={4} top={130} size={64} align="left" left={80} right={900}>3 bằng chứng:</Headline>
    <EvidenceList at={ph(12, 0) + 10} ticks={[]} top={250} />
    <Big at={ph(12, 1)} top={300} right={110} value="biển nông, ấm" note="Đồng Văn, hàng trăm triệu năm trước" size={120} color={C.sea} />
  </>
);

const S13: Scene = ({ d }) => (
  <>
    <Photo src="img/karst-sinkhole.jpg" d={d} credit={CR.bac} dim={0.3} from={{ scale: 1.06 }} to={{ scale: 1.18 }} />
    <EvidenceList at={-40} ticks={[ph(13, 0) + 6]} top={250} />
    <Big at={ph(13, 1)} top={220} right={120} value="≈ 80 %" note="diện tích là đá vôi" size={230} />
    <Chip at={ph(13, 2)} top={620} right={120} color={C.sea} size={44}>Đá vôi = đá đặc trưng của biển</Chip>
  </>
);

const S14: Scene = ({ d }) => (
  <>
    <KenBurns src="img/reef.png" dur={d} blur={10} dim={0.6} />
    <EvidenceList at={-40} done={1} ticks={[undefined, ph(14, 0) + 6]} top={250} />
    <PhotoCard src="img/limestone-coral.jpg" at={ph(14, 2)} box={[770, 150, 330, 400]} label="San hô" rot={-2} zoom={1.3} />
    <PhotoCard src="img/trilobite.jpg" at={ph(14, 3)} box={[1140, 150, 330, 400]} label="Bọ ba thùy" rot={1} pos="50% 55%" />
    <PhotoCard src="img/brachiopod.jpg" at={ph(14, 4)} box={[1510, 150, 330, 400]} label="Tay cuộn" rot={-1} zoom={1.25} />
    <Rule at={ph(14, 5)} top={680} left={900} ok={false} text="Sinh vật ao hồ, sông suối" />
    <Credit text="Ảnh: James St. John · CC BY 2.0 / Wilson44691 · PD / Ghedoghedo · CC BY-SA 4.0" note={ILL} />
  </>
);

const S15: Scene = ({ d }) => (
  <>
    <Photo src="img/ripple.jpg" d={d} credit={CR.stjohn} note="Ảnh minh họa: gợn sóng hóa đá (Tennessee, Mỹ)" dim={0.2} from={{ scale: 1.05, x: 2 }} to={{ scale: 1.2, x: -2 }} />
    <EvidenceList at={-40} done={2} ticks={[undefined, undefined, ph(15, 0) + 6]} top={250} />
    <Headline at={ph(15, 3)} top={330} size={96} align="left" left={880} right={60}>
      Đá vẫn <span style={{ color: C.sand }}>nhớ</span> mình từng ở biển
    </Headline>
  </>
);

const S16: Scene = ({ d }) => (
  <>
    <Photo src="img/limestone-coral.jpg" d={d} credit={CR.stjohn} note="Ảnh minh họa: san hô trong đá vôi (Indiana, Mỹ)" dim={0.45} from={{ scale: 1.1 }} to={{ scale: 1.3 }} />
    <Headline at={4} top={200} size={120}>Đá vôi từ đâu ra?</Headline>
    <Stamp at={ph(16, 2) + 4} top={440} left={360} color={C.coral} size={120}>PHẦN LỚN LÀ XÁC</Stamp>
  </>
);

const strataPer = 6;
const S17: Scene = ({ d }) => (
  <>
    <KenBurns src="img/reef.png" dur={d} blur={8} dim={0.5} from={{ scale: 1.2 }} to={{ scale: 1.3 }} />
    <StrataStack at={ph(17, 3)} per={strataPer} stoneAt={9999} />
    <Chip at={ph(17, 0) + 4} top={60} left={380} color={C.coral}>San hô</Chip>
    <Chip at={ph(17, 1)} top={60} left={610} color={C.ok}>Tảo vôi</Chip>
    <Chip at={ph(17, 2)} top={60} left={850}>Huệ biển</Chip>
    <Chip at={ph(17, 4)} top={60} left={1110} color={C.rock}>+ bùn, cát</Chip>
  </>
);

const S18: Scene = ({ d }) => (
  <>
    <KenBurns src="img/reef.png" dur={d} blur={8} dim={0.55} from={{ scale: 1.3 }} to={{ scale: 1.35 }} />
    <StrataStack at={-200} per={strataPer} stoneAt={ph(18, 2)} />
    <Chip at={ph(18, 0) + 4} top={60} left={380}>Lớp này đè lên lớp kia</Chip>
    <Chip at={ph(18, 1)} top={60} left={900} color={C.sea}>hàng chục → hàng trăm triệu năm</Chip>
    <Headline at={ph(18, 2) + 16} top={230} size={130} color={C.sand}>→ ĐÁ VÔI</Headline>
  </>
);

const S19: Scene = ({ d }) => (
  <>
    <Photo src="img/columnals.jpg" d={d} credit="Ảnh: Junpei Satoh · CC BY-SA 3.0" note="Đốt cuống huệ biển hóa thạch (ảnh minh họa)" dim={0.3} pos="40% 50%" from={{ scale: 1.22, x: 6 }} to={{ scale: 1.3, x: 8 }} />
    <CoinStalk at={ph(19, 1)} breakAt={ph(19, 3)} />
    <Chip at={ph(19, 2)} top={130} left={70}>Cuống = chồng đốt nhỏ, như cọc đồng xu</Chip>
    <Chip at={ph(19, 3) + 14} top={220} left={70} color={C.coral}>Chết → rã từng đốt</Chip>
  </>
);

const S20: Scene = ({ d }) => {
  const sw = ph(20, 3);
  return (
    <>
      <Photo src="img/encrinite.jpg" d={sw} credit={CR.stjohn} note="Đá vôi huệ biển (encrinite) · Kentucky, Mỹ" dim={0.1} from={{ scale: 1.05 }} to={{ scale: 1.35 }} />
      <Chip at={ph(20, 2)} top={130}>Gần như chỉ toàn đốt huệ biển</Chip>
      <FadeIn at={sw} len={8}>
        <Photo src="img/dongvan-plateau.jpg" d={d - sw} start={sw} credit={CR.nks} dim={0.3} from={{ scale: 1.15 }} to={{ scale: 1.05 }} />
        <Headline at={ph(20, 5)} top={250} size={110}>
          một <span style={{ color: C.sand }}>nghĩa trang</span> rất, rất cũ 🪦
        </Headline>
      </FadeIn>
    </>
  );
};

const Cert: React.FC<{ at: number; okAt?: number }> = ({ at, okAt }) => {
  const f = useCurrentFrame();
  const ok = okAt === undefined ? 0 : fade(f, okAt, 8);
  return (
    <Panel at={at} box={[1040, 170, 760, 560]} pad={40}>
      <div style={{ fontWeight: 800, fontSize: 52, textAlign: "center", borderBottom: `5px double ${C.ink}`, paddingBottom: 12 }}>GIẤY KHAI SINH</div>
      <div style={{ fontWeight: 700, fontSize: 42, marginTop: 34 }}>Họ tên: <b>Đá vôi Đồng Văn</b></div>
      <div style={{ fontWeight: 700, fontSize: 42, marginTop: 24 }}>Nơi sinh: <b>đáy biển</b></div>
      <div style={{ fontWeight: 700, fontSize: 42, marginTop: 24 }}>
        Ngày sinh: {ok < 0.5 ? <b style={{ color: "#d64545" }}>???</b> : <b style={{ color: "#1f9d55" }}>xem hóa thạch ✓</b>}
      </div>
      <div style={{ position: "absolute", right: 40, bottom: 30, fontSize: 110, transform: "rotate(-12deg)", opacity: 0.85 }}>{ok < 0.5 ? "🤷" : "🐚"}</div>
    </Panel>
  );
};

const S21: Scene = ({ d }) => (
  <>
    <Photo src="img/tusan.jpg" d={d} credit={CR.nks} dim={0.55} />
    <Headline at={2} top={170} size={120} align="left" left={90} right={900} color={C.sand}>Khoan đã.</Headline>
    <Big at={ph(21, 1)} top={340} left={90} value="480.000.000" note="năm? Ai đếm?" size={130} color="#fff" />
    <Cert at={ph(21, 3)} />
  </>
);

const S22: Scene = ({ d }) => (
  <>
    <Photo src="img/fossil-platycrinites.jpg" d={d} credit={CR.dwerg} note={ILL} dim={0.3} pos="50% 40%" from={{ scale: 1.05, x: -14 }} to={{ scale: 1.15, x: -16 }} />
    <Cert at={-40} okAt={ph(22, 1) + 8} />
    <Chip at={ph(22, 1)} top={130} left={70} size={46}>Giấy khai sinh của đá = hóa thạch</Chip>
  </>
);

const Brick: React.FC<{ at: number }> = ({ at }) => {
  const p = usePop(at, 12);
  return (
    <Panel at={at} box={[360, 190, 1200, 560]} pad={40}>
      <svg width={300} height={470} style={{ position: "absolute", left: 70, top: 44, transform: `rotate(${-8 + 4 * p}deg)` }}>
        <rect x={210} y={0} width={22} height={90} rx={10} fill="#333" />
        <rect x={40} y={60} width={220} height={400} rx={36} fill="#3d4650" stroke={C.ink} strokeWidth={6} />
        <rect x={68} y={96} width={164} height={110} rx={10} fill="#b7d1a6" stroke={C.ink} strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={70 + (i % 3) * 58} y={236 + Math.floor(i / 3) * 52} width={44} height={34} rx={10} fill="#d9dde2" />)}
      </svg>
      <div style={{ position: "absolute", left: 440, top: 90, right: 40, fontWeight: 800, fontSize: 60, lineHeight: 1.2 }}>
        Thấy “cục gạch” trong ảnh
        <div style={{ color: "#c2410c", marginTop: 26 }}>→ đoán được ảnh chụp thời nào</div>
        <div style={{ fontWeight: 700, fontSize: 38, marginTop: 34, color: "#555" }}>Hóa thạch chỉ thị cũng vậy.</div>
      </div>
    </Panel>
  );
};
const S23: Scene = () => {
  const f = useCurrentFrame();
  const sw = ph(23, 3) - 6;
  return (
    <>
      <Night a="#1c2a33" b="#0b1418" />
      <AbsoluteFill style={{ opacity: 1 - fade(f, sw, 8) }}>
        <IndexFossil at={0} rangesAt={ph(23, 0) + 8} pickAt={ph(23, 1) + 4} />
      </AbsoluteFill>
      <Brick at={sw + 6} />
    </>
  );
};

const S24: Scene = () => (
  <>
    <Night a="#1c2a33" b="#0b1418" />
    <Headline at={2} top={100} size={64} align="left" left={80} right={900}>⭐ Răng nón (conodont)</Headline>
    <PhotoCard src="img/conodont-pd.jpg" at={ph(24, 0) + 10} box={[110, 210, 470, 560]} rot={-2} />
    <Big at={ph(24, 1)} top={220} left={680} value="0,2–5 mm" note="mỗi chiếc răng hóa thạch" size={150} />
    <PhotoCard src="img/conodont-cc0.png" at={ph(24, 2)} box={[680, 500, 800, 258]} label="Chủ nhân: nhóm cá cổ không hàm (hình phục dựng)" />
    <Chip at={ph(24, 3)} top={130} right={70} color={C.ok} size={46}>Đồng Văn có ✓</Chip>
    <Credit text="Ảnh: Public domain / Magdaléna Kostková · CC0" note={ILL} />
  </>
);

const S25: Scene = ({ d }) => (
  <>
    <Photo src="img/limestone-stems.jpg" d={d} credit={CR.stjohn} note={ILL} dim={0.55} from={{ scale: 1.2 }} to={{ scale: 1.35 }} />
    <Panel at={ph(25, 0) + 4} box={[110, 170, 800, 300]}>
      <div style={{ fontWeight: 800, fontSize: 50 }}>Hóa thạch cho biết:</div>
      <div style={{ fontWeight: 700, fontSize: 46, marginTop: 20 }}>✓ lớp nào <b>trước</b>, lớp nào <b>sau</b></div>
      <div style={{ fontWeight: 700, fontSize: 46, marginTop: 12, color: "#d64545" }}>✗ bao nhiêu triệu năm</div>
    </Panel>
    <Headline at={ph(25, 2)} top={200} size={84} align="left" left={1010} right={60}>Con số đến từ một đồng hồ khác</Headline>
    <Stamp at={ph(25, 3)} top={520} left={1000} size={96}>☢ PHÓNG XẠ</Stamp>
  </>
);

const S26: Scene = ({ d }) => (
  <>
    <Night a="#2a2140" b="#0b1418" />
    <UPbClock at={0} decayAt={ph(26, 1)} len={d - ph(26, 1) - 20} errAt={ph(26, 3)} />
    <PhotoCard src="img/zircon2.jpg" at={ph(26, 0) + 14} box={[1500, 100, 280, 220]} label="zircon thật" rot={3} />
    <Credit text="Ảnh: Nkansah Rexford · CC BY 3.0" />
  </>
);

const S27: Scene = ({ d }) => (
  <>
    <Photo src="img/tusan.jpg" d={d} credit={CR.nks} dim={0.6} from={{ scale: 1.05 }} to={{ scale: 1.15 }} />
    <Strata14 at={0} countAt={ph(27, 1)} spanAt={ph(27, 2)} />
  </>
);

const S28: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const up = interpolate(f, [ph(28, 4), ph(28, 4) + 30], [0, 1], clamp);
  return (
    <>
      <Photo src="img/mapileng2.jpg" d={d} credit={CR.hoach} dim={0.35} from={{ scale: 1.16, y: -1 }} to={{ scale: 1.04, y: 1 }} />
      <Chip at={ph(28, 1)} top={140} color={C.ok} size={50}>Biển ✓</Chip>
      <Chip at={ph(28, 2)} top={140} left={300} color={C.ok} size={50}>Đá ✓</Chip>
      <Headline at={ph(28, 3)} top={280} size={86} align="left" left={70} right={700}>Nhưng làm sao đáy biển <span style={{ color: C.sand }}>leo lên núi</span>?</Headline>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: fade(f, ph(28, 4), 6) }}>
        <line x1={1300} x2={1300} y1={800} y2={800 - 520 * up} stroke={C.sand} strokeWidth={22} />
        <path d={`M1250 ${820 - 520 * up} l50 -70 l50 70 z`} fill={C.sand} />
        <text x={1360} y={560} fontFamily={fontFamily} fontWeight={800} fontSize={90} fill="#fff" style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.85)", strokeWidth: 10 }}>{`+${(Math.round(up * 100) * 10).toLocaleString("vi-VN")} m`}</text>
      </svg>
    </>
  );
};

const S29: Scene = () => (
  <>
    <Night />
    <Chip at={ph(29, 0) + 4} top={90} color={C.coral} size={46}>Thủ phạm: các mảng vỏ Trái Đất</Chip>
    <AbsoluteFill style={{ transform: "translateY(70px)" }}><NailPlate at={ph(29, 1) - 6} nailAt={ph(29, 2)} /></AbsoluteFill>
  </>
);

const S30: Scene = () => {
  const f = useCurrentFrame();
  const km = Math.round(interpolate(f, [ph(30, 1), ph(30, 1) + 30], [0, 4000], clamp) / 100) * 100;
  return (
    <>
      <Night />
      <Panel at={2} box={[260, 190, 1400, 560]} pad={50}>
        <div style={{ fontWeight: 800, fontSize: 76 }}>2 cm / năm <span style={{ color: "#777" }}>×</span> 200 triệu năm</div>
        <div style={{ fontWeight: 800, fontSize: 190, color: "#c2410c", marginTop: 20, opacity: fade(f, ph(30, 1), 6) }}>= {km.toLocaleString("vi-VN")} km</div>
        <div style={{ fontWeight: 700, fontSize: 36, color: "#555", marginTop: 10 }}>💅 ví dụ với tốc độ 2 cm mỗi năm</div>
      </Panel>
    </>
  );
};

const S31: Scene = ({ d }) => (
  <>
    <Night />
    <FoldUplift at={ph(31, 2)} len={d - ph(31, 2)} p0={0} p1={0.22} />
    <Chip at={ph(31, 0) + 4} top={110} size={46}>Cuối kỷ Trias · hơn 200 triệu năm trước</Chip>
    <Chip at={ph(31, 3)} top={210} color={C.coral} size={46}>Vận động tạo núi Indosini</Chip>
  </>
);

const S32: Scene = ({ d }) => (
  <>
    <Night />
    <FoldUplift at={0} len={d - 10} p0={0.22} p1={1} crackAt={ph(32, 2)} />
    <Chip at={ph(32, 0) + 2} top={110} size={44}>ép</Chip>
    <Chip at={ph(32, 1)} top={110} left={200} size={44}>uốn nếp</Chip>
    <Chip at={ph(32, 2)} top={110} left={440} size={44} color={C.coral}>đứt gãy</Chip>
    <Chip at={ph(32, 3)} top={110} left={690} size={44} color={C.sea}>nâng lên khỏi mặt nước</Chip>
  </>
);

const S33: Scene = ({ d }) => {
  const ev = ph(33, 1);
  return (
    <>
      <Photo src="img/dongvan-9.jpg" d={ev} credit={CR.smith} dim={0.2} pos="50% 45%" />
      <Chip at={4} top={130}>Đồng Văn không phải ca duy nhất</Chip>
      <FadeIn at={ev} len={8}>
        <Photo src="img/everest.jpg" d={d - ev} start={ev} credit="Ảnh: shrimpo1967 / Papa Lima Whiskey 2 · CC BY-SA 2.0" dim={0.15} pos="50% 40%" from={{ scale: 1.05 }} to={{ scale: 1.3, y: 6 }} />
        <Chip at={ev + 6} top={130} size={46}>Đỉnh Everest: đá vôi biển kỷ Ordovic</Chip>
        <Chip at={ph(33, 2)} top={225} color={C.coral} size={42}>trong đá có mảnh huệ biển, bọ ba thùy</Chip>
        <Headline at={ph(33, 4)} top={560} size={92}>
          Nóc nhà thế giới = <span style={{ color: C.sea }}>đáy biển cũ</span>
        </Headline>
      </FadeIn>
    </>
  );
};

const S34: Scene = ({ d }) => (
  <>
    <Photo src="img/dongvan-moon.jpg" d={d} credit={CR.nks} dim={0.25} from={{ scale: 1.2, x: 3 }} to={{ scale: 1.3, x: 0 }} />
    <FadeIn at={ph(34, 2) - 4}><Rain /></FadeIn>
    <Chip at={4} top={130}>Lên cạn rồi…</Chip>
    <Headline at={ph(34, 2)} top={300} size={150} color={C.sea}>MƯA 🌧️</Headline>
  </>
);

const S35: Scene = ({ d }) => {
  const f = useCurrentFrame();
  const can = usePop(ph(35, 1), 12);
  return (
    <>
      <Photo src="img/dongvan-moon.jpg" d={d} credit={CR.nks} dim={0.5} from={{ scale: 1.3 }} to={{ scale: 1.36 }} />
      <Rain n={90} />
      <Panel at={ph(35, 0) + 6} box={[150, 190, 1050, 300]} pad={44}>
        <div style={{ fontWeight: 800, fontSize: 84 }}>H₂O + CO₂ → <span style={{ color: "#c2410c" }}>H₂CO₃</span></div>
        <div style={{ fontWeight: 700, fontSize: 44, marginTop: 18, color: "#444" }}>nước mưa + khí carbonic → axit carbonic (rất yếu)</div>
      </Panel>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: can }}>
        <g transform={`translate(1480 ${220 + (1 - can) * 40}) rotate(6)`}>
          <rect x={0} y={30} width={200} height={380} rx={34} fill="#d92b2b" stroke="#fff" strokeWidth={6} />
          <ellipse cx={100} cy={32} rx={92} ry={22} fill="#cfd6dc" stroke="#fff" strokeWidth={5} />
          <text x={100} y={240} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#fff">SODA</text>
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={40 + i * 40} cy={-10 - ((f * (2 + i) + i * 30) % 90)} r={9} fill="none" stroke="#fff" strokeWidth={4} />)}
        </g>
      </svg>
      <Chip at={ph(35, 1) + 8} top={660} right={70} size={44}>cùng loại axit trong nước ngọt có ga</Chip>
    </>
  );
};

const S36: Scene = ({ d }) => {
  const a = ph(36, 3), b = ph(36, 4), c = ph(36, 5), e = ph(36, 6);
  return (
    <>
      <Photo src="img/dongvan-moon.jpg" d={a} credit={CR.nks} dim={0.35} from={{ scale: 1.36 }} to={{ scale: 1.2 }} />
      <Rain n={70} />
      <Headline at={2} top={220} size={120}>Yếu,</Headline>
      <Headline at={ph(36, 1)} top={360} size={120} color={C.sand}>nhưng kiên nhẫn ⏳</Headline>
      <FadeIn at={a} len={6}>
        <Photo src="img/karst-sinhlung.jpg" d={b - a} start={a} credit={CR.bacPd} dim={0.1} />
        <Chip at={a + 4} top={130} size={54}>hang động</Chip>
      </FadeIn>
      <FadeIn at={b} len={6}>
        <Photo src="img/karst-sinkhole.jpg" d={c - b} start={b} credit={CR.bac} dim={0.1} />
        <Chip at={b + 4} top={130} size={54}>hố sụt</Chip>
      </FadeIn>
      <FadeIn at={c} len={6}>
        <Photo src="img/tusan2.jpg" d={e - c} start={c} credit={CR.nks} dim={0.05} />
        <Chip at={c + 4} top={130} size={54}>hẻm vực (Tu Sản)</Chip>
      </FadeIn>
      <FadeIn at={e} len={6}>
        <Photo src="img/dongvan-plateau.jpg" d={d - e} start={e} credit={CR.nks} dim={0.05} from={{ scale: 1.25, y: -6 }} to={{ scale: 1.4, y: -8 }} />
        <Chip at={e + 4} top={130} size={54} color={C.coral}>đá tai mèo</Chip>
      </FadeIn>
    </>
  );
};

const S37: Scene = ({ d }) => (
  <>
    <Photo src="img/tusan.jpg" d={d} credit={CR.nks} dim={0.6} from={{ scale: 1.15 }} to={{ scale: 1.05 }} />
    <FadeIn at={0} len={1} out={ph(37, 1) - 8}><Headline at={2} top={380} size={110}>Còn một chuyện nữa…</Headline></FadeIn>
    <FadeIn at={ph(37, 1) - 4}>
      <AbsoluteFill style={{ backgroundColor: "rgba(11,20,24,.6)" }} />
      <ExtinctionCurve at={ph(37, 1) - 4} crashAt={ph(37, 3)} />
    </FadeIn>
  </>
);

const S38: Scene = ({ d }) => {
  const live = ph(38, 2);
  return (
    <>
      <Photo src="img/tusan.jpg" d={d} dim={0.75} />
      <ExtinctionCurve at={-60} crashAt={-40} surviveAt={ph(38, 1)} />
      <Chip at={ph(38, 1)} top={560} left={1150} color={C.ok} size={46}>Không phải tất cả!</Chip>
      <FadeIn at={live} len={8}>
        <Photo src="img/live-endoxocrinus.jpg" d={d - live} start={live} credit={CR.noaaPd} note="Huệ biển sống, biển sâu ngoài khơi Puerto Rico" dim={0.2} />
        <Chip at={live + 6} top={130}>Vẫn sống đến hôm nay</Chip>
        <Big at={ph(38, 3)} top={250} left={80} value="≈ 700 loài" size={190} />
      </FadeIn>
    </>
  );
};

const S39: Scene = ({ d }) => {
  const st = ph(39, 1);
  return (
    <>
      <Photo src="img/featherstar.jpg" d={st} credit="Ảnh: Holobionics · CC BY-SA 4.0" note="Sao lông: huệ biển không cuống" dim={0.1} from={{ scale: 1.05 }} to={{ scale: 1.2 }} />
      <Chip at={4} top={130}>Không đứng yên như hoa đâu</Chip>
      <FadeIn at={st} len={8}>
        <Photo src="img/live-stalked.jpg" d={d - st} start={st} credit={CR.noaa} note="Ảnh minh họa: huệ biển có cuống" dim={0.45} />
        <Headline at={st + 6} top={110} size={70}>Huệ biển có cuống… đang <span style={{ color: C.sand }}>bò</span></Headline>
        <Crawler at={ph(39, 2)} len={d - ph(39, 2) - 10} />
        <Chip at={ph(39, 4)} top={470} left={640} color={C.coral} size={50}>Với một bông hoa: thế là nhanh 🏃</Chip>
      </FadeIn>
    </>
  );
};

const S40: Scene = ({ d }) => (
  <>
    <Photo src="img/fossil-ulrichicrinus.jpg" d={d} credit={CR.dwerg} note={ILL} dim={0.35} from={{ scale: 1.2, x: 3 }} to={{ scale: 1.32, x: -2 }} />
    <Chip at={4} top={130}>Còn hoa đá ở Lũng Phìn?</Chip>
    <Stamp at={ph(40, 1)} top={260} left={230} size={96}>ĐANG XÁC MINH</Stamp>
    <Rule at={ph(40, 2)} top={500} ok={false} text="Chỉ nhìn hình dáng" />
    <Rule at={ph(40, 3)} top={630} ok text="Cấu trúc · loại đá · vị trí địa tầng" />
  </>
);

const S41: Scene = ({ d }) => (
  <>
    <Photo src="img/fossil-crinoids.jpg" d={d} credit={CR.todd} note={ILL} dim={0.45} from={{ scale: 1.1 }} to={{ scale: 1.25 }} />
    <Headline at={2} top={110} size={70} align="left" left={90} right={600}>Nếu bạn gặp hóa thạch:</Headline>
    <Rule at={ph(41, 1)} top={230} ok text="Chụp ảnh 📷" />
    <Rule at={ph(41, 2)} top={360} ok text="Báo ban quản lý" />
    <Rule at={ph(41, 3)} top={490} ok={false} text="Cạy mang về" />
    <Chip at={ph(41, 4)} top={650} left={90} color={C.sea} size={44}>Đợi mấy trăm triệu năm rồi, thêm vài hôm cũng được ⏳</Chip>
  </>
);

const S42: Scene = ({ d }) => (
  <>
    <Photo src="img/mapileng2.jpg" d={d} credit={CR.hoach} dim={0.15} from={{ scale: 1.04, y: 1 }} to={{ scale: 1.16, y: -1 }} />
    <Chip at={4} top={130}>Lần tới lên Đồng Văn…</Chip>
    <FadeIn at={ph(42, 2) - 4} out={ph(42, 3) + 20} len={14}>
      <WaterRise at={ph(42, 2) - 4} len={30} to={80} />
    </FadeIn>
    <Headline at={ph(42, 2)} top={320} size={92}>Bạn đang đứng trên một <span style={{ color: C.sand }}>đáy biển</span></Headline>
    <Chip at={ph(42, 3) + 6} top={560} left={640} color={C.sea} size={54}>chỉ là hơi cao: &gt; 1.000 m</Chip>
  </>
);

const S43: Scene = ({ d }) => {
  const nx = ph(43, 2);
  return (
    <>
      <Photo src="img/dongvan-plateau.jpg" d={d} dim={0.4} from={{ scale: 1.05 }} to={{ scale: 1.2 }} />
      <Headline at={4} top={130} size={72} left={200} right={200}>Bạn còn biết nơi nào ở Việt Nam có <span style={{ color: C.sand }}>hóa thạch biển trên núi</span>?</Headline>
      <Chip at={ph(43, 1)} top={360} left={720} color={C.sea} size={50}>Bình luận nhé 👇</Chip>
      <PhotoCard src="img/trangan-wide.jpg" at={nx} box={[560, 470, 800, 330]} label="Xem tiếp: bí ẩn 12.000 năm ở Tràng An" />
      <Credit text={`${CR.nks} · Tràng An: Jakub Hałun · CC BY 4.0`} />
    </>
  );
};

export const SCENES: Scene[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43];
