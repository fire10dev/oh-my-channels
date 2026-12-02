// MINDTOBURN 16:9 long. Data: src/<vid>.json from tools/build_edit.py (edit.json + Kokoro timing).
// Self-made editorial graphics only: no generated footage, no fake UIs, no images of real people.
import {loadFont as loadSerif} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadSans} from '@remotion/google-fonts/Inter';
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const {fontFamily: serif} = loadSerif('normal', {weights: ['600', '700'], subsets: ['latin']});
const {fontFamily: sans} = loadSans('normal', {weights: ['400', '500', '600'], subsets: ['latin']});

export const FPS = 30;
const C = {bg: '#15171a', bg2: '#1d2024', gold: '#c8a45a', steel: '#6f8fa8', ink: '#e9e4d8', dim: '#8a8a86', red: '#a5513f'};

type Beat = {k: string; start: number; end: number; [x: string]: any};
type Chapter = {title: string; sub: string; start: number; dur: number; audio: string; beats: Beat[]};
export type LongData = {vid: string; total: number; chapters: Chapter[]; music: {src: string; gain: number} | null};

const ease = Easing.bezier(0.22, 1, 0.36, 1);
const useIn = (delay = 0, len = 18) => {
  const f = useCurrentFrame();
  return interpolate(f - delay, [0, len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
};

const Fade: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 12, dur - 12, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const s = interpolate(f, [0, dur], [1.0, 1.035]);
  return <AbsoluteFill style={{opacity: o, transform: `scale(${s})`}}>{children}</AbsoluteFill>;
};

const Bg: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${C.bg2} 0%, ${C.bg} 70%, #0c0d0f 100%)`}} />
);

const Center: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: 160}}>{children}</AbsoluteFill>
);

const Rule: React.FC<{w?: number; color?: string}> = ({w = 120, color = C.gold}) => {
  const p = useIn(6, 24);
  return <div style={{width: w * p, height: 3, background: color, margin: '28px 0'}} />;
};

const Text: React.FC<{b: Beat}> = ({b}) => {
  const p = useIn();
  const big = b.text.length < 14;
  return (
    <Center>
      <div style={{fontFamily: serif, fontWeight: 700, color: C.ink, fontSize: big ? 150 : 92, textAlign: 'center', lineHeight: 1.1, opacity: p, transform: `translateY(${(1 - p) * 24}px)`, letterSpacing: big ? 6 : 0}}>{b.text}</div>
      {b.sub ? <><Rule /><div style={{fontFamily: sans, color: C.steel, fontSize: 44, textAlign: 'center', opacity: useIn(14)}}>{b.sub}</div></> : null}
    </Center>
  );
};

const Title: React.FC<{b: Beat}> = ({b}) => (
  <Center>
    <div style={{fontFamily: serif, fontWeight: 700, color: C.ink, fontSize: 220, letterSpacing: 30, opacity: useIn(0, 30)}}>{b.text}</div>
    <Rule w={420} />
    <div style={{fontFamily: sans, fontWeight: 500, color: C.gold, fontSize: 48, letterSpacing: 18, opacity: useIn(20, 30)}}>{b.sub}</div>
  </Center>
);

const Year: React.FC<{b: Beat}> = ({b}) => (
  <Center>
    <div style={{fontFamily: serif, fontWeight: 700, color: C.gold, fontSize: 200, opacity: useIn()}}>{b.year}</div>
    <Rule w={200} color={C.steel} />
    <div style={{fontFamily: sans, color: C.ink, fontSize: 52, opacity: useIn(12)}}>{b.label}</div>
  </Center>
);

const List: React.FC<{b: Beat}> = ({b}) => {
  const step = Math.max(10, Math.floor(((b.end - b.start) * FPS * 0.5) / b.items.length));
  return (
    <Center>
      <div style={{display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'flex-start'}}>
        {b.items.map((it: string, i: number) => {
          const p = useIn(i * step);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 36, opacity: p, transform: `translateX(${(1 - p) * -30}px)`}}>
              <div style={{width: 14, height: 14, background: C.gold, transform: 'rotate(45deg)'}} />
              <div style={{fontFamily: sans, fontWeight: 500, color: C.ink, fontSize: 66}}>{it}</div>
            </div>
          );
        })}
      </div>
    </Center>
  );
};

