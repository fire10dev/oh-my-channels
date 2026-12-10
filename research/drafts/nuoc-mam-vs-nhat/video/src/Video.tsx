import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/BeVietnamPro';
import spec from './video.json';

const {fontFamily} = loadFont('normal', {weights: ['500', '800', '900'], subsets: ['vietnamese', 'latin']});
const YELLOW = '#FFD34D';
const INK = '#14100c';
const stroke = '0 0 2px #000, 0 4px 18px rgba(0,0,0,.85), 3px 3px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000';

type Ov = {chapter?: string; big?: string; sub?: string; list?: string[]; split?: string[]; label?: string[]};
type Shot = {start: number; dur: number; img: string | null; hint: string; move: string};
type Cap = {start: number; dur: number; text: string};
type Beat = {id: string; ch: string; start: number; dur: number; ov: Ov; shots: Shot[]; caps: Cap[]};

const S = (sec: number) => Math.round(sec * spec.fps);

const ShotView: React.FC<{shot: Shot}> = ({shot}) => {
  const f = useCurrentFrame();
  const n = Math.max(1, S(shot.dur));
  const p = interpolate(f, [0, n], [0, 1], {extrapolateRight: 'clamp'});
  const m = shot.move;
  const scale = m === 'in' ? 1.04 + 0.12 * p : m === 'out' ? 1.16 - 0.12 * p : 1.14;
  const tx = m === 'left' ? 4 - 8 * p : m === 'right' ? -4 + 8 * p : 0;
  const ty = m === 'up' ? 3 - 6 * p : 0;
  const fadeIn = interpolate(f, [0, 5], [0.4, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: INK, overflow: 'hidden'}}>
      {shot.img ? (
        <Img src={staticFile(`img/${shot.img}`)} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: fadeIn,
          transform: `scale(${scale}) translate(${tx}%, ${ty}%)`}} />
      ) : (
        <AbsoluteFill style={{background: 'linear-gradient(135deg,#3a2a1a,#0f2b2e)', justifyContent: 'center', alignItems: 'center', padding: 160}}>
          <div style={{fontFamily, color: '#c9b79a', fontSize: 40, textAlign: 'center'}}>[ẢNH CHỜ] {shot.hint}</div>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 100%)'}} />
    </AbsoluteFill>
  );
};

const Pop: React.FC<{children: React.ReactNode; delay?: number; hold?: number}> = ({children, delay = 0, hold}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {damping: 12, stiffness: 160}});
  const out = hold ? interpolate(f, [hold - 8, hold], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  return <div style={{transform: `scale(${0.6 + 0.4 * s})`, opacity: Math.min(s, out)}}>{children}</div>;
};

