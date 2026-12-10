// Short: "Việt Nam từng có loài vượn cao 3 mét" (Thẩm Khuyên, Gigantopithecus blacki) — 11 scenes, same look/music as TBH1.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import narration from "./narration.json";
import { Captions, Chip, Credit, FadeIn, Headline, KenBurns, Scrim, fontFamily } from "./kit";
import { Crop, Dossier, K, Stamp } from "./evidence";
import { FamilyTree, ForestShift, G, SizeCompare, Survivors, TeethGrid } from "./giganto";

export const FPS = 30;
const T = (sec: number) => Math.round(sec * FPS);
const EXTRA: Record<number, number> = { 1: 0.4, 5: 0.4, 6: 0.3, 11: 1.8 };
export const sceneFrames = narration.map((s) => T(s.duration + (EXTRA[s.id] ?? 0)));
export const totalFrames = sceneFrames.reduce((a, b) => a + b, 0);
const ph = (id: number, i: number) => T(narration[id - 1].phrases[i].start);

const MANAS = "Ảnh: Michal Maňas · CC BY 4.0";
const ORANG = "Ảnh: Thomas Fuhrmann · CC BY-SA 4.0";

const Night: React.FC = () => <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #232830, #0b0c0f 70%)" }} />;

const Illustr: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 50, right: 50, fontFamily, fontWeight: 700, fontSize: 26, color: "#fff", background: "rgba(0,0,0,.55)", padding: "8px 18px", borderRadius: 12 }}>
    {text}
  </div>
);

const S1: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/binhgia.jpg" dur={d} from={{ scale: 1.25 }} to={{ scale: 1.4 }} dim={0.55} />
    <Stamp at={2} top={120} size={70}>VƯỢN KHỔNG LỒ</Stamp>
    <SizeCompare at={ph(1, 0) + 6} growAt={ph(1, 1)} />
    <Chip at={ph(1, 2)} top={420} left={90} color={K.bone} size={36}>to hơn khỉ đột</Chip>
    <Illustr text="Hình minh họa tỉ lệ" />
    <Credit text="Ảnh: Hứa Chí Thân · CC BY-SA 4.0" />
  </>
);

const S2: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/cave-tamthanh.jpg" dur={d} from={{ scale: 1.05 }} to={{ scale: 1.25, y: 3 }} dim={0.45} />
    <Chip at={ph(2, 0)} top={200} color={K.bone} size={42}>Hang Thẩm Khuyên · Lạng Sơn</Chip>
    <Chip at={ph(2, 1)} top={300} color={K.red} size={40}>
      <span style={{ color: "#fff" }}>khai quật giữa thập niên 1960</span>
    </Chip>
    <Crop src="img/giganto-molar.jpg" rect={[0, 0, 761, 803]} box={[290, 470, 500, 520]} start={ph(2, 2)} dur={d - ph(2, 2)} zoom={1.1} />
    <Illustr text="Ảnh minh họa: động Tam Thanh, Lạng Sơn" />
    <Credit text="Ảnh: Adam Jones · CC BY-SA 2.0 · Răng: Gerbil · CC BY-SA 3.0" />
  </>
);

const S3: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/giganto-restoration.jpg" dur={d} from={{ scale: 1.05, y: 4 }} to={{ scale: 1.2, y: 2 }} dim={0.25} objectPosition="50% 30%" />
    <Dossier
      at={ph(3, 0) + 6}
      top={640}
      gap={16}
      rows={[
        ["Tên", "Gigantopithecus"],
        ["Cao", "~3 m"],
        ["Nặng", "200–300 kg"],
        ["Kỷ lục", "linh trưởng lớn nhất"],
      ]}
    />
    <Illustr text="Mô hình phục dựng" />
    <Credit text={MANAS} />
  </>
);