const Timeline: React.FC<{b: Beat}> = ({b}) => {
  const n = b.items.length;
  const p = useIn(0, 40);
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 180px'}}>
      <div style={{position: 'relative', height: 300}}>
        <div style={{position: 'absolute', top: 150, left: 0, height: 3, width: `${p * 100}%`, background: C.steel}} />
        {b.items.map(([y, l]: [string, string], i: number) => {
          const x = n === 1 ? 50 : (i / (n - 1)) * 100;
          const on = i === b.hi;
          const q = useIn(8 + i * 8);
          return (
            <div key={i} style={{position: 'absolute', left: `${x}%`, top: 0, transform: 'translateX(-50%)', textAlign: 'center', opacity: on ? q : q * 0.55, width: 420}}>
              <div style={{fontFamily: serif, fontWeight: 700, color: on ? C.gold : C.ink, fontSize: on ? 76 : 58, height: 110, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>{y}</div>
              <div style={{margin: '30px auto', width: on ? 26 : 18, height: on ? 26 : 18, borderRadius: 99, background: on ? C.gold : C.steel}} />
              <div style={{fontFamily: sans, color: C.ink, fontSize: 36}}>{l}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Data: React.FC<{b: Beat}> = ({b}) => (
  <Center>
    <div style={{fontFamily: serif, fontWeight: 700, color: C.gold, fontSize: 230, opacity: useIn(0, 30)}}>{b.value}</div>
    <div style={{fontFamily: sans, color: C.ink, fontSize: 54, textAlign: 'center', opacity: useIn(16)}}>{b.label}</div>
    <div style={{fontFamily: sans, color: C.dim, fontSize: 30, marginTop: 50, opacity: useIn(30)}}>Source: {b.src}</div>
  </Center>
);

const Quote: React.FC<{b: Beat}> = ({b}) => (
  <Center>
    <div style={{fontFamily: serif, color: C.gold, fontSize: 200, lineHeight: 0.6, opacity: useIn()}}>“</div>
    <div style={{fontFamily: serif, fontWeight: 600, color: C.ink, fontSize: 76, textAlign: 'center', lineHeight: 1.25, maxWidth: 1450, opacity: useIn(8, 30)}}>{b.text}</div>
    <Rule w={160} color={C.steel} />
    <div style={{fontFamily: sans, color: C.dim, fontSize: 34, opacity: useIn(24)}}>{b.cite}</div>
  </Center>
);

const Fork: React.FC<{b: Beat}> = ({b}) => {
  const p = useIn(0, 36);
  const path = (dy: number, on: boolean) => (
    <path d={`M 260 540 L 860 540 C 1060 540 1100 ${540 + dy} 1300 ${540 + dy} L 1660 ${540 + dy}`} fill="none"
      stroke={on ? C.gold : C.steel} strokeWidth={on ? 8 : 5} strokeDasharray="2000" strokeDashoffset={2000 * (1 - p)} opacity={b.hi === -1 || on ? 1 : 0.45} />
  );
  const lab = (dy: number, t: string, on: boolean) => (
    <div style={{position: 'absolute', left: 1300, top: 540 + dy - 80, fontFamily: sans, fontWeight: 600, fontSize: 42, color: on ? C.gold : C.ink, opacity: useIn(24) * (b.hi === -1 || on ? 1 : 0.5)}}>{t}</div>
  );
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>{path(-220, b.hi === 0)}{path(220, b.hi === 1)}</svg>
      {lab(-220, b.a, b.hi === 0)}{lab(220, b.b, b.hi === 1)}
      <div style={{position: 'absolute', left: 260, top: 470, fontFamily: sans, fontSize: 36, color: C.dim}}>NOKIA</div>
    </AbsoluteFill>
  );
};

const Chain: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const n = b.nodes.length;
  const w = 1500 / n;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center'}}>
        {b.nodes.map((t: string, i: number) => {
          const p = useIn(i * 8);
          const broke = b.broken >= 0 && i >= b.broken;
          const shake = broke ? Math.sin(f / 3 + i) * interpolate(f, [20, 50], [0, 6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
          return (
            <React.Fragment key={i}>
              {i > 0 && <div style={{width: 90, height: 4, background: broke ? C.red : C.steel, opacity: broke ? 0.5 : 1, transform: `rotate(${broke ? shake * 3 : 0}deg)`}} />}
              <div style={{width: w - 90, padding: '40px 0', border: `3px solid ${broke ? C.red : C.gold}`, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 40, color: C.ink, opacity: p * (broke ? 0.75 : 1), transform: `translateY(${shake}px)`}}>{t}</div>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Bridge: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const p = useIn(0, 40);
  const crack = b.state === 'broken' ? interpolate(f, [30, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease}) : 0;
  const sag = b.state === 'strained' ? 30 + Math.sin(f / 20) * 6 : b.state === 'broken' ? 40 : 0;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <rect x={120} y={560} width={420} height={360} fill={C.bg2} stroke={C.steel} strokeWidth={3} opacity={p} />
        <rect x={1380} y={560} width={420} height={360} fill={C.bg2} stroke={C.gold} strokeWidth={3} opacity={p} />
        <path d={`M 540 560 Q 960 ${560 + sag} ${540 + 420 * p * 2} 560`} fill="none" stroke={C.gold} strokeWidth={6} opacity={1 - crack} />
        {crack > 0 && <>
          <path d={`M 540 560 Q 700 ${580 + sag} 900 ${600 + crack * 260}`} fill="none" stroke={C.gold} strokeWidth={6} />
          <path d={`M 1380 560 Q 1220 ${580 + sag} 1020 ${600 + crack * 200}`} fill="none" stroke={C.steel} strokeWidth={6} />
        </>}
        {[...Array(9)].map((_, i) => {
          const x = 560 + i * 100;
          return <line key={i} x1={x} y1={565 + sag * Math.sin((Math.PI * (x - 540)) / 840)} x2={x} y2={520} stroke={C.dim} strokeWidth={2} opacity={p * (1 - crack) * 0.6} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 120, width: 420, top: 950, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 34, color: C.steel, letterSpacing: 4}}>{b.left}</div>
      <div style={{position: 'absolute', left: 1380, width: 420, top: 950, textAlign: 'center', fontFamily: sans, fontWeight: 600, fontSize: 34, color: C.gold, letterSpacing: 4}}>{b.right}</div>
    </AbsoluteFill>
  );
};

const Bars: React.FC<{b: Beat}> = ({b}) => {
  const max = Math.max(...b.rows.map((r: [string, number]) => r[1]));
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 220px'}}>
      <div style={{fontFamily: sans, fontWeight: 600, color: C.ink, fontSize: 46, marginBottom: 70, opacity: useIn()}}>{b.title}</div>
      {b.rows.map(([l, v]: [string, number], i: number) => {
        const p = useIn(10 + i * 14, 40);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', marginBottom: 46}}>
            <div style={{width: 280, fontFamily: sans, fontSize: 48, color: C.ink}}>{l}</div>
            <div style={{height: 90, width: (1100 * v * p) / max, background: i === 0 ? C.gold : C.steel}} />
            <div style={{marginLeft: 30, fontFamily: serif, fontWeight: 700, fontSize: 64, color: C.ink, opacity: p}}>{v}</div>
          </div>
        );
      })}
      <div style={{fontFamily: sans, color: C.dim, fontSize: 30, marginTop: 30}}>Source: {b.src}</div>
    </AbsoluteFill>
  );
};

const Placeholder: React.FC<{b: Beat}> = ({b}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
    <div style={{width: 1200, height: 680, border: `4px dashed ${C.dim}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 30}}>
      <div style={{fontFamily: sans, fontWeight: 600, color: C.red, fontSize: 52, letterSpacing: 8}}>{b.label}</div>
      <div style={{fontFamily: sans, color: C.ink, fontSize: 44, textAlign: 'center', padding: '0 60px'}}>{b.note}</div>
    </div>
  </AbsoluteFill>
);

const Brand: React.FC = () => (
  <Center>
    <div style={{fontFamily: serif, fontWeight: 700, color: C.ink, fontSize: 170, letterSpacing: 16, opacity: useIn(0, 30)}}>MINDTOBURN</div>
    <Rule w={360} />
    <div style={{fontFamily: sans, color: C.gold, fontSize: 46, letterSpacing: 20, opacity: useIn(20, 30)}}>IGNITE YOUR CURIOSITY.</div>
  </Center>
);


// Licensed photo (Wikimedia CC/PD, see assets/SOURCES.md). Portrait shots sit on a blurred, darkened fill.
const Photo: React.FC<{b: Beat}> = ({b}) => {
  const f = useCurrentFrame();
  const dur = (b.end - b.start) * FPS;
  const t = f / Math.max(1, dur);
  const src = staticFile(b.src);
  const z = b.zoom ?? 'in';
  const s = z === 'in' ? 1.0 + 0.08 * t : 1.08 - 0.08 * t;
  const x = (b.pan ?? 0) * t * 40;
  const side = b.items || b.text;
  return (
    <AbsoluteFill>
      {b.mode === 'portrait' ? (
        <>
          <Img src={src} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) brightness(0.35)', transform: 'scale(1.2)'}} />
          <AbsoluteFill style={{justifyContent: 'center', alignItems: side ? 'flex-start' : 'center', paddingLeft: side ? 260 : 0}}>
            <Img src={src} style={{height: '88%', objectFit: 'contain', transform: `scale(${s}) translateX(${x}px)`, filter: 'saturate(0.75) contrast(1.05)', boxShadow: '0 40px 120px rgba(0,0,0,0.7)'}} />
          </AbsoluteFill>
        </>
      ) : (
        <Img src={src} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s}) translateX(${x}px)`, filter: `saturate(0.7) brightness(${b.dim ?? 0.75})`}} />
      )}
      {side && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: b.mode === 'portrait' ? 'flex-end' : 'center', paddingRight: b.mode === 'portrait' ? 220 : 0}}>
          {b.text ? (
            <div style={{textAlign: 'center'}}>
              <div style={{fontFamily: serif, fontWeight: 700, color: b.mode === 'portrait' ? C.ink : C.gold, fontSize: b.text.length < 8 ? 190 : 110, letterSpacing: b.text.length < 8 ? 20 : 0, opacity: useIn(10, 30), textShadow: '0 6px 40px rgba(0,0,0,0.8)'}}>{b.text}</div>
              {b.sub && <div style={{fontFamily: sans, color: C.ink, fontSize: 48, opacity: useIn(24), textShadow: '0 4px 20px rgba(0,0,0,0.9)'}}>{b.sub}</div>}
            </div>
          ) : (
            <div style={{display: 'flex', flexDirection: 'column', gap: 40}}>
              {b.items.map((it: string, i: number) => {
                const p = useIn(12 + i * 40);
                return <div key={i} style={{fontFamily: serif, fontWeight: 600, color: C.ink, fontSize: 64, opacity: p, transform: `translateX(${(1 - p) * 30}px)`}}>{it}</div>;
              })}
            </div>
          )}
        </AbsoluteFill>
      )}
      {b.credit && <div style={{position: 'absolute', right: 40, bottom: 26, fontFamily: sans, fontSize: 20, color: 'rgba(233,228,216,0.55)'}}>{b.credit}</div>}
    </AbsoluteFill>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.07, mixBlendMode: 'overlay',
      backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' seed='${Math.floor(random(f) * 100)}'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`}} />
  );
};

const BEATS: Record<string, React.FC<{b: Beat}>> = {
  text: Text, title: Title, year: Year, list: List, timeline: Timeline, data: Data, quote: Quote,
  fork: Fork, chain: Chain, bridge: Bridge, bars: Bars, ph: Placeholder, brand: Brand, photo: Photo,
};

const ChapterTag: React.FC<{ch: Chapter}> = ({ch}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 15, 100, 120], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 90, top: 70, opacity: o}}>
      <div style={{fontFamily: sans, fontWeight: 600, color: C.gold, fontSize: 28, letterSpacing: 8}}>{ch.title.toUpperCase()}</div>
      <div style={{fontFamily: serif, color: C.ink, fontSize: 40, marginTop: 8}}>{ch.sub}</div>
    </div>
  );
};