const Overlay: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const n = S(b.dur);
  const o = b.ov;
  if (o.chapter) {
    const a = interpolate(f, [0, 8, S(2.6), S(3.0)], [0, 1, 1, 0], {extrapolateRight: 'clamp'});
    return (
      <AbsoluteFill style={{backgroundColor: `rgba(10,8,6,${0.62 * a})`, justifyContent: 'center', alignItems: 'center'}}>
        <div style={{opacity: a, textAlign: 'center'}}>
          <div style={{width: 120, height: 6, background: YELLOW, margin: '0 auto 36px'}} />
          <Pop><div style={{fontFamily, fontWeight: 900, fontSize: 104, color: '#fff', textShadow: stroke, maxWidth: 1500, lineHeight: 1.12}}>{o.chapter}</div></Pop>
        </div>
      </AbsoluteFill>
    );
  }
  if (o.big) {
    const hold = Math.min(n, S(5));
    return (
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <Pop hold={hold}>
          <div style={{textAlign: 'center'}}>
            <div style={{fontFamily, fontWeight: 900, fontSize: o.big.length <= 4 ? 260 : o.big.length <= 12 ? 150 : 104, color: YELLOW, textShadow: stroke, lineHeight: 1}}>{o.big}</div>
            {o.sub && <div style={{fontFamily, fontWeight: 800, fontSize: 52, color: '#fff', textShadow: stroke, marginTop: 18}}>{o.sub}</div>}
          </div>
        </Pop>
      </AbsoluteFill>
    );
  }
  if (o.list) {
    const step = Math.max(10, Math.floor((n - S(1)) / o.list.length));
    return (
      <AbsoluteFill style={{justifyContent: 'center', paddingLeft: 110}}>
        <div style={{background: 'rgba(12,10,8,.72)', borderLeft: `10px solid ${YELLOW}`, padding: '40px 56px', borderRadius: 8, maxWidth: 1100}}>
          {o.list.map((t, i) => {
            const on = f >= i * step;
            const cur = on && f < (i + 1) * step;
            return (
              <div key={i} style={{fontFamily, fontWeight: i === 0 && t.includes('·') && /^\d/.test(t) ? 900 : 800, fontSize: 58, lineHeight: 1.35,
                color: cur ? YELLOW : '#fff', opacity: on ? 1 : 0, transform: `translateX(${on ? 0 : -30}px)`}}>{t}</div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }
  if (o.split) {
    return (
      <AbsoluteFill style={{flexDirection: 'row'}}>
        {o.split.map((t, i) => (
          <AbsoluteFill key={i} style={{left: i ? '50%' : 0, width: '50%', justifyContent: 'flex-start', alignItems: 'center', paddingTop: 120}}>
            <Pop delay={i * 12}>
              <div style={{fontFamily, fontWeight: 900, fontSize: t.length > 14 ? 60 : 96, color: i ? '#fff' : YELLOW, textShadow: stroke, textAlign: 'center', maxWidth: 820}}>{t}</div>
            </Pop>
          </AbsoluteFill>
        ))}
        <div style={{position: 'absolute', left: '50%', top: 90, bottom: 260, width: 6, background: 'rgba(255,255,255,.8)'}} />
      </AbsoluteFill>
    );
  }
  if (o.label) {
    const x = interpolate(f, [0, 10], [-700, 0], {extrapolateRight: 'clamp'});
    return (
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 80, top: 90, transform: `translateX(${x}px)`, background: 'rgba(12,10,8,.78)', borderLeft: `12px solid ${YELLOW}`, padding: '24px 44px'}}>
          <div style={{fontFamily, fontWeight: 900, fontSize: 76, color: YELLOW}}>{o.label[0]}</div>
          <div style={{fontFamily, fontWeight: 800, fontSize: 44, color: '#fff'}}>{o.label[1]}</div>
        </div>
      </AbsoluteFill>
    );
  }
  return null;
};

// Phụ đề: mỗi câu chia cụm ≤ 7 chữ, thời gian chia theo số ký tự
const chunks = (c: Cap) => {
  const w = c.text.split(' ');
  const k = Math.ceil(w.length / 7);
  const per = Math.ceil(w.length / k);
  const parts: string[] = [];
  for (let i = 0; i < w.length; i += per) parts.push(w.slice(i, i + per).join(' '));
  const tot = parts.reduce((a, p) => a + p.length, 0);
  let t = c.start;
  return parts.map((p) => {
    const d = (c.dur * p.length) / tot;
    const r = {start: t, dur: d, text: p};
    t += d;
    return r;
  });
};

const Caption: React.FC<{text: string}> = ({text}) => (
  <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 70}}>
    <div style={{fontFamily, fontWeight: 800, fontSize: 50, color: '#fff', background: 'rgba(0,0,0,.6)', padding: '10px 28px', borderRadius: 10, textAlign: 'center', maxWidth: 1600}}>{text}</div>
  </AbsoluteFill>
);

export const NuocMam: React.FC = () => {
  const beats = spec.beats as Beat[];
  return (
    <AbsoluteFill style={{backgroundColor: INK}}>
      {beats.flatMap((b) => b.shots.map((s, i) => (
        <Sequence key={`${b.id}-s${i}`} from={S(s.start)} durationInFrames={Math.max(1, S(s.dur) + 1)}>
          <ShotView shot={s} />
        </Sequence>
      )))}
      {beats.map((b) => (
        <Sequence key={`${b.id}-ov`} from={S(b.start)} durationInFrames={Math.max(1, S(b.dur))}>
          <Overlay b={b} />
        </Sequence>
      ))}
      {beats.flatMap((b) => b.caps.flatMap(chunks).map((c, i) => (
        <Sequence key={`${b.id}-c${i}`} from={S(c.start)} durationInFrames={Math.max(1, S(c.dur))}>
          <Caption text={c.text} />
        </Sequence>
      )))}
      <Audio src={staticFile('vo.wav')} />
    </AbsoluteFill>
  );
};
