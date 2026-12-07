// Short: "Hóa thạch đáy biển trên cao nguyên đá Đồng Văn" — 10 scenes, real photos + drawn explainers.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import narration from "./narration.json";
import { C, Captions, Chip, Credit, FadeIn, Headline, KenBurns, Scrim, fontFamily, usePop } from "./kit";
import { CrinoidDiagram, FoldUplift, GeoClock, Rain, StrataStack, WaterRise } from "./diagrams";

export const FPS = 30;
const T = (sec: number) => Math.round(sec * FPS);
const EXTRA: Record<number, number> = { 3: 0.5, 10: 2.2 };
export const sceneFrames = narration.map((s) => T(s.duration + (EXTRA[s.id] ?? 0)));
export const totalFrames = sceneFrames.reduce((a, b) => a + b, 0);
const ph = (id: number, i: number) => T(narration[id - 1].phrases[i].start);

const Illustr: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      top: 120,
      right: 50,
      fontFamily,
      fontWeight: 700,
      fontSize: 26,
      color: "#fff",
      background: "rgba(0,0,0,.55)",
      padding: "8px 18px",
      borderRadius: 12,
    }}
  >
    {text}
  </div>
);

const S1: React.FC<{ d: number }> = ({ d }) => {
  const flower = ph(1, 3);
  const f = useCurrentFrame();
  const alt = Math.round(interpolate(f, [ph(1, 1), ph(1, 1) + 30], [0, 1000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const iris = interpolate(f, [flower - 4, flower + 14], [0, 1500], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <KenBurns src="img/dongvan-portrait.jpg" dur={flower} from={{ scale: 1.05, y: 3 }} to={{ scale: 1.25, y: -3 }} />
      <Chip at={ph(1, 0) + 6} top={210}>Đồng Văn · Hà Giang cũ</Chip>
      <Chip at={ph(1, 1)} top={310} color={C.sea}>{`độ cao > ${alt.toLocaleString("vi-VN")} m`}</Chip>
      <Credit text="Ảnh: Benjamin Smith · CC BY-SA 4.0" />
      <AbsoluteFill style={{ clipPath: `circle(${iris}px at 50% 42%)` }}>
        <KenBurns src="img/fossil-crinoids.jpg" start={flower} dur={d - flower} from={{ scale: 1.5, x: -6 }} to={{ scale: 1.7, x: -8 }} />
        <Illustr text="Ảnh minh họa, không phải mẫu ở Đồng Văn" />
        <Credit text="Ảnh: Gary Todd · CC0" />
      </AbsoluteFill>
    </>
  );
};

const S2: React.FC<{ d: number }> = ({ d }) => {
  const live = ph(2, 1);
  return (
    <>
      <KenBurns src="img/fossil-crinoids.jpg" dur={live} from={{ scale: 1.7, x: -8 }} to={{ scale: 1.3 }} dim={0.25} />
      <Headline at={2} top={300} size={110} color={C.sand}>
        Không phải hoa!
      </Headline>
      <FadeIn at={live} len={8}>
        <KenBurns src="img/live-proisocrinus.jpg" start={live} dur={d - live} from={{ scale: 1.35, x: 8 }} to={{ scale: 1.15, x: 4 }} dim={0.35} />
        <Credit text="Ảnh: NOAA · CC BY 2.0 · huệ biển sống ngày nay" />
      </FadeIn>
      <Sequence from={ph(2, 2)} layout="none">
        <CrinoidDiagram at={0} labelsAt={30} />
      </Sequence>
      <Chip at={ph(2, 3)} top={1400} left={110} color={C.sand} size={38}>
        Ngành Da gai: sao biển · cầu gai · hải sâm
      </Chip>
    </>
  );
};

const S3: React.FC<{ d: number }> = ({ d }) => {
  const f = useCurrentFrame();
  const q = usePop(ph(3, 1), 8);
  const pulse = 1 + 0.05 * Math.sin(f / 4);
  return (
    <>
      <KenBurns src="img/dongvan-plateau.jpg" dur={d} from={{ scale: 1.1 }} to={{ scale: 1.25 }} dim={0.45} />
      <div
        style={{
          position: "absolute",
          top: 380,
          width: "100%",
          textAlign: "center",
          fontFamily,
          fontWeight: 800,
          fontSize: 520,
          color: C.sand,
          transform: `scale(${q * pulse})`,
          textShadow: "0 10px 50px rgba(0,0,0,.7)",
        }}
      >
        ?
      </div>
      <Credit text="Ảnh: NKSTTSSHNVN · CC BY-SA 4.0" />
    </>
  );
};

const S4: React.FC<{ d: number }> = ({ d }) => {
  const reef = T(2.2);
  return (
    <>
      <KenBurns src="img/dongvan-plateau.jpg" dur={reef} from={{ scale: 1.25 }} to={{ scale: 1.3 }} dim={0.2} />
      <WaterRise at={4} len={reef - 4} />
      <FadeIn at={reef} len={10}>
        <KenBurns src="img/reef.png" start={reef} dur={d - reef} from={{ scale: 1.2, x: -4 }} to={{ scale: 1.35, x: 4 }} />
        <Illustr text="Ảnh minh họa: biển nông ngày nay" />
        <Credit text="Ảnh: NOAA Fisheries · Public domain" />
      </FadeIn>
      <GeoClock at={6} len={T(2.6)} to={480} />
    </>
  );
};

const S5: React.FC<{ d: number }> = ({ d }) => {
  const photo = ph(5, 4) - 4;
  return (
    <>
      <KenBurns src="img/reef.png" dur={photo} from={{ scale: 1.35 }} to={{ scale: 1.5 }} blur={8} dim={0.5} />
      <StrataStack at={T(0.6)} per={Math.floor((photo - T(0.6) - 25) / 14)} />
      <FadeIn at={photo} len={8}>
        <KenBurns src="img/limestone-stems.jpg" start={photo} dur={d - photo} from={{ scale: 1.6 }} to={{ scale: 1.9 }} />
        <Chip at={photo + 4} top={260} color={C.sand} size={40}>
          Cuống huệ biển hóa thạch trong đá vôi
        </Chip>
        <Credit text="Ảnh: James St. John · CC BY 2.0 · mẫu ở Ohio, Mỹ" />
      </FadeIn>
    </>
  );
};

const S6: React.FC<{ d: number }> = ({ d }) => {
  const photo = ph(6, 2) + T(0.9);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(#20323b, #0b1418)" }} />
      <FoldUplift at={T(0.3)} len={photo - T(0.3)} />
      <Chip at={T(0.4)} top={240} color={C.coral} size={40}>
        Vận động tạo núi Indosini · cuối kỷ Trias
      </Chip>
      <FadeIn at={photo} len={10}>
        <KenBurns src="img/mapileng2.jpg" start={photo} dur={d - photo} from={{ scale: 1.3, x: 5 }} to={{ scale: 1.45, x: -3 }} />
        <Credit text="Ảnh: Hoach Le Dinh · CC0 · Mã Pí Lèng" />
      </FadeIn>
    </>
  );
};

const S7: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/dongvan-moon.jpg" dur={d} from={{ scale: 1.3, x: 6 }} to={{ scale: 1.5, x: -6 }} />
    <Rain />
    <Chip at={T(0.5)} top={240} color={C.sea} size={40}>
      Mưa + CO₂ → axit yếu → hòa tan đá vôi
    </Chip>
    <Chip at={ph(7, 1)} top={340} color={C.sand} size={44}>
      = núi đá tai mèo
    </Chip>
    <Credit text="Ảnh: NKSTTSSHNVN · CC BY-SA 4.0 · Bãi đá mặt trăng" />
  </>
);

const S8: React.FC<{ d: number }> = ({ d }) => {
  const split = ph(8, 1);
  const full = ph(8, 2);
  const f = useCurrentFrame();
  const slide = interpolate(f, [split, split + 12], [960, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <AbsoluteFill style={{ height: 960 }}>
        <KenBurns src="img/fossil-platycrinites.jpg" dur={d} from={{ scale: 1.1 }} to={{ scale: 1.25 }} />
        <Chip at={T(0.2)} top={120} size={40}>Hóa thạch · 300–480 triệu năm</Chip>
      </AbsoluteFill>
      <AbsoluteFill style={{ top: 960, height: 960, transform: `translateY(${slide}px)` }}>
        <KenBurns src="img/live-endoxocrinus.jpg" start={split} dur={d - split} from={{ scale: 1.3 }} to={{ scale: 1.5 }} />
        <Chip at={split + 8} top={40} color={C.sea} size={40}>Còn sống · biển sâu hôm nay</Chip>
      </AbsoluteFill>
      <FadeIn at={full} len={10}>
        <KenBurns src="img/live-proisocrinus.jpg" start={full} dur={d - full} from={{ scale: 1.6, x: 10 }} to={{ scale: 1.9, x: 12 }} />
        <Credit text="Ảnh: NOAA · CC BY 2.0 / Public domain; Dwergenpaartje · CC BY-SA 3.0" />
      </FadeIn>
    </>
  );
};

const Rule: React.FC<{ at: number; top: number; ok: boolean; text: string }> = ({ at, top, ok, text }) => {
  const p = usePop(at);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 90,
        right: 90,
        display: "flex",
        alignItems: "center",
        gap: 26,
        opacity: p,
        transform: `translateX(${(1 - p) * -60}px)`,
        background: "rgba(253,248,238,.95)",
        borderRadius: 28,
        padding: "22px 30px",
        fontFamily,
        fontWeight: 800,
        fontSize: 48,
        color: C.ink,
      }}
    >
      <span style={{ fontSize: 70, color: ok ? "#1f9d55" : "#d64545" }}>{ok ? "✓" : "✗"}</span>
      {text}
    </div>
  );
};

