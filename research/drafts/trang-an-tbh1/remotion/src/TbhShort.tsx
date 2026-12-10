// Short: "Vụ án mạng 12.000 năm ở Tràng An" (TBH1, Stimpson et al. 2025) — 11 scenes, case-file look.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import narration from "./narration.json";
import { Captions, Chip, Credit, FadeIn, Headline, KenBurns, Scrim, fontFamily, usePop } from "./kit";
import { Crop, DotGrid, Dossier, HandChain, IslandMap, K, Magnifier, NeckRib, Scale, Stamp, Timeline } from "./evidence";

export const FPS = 30;
const T = (sec: number) => Math.round(sec * FPS);
const EXTRA: Record<number, number> = { 1: 0.4, 6: 0.4, 11: 1.8 };
export const sceneFrames = narration.map((s) => T(s.duration + (EXTRA[s.id] ?? 0)));
export const totalFrames = sceneFrames.reduce((a, b) => a + b, 0);
const ph = (id: number, i: number) => T(narration[id - 1].phrases[i].start);

const PAPER = "Hình: Stimpson và cộng sự 2025 · CC BY 4.0";
const HALUN = "Ảnh: Jakub Hałun · CC BY 4.0";

const Night: React.FC = () => <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #232830, #0b0c0f 70%)" }} />;

const Illustr: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", top: 50, right: 50, fontFamily, fontWeight: 700, fontSize: 26, color: "#fff", background: "rgba(0,0,0,.55)", padding: "8px 18px", borderRadius: 12 }}>
    {text}
  </div>
);

const S1: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const hit = ph(1, 3);
  const flash = interpolate(f, [hit, hit + 3, hit + 14], [0, 0.55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <KenBurns src="img/trangan-portrait-1.jpg" dur={d} from={{ scale: 1.05, y: 2 }} to={{ scale: 1.3, y: -2 }} dim={interpolate(f, [0, hit], [0.15, 0.5], { extrapolateRight: "clamp" })} />
      <Chip at={ph(1, 1)} top={230} color={K.bone} size={40}>Tràng An · Ninh Bình</Chip>
      <Stamp at={hit} top={480}>
        VỤ ÁN
        <br />
        12.000 NĂM
      </Stamp>
      <AbsoluteFill style={{ background: K.red, opacity: flash, mixBlendMode: "multiply" }} />
      <Credit text={HALUN} />
    </>
  );
};

const S2: React.FC<{ d: number }> = ({ d }) => (
  <>
    <Night />
    <Stamp at={2} top={150} size={64}>TANG VẬT #268</Stamp>
    <Crop src="img/paper-fig6.jpg" rect={[462, 262, 86, 146]} box={[300, 360, 480, 760]} dur={d} zoom={1.15} />
    <Chip at={ph(2, 2)} top={1420} left={200} color={K.bone} size={44}>18 mm · 0,4 g · thạch anh sữa</Chip>
    <Credit text={PAPER} />
  </>
);

const S3: React.FC<{ d: number }> = ({ d }) => (
  <>
    <Night />
    <Crop src="img/paper-fig2.jpg" rect={[228, 0, 190, 188]} box={[300, 150, 480, 480]} dur={d} />
    <Dossier
      at={ph(3, 1)}
      top={700}
      gap={14}
      rows={[
        ["Giới tính", "nam"],
        ["Tuổi", "~35"],
        ["Chiều cao", "~1,7 m"],
        ["Sức khỏe", "tốt"],
      ]}
    />
    <Credit text={PAPER} />
  </>
);

const S4: React.FC<{ d: number }> = ({ d }) => (
  <>
    <Night />
    <Stamp at={2} top={110} size={62}>KHÔNG CHẾT NGAY</Stamp>
    <Crop src="img/paper-fig6.jpg" rect={[25, 105, 215, 165]} box={[90, 300, 900, 560]} dur={d} zoom={1.12} />
    <Timeline at={ph(4, 1)} top={880} />
    <Credit text={PAPER} />
  </>
);

const S5: React.FC<{ d: number }> = () => (
  <>
    <Night />
    <AbsoluteFill style={{ transform: "translateY(-230px)" }}>
      <NeckRib at={2} ribAt={T(1.0)} hitAt={T(2.0)} />
    </AbsoluteFill>
    <Chip at={ph(5, 1)} top={120} color={K.red} size={44}>
      <span style={{ color: "#fff" }}>chỉ 0,2–1% dân số có</span>
    </Chip>
    <Illustr text="Hình vẽ minh họa" />
  </>
);

const S6: React.FC<{ d: number }> = () => (
  <>
    <Night />
    <DotGrid at={ph(6, 1)} quartzAt={ph(6, 1) + T(1.2)} oneAt={ph(6, 2)} />
    <Chip at={ph(6, 1)} top={150} color={K.bone} size={42}>615 đồ đá · 25 bằng thạch anh</Chip>
    <Chip at={ph(6, 2)} top={250} color={K.red} size={42}>
      <span style={{ color: "#fff" }}>1 món khác hẳn</span>
    </Chip>
  </>
);