export const LongVideo: React.FC<{data: LongData}> = ({data}) => {
  const {durationInFrames} = useVideoConfig();
  const fr = (s: number) => Math.round(s * FPS);
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Bg />
      {data.chapters.map((ch, ci) => (
        <React.Fragment key={ci}>
          <Sequence from={fr(ch.start)} durationInFrames={fr(ch.dur) + 2}>
            <Audio src={staticFile(ch.audio)} />
          </Sequence>
          {ch.beats.map((b, bi) => {
            const Comp = BEATS[b.k];
            const isLast = ci === data.chapters.length - 1 && bi === ch.beats.length - 1;
            const end = isLast ? durationInFrames / FPS : b.end;
            const dur = Math.max(1, fr(end) - fr(b.start));
            return (
              <Sequence key={bi} from={fr(b.start)} durationInFrames={dur}>
                <Fade dur={dur}><Comp b={b} /></Fade>
              </Sequence>
            );
          })}
          {ci > 0 && ci < data.chapters.length && (
            <Sequence from={fr(ch.start)} durationInFrames={120}><ChapterTag ch={ch} /></Sequence>
          )}
        </React.Fragment>
      ))}
      {data.music && <Audio src={staticFile(data.music.src)} volume={data.music.gain} />}
      <Grain />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(0,0,0,0.75)', pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};