const S4: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const time = ph(4, 3);
  const both = interpolate(f, [time, time + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Night />
      <Crop src="img/giganto-molar.jpg" rect={[0, 0, 761, 803]} box={[70, 240, 440, 460]} dur={d} />
      <FadeIn at={ph(4, 1)} len={8}>
        <Crop src="img/erectus.jpg" rect={[0, 500, 3840, 4000]} box={[570, 240, 440, 460]} start={ph(4, 1)} dur={d} />
      </FadeIn>
      <div style={{ position: "absolute", top: 730, left: 70, width: 440, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 38, color: G.gold }}>răng vượn khổng lồ</div>
      <div style={{ position: "absolute", top: 730, left: 570, width: 440, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 38, color: K.bone, opacity: interpolate(f, [ph(4, 1), ph(4, 1) + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        người đứng thẳng
      </div>
      <div style={{ position: "absolute", top: 860, left: 0, right: 0, textAlign: "center", opacity: both }}>
        <span style={{ display: "inline-block", fontFamily, fontWeight: 800, fontSize: 56, color: "#fff", background: K.red, padding: "12px 34px", borderRadius: 18, transform: `scale(${0.7 + 0.3 * both})` }}>~475.000 năm trước</span>
      </div>
      <Illustr text="Hình vẽ minh họa" />
      <Credit text="Răng: Gerbil · CC BY-SA 3.0 · Hình vẽ: Tales from the Workshop · CC0" />
    </>
  );
};

const S5: React.FC<{ d: number }> = ({ d }) => (
  <>
    <Night />
    <TeethGrid at={ph(5, 2)} jawAt={ph(5, 3)} />
    <FadeIn at={0} len={6} out={ph(5, 2) - 8}>
      <Crop src="img/giganto-mandible.jpg" rect={[0, 200, 3305, 1900]} box={[60, 360, 960, 560]} dur={d} zoom={1.1} />
      <Chip at={ph(5, 1)} top={980} left={180} color={K.bone} size={42}>gần 100 năm tìm kiếm</Chip>
    </FadeIn>
    <Stamp at={ph(5, 4)} top={560} size={74}>
      0 XƯƠNG THÂN
    </Stamp>
    <Credit text="Hàm: James St. John · CC BY 2.0" />
  </>
);

const S6: React.FC<{ d: number }> = ({ d }) => {
  const sw = ph(6, 2);
  return (
    <>
      <KenBurns src="img/herbalist-shop.jpg" dur={sw} from={{ scale: 1.1 }} to={{ scale: 1.3 }} dim={0.35} />
      <Chip at={ph(6, 1)} top={200} color={K.bone} size={42}>Hồng Kông · 1935</Chip>
      <Illustr text="Ảnh minh họa: tiệm thuốc bắc" />
      <FadeIn at={sw} len={8}>
        <Night />
        <Crop src="img/dragonbone-ming.jpg" rect={[100, 200, 1900, 2800]} box={[200, 230, 680, 900]} start={sw} dur={d - sw} zoom={1.08} />
        <Stamp at={ph(6, 3)} top={990} size={90}>
          "RĂNG RỒNG"
        </Stamp>
        <Credit text="Hình: sách thuốc thời Minh, Wellcome Collection · CC BY 4.0" />
      </FadeIn>
      <FadeIn at={0} len={1} out={sw - 6}>
        <Credit text="Ảnh: Mk2010 · CC BY-SA 3.0" />
      </FadeIn>
    </>
  );
};

const S7: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/orangutan.jpg" dur={d} from={{ scale: 1.2 }} to={{ scale: 1.3 }} dim={0.7} blur={6} />
    <Chip at={ph(7, 0)} top={160} color={K.bone} size={40}>Protein men răng · 1,9 triệu năm tuổi</Chip>
    <FamilyTree at={ph(7, 1) - 10} leafAt={ph(7, 2)} />
    <Credit text={`${ORANG} · ${MANAS}`} />
  </>
);

const S8: React.FC<{ d: number }> = () => (
  <>
    <Night />
    <Chip at={2} top={130} color={K.red} size={50}>
      <span style={{ color: "#fff" }}>Vì sao biến mất?</span>
    </Chip>
    <ForestShift at={ph(8, 1)} thinAt={ph(8, 3)} fruitAt={ph(8, 4)} />
    <Illustr text="Hình vẽ minh họa" />
  </>
);

const S9: React.FC<{ d: number }> = () => (
  <>
    <Night />
    <Survivors at={0} giantAt={ph(9, 3)} endAt={ph(9, 5)} />
    <Credit text={`${ORANG} · ${MANAS}`} />
  </>
);

const S10: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/yeti-footprint.jpg" dur={d} from={{ scale: 1.05 }} to={{ scale: 1.25 }} dim={0.45} objectPosition="50% 40%" />
    <Chip at={ph(10, 0)} top={170} color={K.bone} size={42}>Người Tuyết = hậu duệ?</Chip>
    <Stamp at={ph(10, 3)} top={560} size={72}>
      CHƯA CÓ
      <br />
      BẰNG CHỨNG
    </Stamp>
    <Illustr text="Tượng dấu chân 'Người Tuyết'" />
    <Credit text="Ảnh: Seanutbutter · CC BY-SA 3.0" />
  </>
);

const S11: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/giganto-restoration.jpg" dur={d} from={{ scale: 1.15, y: 4 }} to={{ scale: 1.35, y: 6 }} dim={0.55} objectPosition="50% 30%" />
    <Headline at={ph(11, 1)} top={420} size={96} color={G.gold}>
      Bạn có dám vào rừng?
    </Headline>
    <Headline at={ph(11, 1) + 30} top={720} size={56} color={K.bone}>
      Bình luận cho mình biết
    </Headline>
    <Credit text={MANAS} />
  </>
);

// Background music: "Cave Cold Case" (Google Flow Music, prompt G), reused from TBH1.
const MUSIC_SRC = "music/cave-cold-case.mp3";
const MUSIC_DELAY = T(1.0);
const speech: boolean[] = (() => {
  const on = new Array(totalFrames).fill(false);
  let base = 0;
  narration.forEach((s, i) => {
    s.phrases.forEach((p) => {
      for (let f = T(p.start - 0.1); f < T(p.end + 0.15); f++) on[base + f] = true;
    });
    base += sceneFrames[i];
  });
  return on;
})();
const musicVol = (() => {
  const raw = speech.map((v) => (v ? 0.22 : 0.45));
  const k = 8;
  return raw.map((_, i) => {
    let a = 0, n = 0;
    for (let j = i - k; j <= i + k; j++) if (j >= 0 && j < raw.length) { a += raw[j]; n++; }
    return (a / n) * Math.min(1, (totalFrames - i) / 8);
  });
})();

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];

export const GigaShort: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: K.night }}>
      <Sequence from={MUSIC_DELAY} layout="none">
        <Audio src={staticFile(MUSIC_SRC)} volume={(f) => musicVol[f + MUSIC_DELAY] ?? 0} />
      </Sequence>
      {SCENES.map((Scene, i) => {
        const d = sceneFrames[i];
        const n = narration[i];
        const el = (
          <Sequence key={n.id} name={`Cảnh ${n.id}`} from={from} durationInFrames={d}>
            <Scene d={d} />
            <Scrim />
            <Captions phrases={n.phrases} />
            <Audio src={staticFile(n.audio)} />
          </Sequence>
        );
        from += d;
        return el;
      })}
    </AbsoluteFill>
  );
};