const Hypo: React.FC<{ n: number }> = ({ n }) => (
  <Stamp at={2} top={150} size={70}>
    GIẢ THUYẾT {n}
  </Stamp>
);

const S7: React.FC<{ d: number }> = ({ d }) => {
  const map = ph(7, 2);
  return (
    <>
      <KenBurns src="img/microliths-kebaran.jpg" dur={map} from={{ scale: 1.1 }} to={{ scale: 1.3 }} dim={0.3} />
      <Hypo n={1} />
      <Illustr text="Ảnh minh họa: vi thạch khí ở Israel" />
      <Credit text="Ảnh: Gary Todd · CC0" />
      <FadeIn at={map} len={8}>
        <Night />
        <IslandMap at={map} times={[ph(7, 3), ph(7, 4)]} />
        <Chip at={map + 4} top={200} color={K.bone} size={40}>Người lạ từ các đảo phương nam?</Chip>
      </FadeIn>
    </>
  );
};

const S8: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/milky-quartz.jpg" dur={d} from={{ scale: 1.2 }} to={{ scale: 1.35 }} dim={0.6} blur={4} />
    <Hypo n={2} />
    <HandChain at={ph(8, 1)} len={d - ph(8, 1) - 6} />
    <Chip at={ph(8, 1)} top={1060} left={90} color={K.bone} size={40}>Hàng trao đổi qua nhiều tay?</Chip>
    <Credit text="Ảnh: James St. John · CC BY 2.0" />
  </>
);

const S9: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/microliths-obsidian-jp.jpg" dur={d} from={{ scale: 1.0 }} to={{ scale: 1.0 }} dim={0.35} />
    <Hypo n={3} />
    <Magnifier src="img/microliths-obsidian-jp.jpg" at={ph(9, 1)} len={d - ph(9, 1)} imgW={1920} imgH={1440} />
    <Chip at={ph(9, 3)} top={1000} left={90} color={K.bone} size={38}>Mái đá Ngườm · 18.500–10.700 năm trước</Chip>
    <Illustr text="Ảnh minh họa: vi thạch khí ở Nhật" />
    <Credit text="Ảnh: Pekachu · CC BY-SA 4.0" />
  </>
);

const S10: React.FC<{ d: number }> = () => {
  const b = usePop(ph(10, 2), 9);
  return (
    <>
      <Night />
      <Scale at={0} tipAt={ph(10, 1) + T(0.8)} />
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", opacity: b }}>
        <span style={{ display: "inline-block", transform: `scale(${b}) rotate(-3deg)`, border: `7px solid ${K.bone}`, color: K.bone, fontFamily, fontWeight: 800, fontSize: 60, padding: "8px 32px", borderRadius: 16, background: "rgba(0,0,0,.45)" }}>
          CHƯA CHẮC CHẮN
        </span>
      </div>
    </>
  );
};

const S11: React.FC<{ d: number }> = ({ d }) => {
  const end = ph(11, 3);
  return (
    <>
      <Night />
      <Crop src="img/paper-fig2.jpg" rect={[10, 195, 400, 250]} box={[60, 300, 960, 600]} dur={end} zoom={1.1} />
      <Credit text={PAPER} />
      <FadeIn at={end - 4} len={10}>
        <KenBurns src="img/trangan-portrait-3.jpg" start={end} dur={d - end} from={{ scale: 1.1 }} to={{ scale: 1.25 }} dim={0.45} />
        <Headline at={ph(11, 4)} top={420} size={120} color={K.red}>
          Ai đã bắn ông?
        </Headline>
        <Headline at={ph(11, 4) + 30} top={720} size={58} color={K.bone}>
          Bình luận giả thuyết của bạn
        </Headline>
        <Credit text={HALUN} />
      </FadeIn>
    </>
  );
};

// Background music: "Cave Cold Case" (Google Flow Music, prompt G). Delayed so its silent tail starts with the last scene.
const MUSIC_SRC = "music/cave-cold-case.mp3";
const MUSIC_DELAY = T(1.5);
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
const deathStart = sceneFrames.slice(0, 3).reduce((a, b) => a + b, 0);
const deathEnd = deathStart + sceneFrames[3] + sceneFrames[4];
const musicVol = (() => {
  const raw = speech.map((v, i) => {
    const base = v ? 0.22 : 0.45;
    return i >= deathStart && i < deathEnd ? base * 0.6 : base;
  });
  const k = 8;
  return raw.map((_, i) => {
    let a = 0, n = 0;
    for (let j = i - k; j <= i + k; j++) if (j >= 0 && j < raw.length) { a += raw[j]; n++; }
    return (a / n) * Math.min(1, (totalFrames - i) / 8);
  });
})();

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];

export const TbhShort: React.FC = () => {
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