const S9: React.FC<{ d: number }> = ({ d }) => {
  const b = usePop(T(0.3), 9);
  return (
    <>
      <KenBurns src="img/fossil-ulrichicrinus.jpg" dur={d} from={{ scale: 1.6, x: 6 }} to={{ scale: 1.8, x: -4 }} dim={0.3} />
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <span
          style={{
            display: "inline-block",
            transform: `scale(${b}) rotate(-4deg)`,
            border: `8px solid ${C.sand}`,
            color: C.sand,
            fontFamily,
            fontWeight: 800,
            fontSize: 80,
            padding: "10px 40px",
            borderRadius: 20,
            background: "rgba(0,0,0,.45)",
          }}
        >
          ĐANG XÁC MINH
        </span>
      </div>
      <Rule at={ph(9, 2)} top={480} ok text="Chụp ảnh, báo ban quản lý" />
      <Rule at={ph(9, 3)} top={640} ok={false} text="Cạy mang về" />
      <Credit text="Ảnh minh họa: Dwergenpaartje · CC BY-SA 3.0" />
    </>
  );
};

const S10: React.FC<{ d: number }> = ({ d }) => (
  <>
    <KenBurns src="img/mapileng2.jpg" dur={d} from={{ scale: 1.2, y: 3 }} to={{ scale: 1.4, y: -2 }} dim={0.25} />
    <Headline at={ph(10, 1) + 20} top={330} size={74} color={C.sand}>
      Bình luận cho mình biết nhé!
    </Headline>
    <Credit text="Ảnh: Hoach Le Dinh · CC0" />
  </>
);


// Background music: "Did You Know?" (Google Flow Music, prompt C). Trimmed 1.2 s so its button ending lands on the last frame.
const MUSIC_SRC = "music/did-you-know-flow.mp3";
const MUSIC_FROM_SEC = 1.2;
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
  // The track's first ~20 s are ~9 dB quieter than the rest: lift them so the bed stays even.
  const lift = (i: number) => interpolate(i / FPS + MUSIC_FROM_SEC, [0, 18, 25], [2.6, 2.6, 1], { extrapolateRight: "clamp" });
  const raw = speech.map((v, i) => (v ? 0.16 : 0.32) * lift(i));
  const k = 8;
  return raw.map((_, i) => {
    let a = 0, n = 0;
    for (let j = i - k; j <= i + k; j++) if (j >= 0 && j < raw.length) { a += raw[j]; n++; }
    const fade = Math.min(1, i / 15, (totalFrames - i) / 8);
    return (a / n) * Math.max(0, fade);
  });
})();

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];

export const DongVanShort: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <Audio src={staticFile(MUSIC_SRC)} trimBefore={MUSIC_FROM_SEC * FPS} volume={(f) => musicVol[f] ?? 0} />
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
