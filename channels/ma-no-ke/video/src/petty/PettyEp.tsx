// The Petty Ghost — one component for long (16:9) and shorts (9:16), driven by timeline.json from channels/the-petty-ghost/tools/pg.py
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing, random} from 'remotion';
import {loadFont as loadElite} from '@remotion/google-fonts/SpecialElite';
import {loadFont as loadFell} from '@remotion/google-fonts/IMFellEnglish';
import {loadFont as loadBebas} from '@remotion/google-fonts/BebasNeue';

const ELITE = loadElite().fontFamily;
const FELL = loadFell('italic').fontFamily;
const BEBAS = loadBebas().fontFamily;

export type Shot = {id: string; t: number; d: number; img?: string; move?: string; focus?: number; host?: 'wide' | 'close'; title?: string; stamp?: string;
  card?: {kind: 'file' | 'quote' | 'next'; name?: string; region?: string; src?: string; text?: string}};
export type Line = {t: number; d: number; who: string; text: string};
export type TL = {code: string; fps: number; duration: number; frames: number; vertical: boolean; shots: Shot[]; lines: Line[]; mano: number[]};
export type Props = {tl: TL; dir: string; audio: string; captions?: boolean};

const XF = 0.3; // crossfade seconds
const ease = Easing.bezier(0.45, 0, 0.55, 1);

// ---------- image shot with motivated camera move ----------
const ImgShot: React.FC<{src: string; move?: string; dur: number; vertical: boolean; focus?: number}> = ({src, move = 'hold', dur, vertical, focus = 50}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const p = ease(Math.min(1, f / (dur * fps)));
  let s = 1.04, x = 0, y = 0;
  if (move === 'push') s = interpolate(p, [0, 1], [1.02, 1.13]);
  if (move === 'slowpush') s = interpolate(p, [0, 1], [1.02, 1.07]);
  if (move === 'pull') s = interpolate(p, [0, 1], [1.13, 1.02]);
  if (move === 'panR') { s = 1.12; x = interpolate(p, [0, 1], [4, -4]); }
  if (move === 'panL') { s = 1.12; x = interpolate(p, [0, 1], [-4, 4]); }
  if (move === 'hold') { s = 1.04 + 0.01 * p; }
  if (vertical) { x = x * 3; } // more lateral travel on the vertical crop
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#05070d'}}>
      <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${focus}% 50%`, transform: `scale(${s}) translate(${x}%, ${y}%)`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />
    </AbsoluteFill>
  );
};

// ---------- Mano: B02 master shown as drawn (owner 28/11: no code-drawn mouth/eyelids/smoke — looked fake).
// Only ambient light: a slow, smooth glow on the oil lamp already in the picture.
const MW = 1344, MH = 1792;

const Mano: React.FC<{f: number}> = ({f}) => {
  const glow = 0.8 + 0.12 * Math.sin(f / 9) + 0.08 * Math.sin(f / 4.3 + 1.7);
  return (
    <div style={{position: 'absolute', width: MW, height: MH, left: 0, top: 0}}>
      <Img src={staticFile('pg/mano.png')} style={{width: MW, height: MH, position: 'absolute'}} />
      <div style={{position: 'absolute', left: 20, top: 1280, width: 360, height: 420, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,190,90,0.3), rgba(255,190,90,0) 70%)', opacity: glow, mixBlendMode: 'screen'}} />
    </div>
  );
};

const HostShot: React.FC<{mode: 'wide' | 'close'; mano: number[]; from: number; vertical: boolean; dur: number; photo?: string}> = ({mode, mano, from, vertical, dur, photo}) => {
  const f = useCurrentFrame(); const {width, height, fps} = useVideoConfig();
  const p = Math.min(1, f / (dur * fps));
  let scale: number, left: number, top: number;
  if (vertical) {
    scale = mode === 'close' ? 2.0 : width / MW;
    left = mode === 'close' ? width / 2 - 732 * scale : 0;
    top = mode === 'close' ? height * 0.38 - 506 * scale : height * 0.06;
  } else if (mode === 'close') {
    scale = 2.05 + 0.04 * p; left = width / 2 - 732 * scale; top = height * 0.5 - 506 * scale;
  } else {
    scale = (height / MH) * (1.0 + 0.02 * p); left = width - MW * scale - 70; top = height - MH * scale;
  }
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#070a12'}}>
      <Img src={staticFile('pg/mano.png')} style={{position: 'absolute', width: '120%', height: '120%', left: '-10%', top: '-10%', objectFit: 'cover', filter: 'blur(38px) brightness(0.45) saturate(0.9)'}} />
      <div style={{position: 'absolute', left, top, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
        <Mano f={from + f} />
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 65% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.5) 100%)'}} />
      {photo && mode === 'wide' && !vertical && <Evidence src={photo} f={f} />}
    </AbsoluteFill>
  );
};

// pinned 'evidence photo' of the case on the left of the wide host shot (Mano's case board)
const Evidence: React.FC<{src: string; f: number}> = ({src, f}) => {
  const sw = Math.sin(f / 40) * 0.8;
  const o = interpolate(f, [4, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 120, top: 190, width: 760, padding: '22px 22px 70px', background: '#efe6d2', opacity: o,
      transform: `rotate(${-4 + sw}deg)`, transformOrigin: '50% 0', boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}}>
      <Img src={src} style={{width: '100%', aspectRatio: '16/9', objectFit: 'cover', filter: 'sepia(0.25) contrast(1.05)'}} />
      <div style={{position: 'absolute', left: 300, top: -18, width: 160, height: 40, background: 'rgba(230,220,180,0.75)', transform: 'rotate(3deg)'}} />
      <div style={{position: 'absolute', left: 30, bottom: 14, fontFamily: ELITE, fontSize: 30, color: '#3a2e22', letterSpacing: 4}}>EVIDENCE · FILE 01</div>
    </div>
  );
};

// ---------- cards ----------
const FileCard: React.FC<{c: NonNullable<Shot['card']>; vertical: boolean}> = ({c, vertical}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [6, 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const x = interpolate(f, [6, 16], [-40, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: vertical ? 60 : 90, top: vertical ? 1220 : 150, width: vertical ? 960 : 620, padding: '34px 40px', opacity: o, transform: `translateX(${x}px) rotate(-1.5deg)`,
      background: '#e9dcc0', color: '#2a2118', fontFamily: ELITE, boxShadow: '0 18px 40px rgba(0,0,0,0.55)', border: '2px solid #b8a27a'}}>
      <div style={{fontSize: 26, letterSpacing: 6, opacity: 0.7}}>CASE FILE · APPLICANT</div>
      <div style={{fontSize: 74, lineHeight: 1.05, margin: '10px 0 16px', fontFamily: BEBAS, letterSpacing: 2}}>{c.name}</div>
      <div style={{fontSize: 30}}>REGION: {c.region}</div>
      <div style={{fontSize: 24, marginTop: 14, opacity: 0.8}}>SOURCE: {c.src}</div>
    </div>
  );
};

const QuoteCard: React.FC<{text: string; vertical: boolean}> = ({text, vertical}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: vertical ? 'flex-start' : 'center', alignItems: 'center', paddingTop: vertical ? 230 : 0}}>
      <div style={{opacity: o, background: 'rgba(8,10,18,0.62)', padding: '30px 54px', borderTop: '2px solid #c9a96a', borderBottom: '2px solid #c9a96a',
        fontFamily: FELL, fontStyle: 'italic', color: '#f3e6c8', fontSize: vertical ? 54 : 58, lineHeight: 1.35, textAlign: 'center', whiteSpace: 'pre-line', maxWidth: vertical ? 980 : 1400}}>
        {text}
      </div>
    </AbsoluteFill>
  );
};

const NextCard: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [8, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <div style={{position: 'absolute', left: 90, bottom: 110, opacity: o, fontFamily: BEBAS, fontSize: 72, color: '#f3e6c8', letterSpacing: 3, textShadow: '0 4px 18px #000'}}>{text}</div>;
};

const Stamp: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 5], [2.4, 1], {extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const o = interpolate(f, [0, 3], [0, 1], {extrapolateRight: 'clamp'});
  const shake = f >= 5 && f < 11 ? (random(`s${f}`) - 0.5) * 14 : 0;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: `translate(${shake + 330}px, ${shake / 2 + 60}px)`}}>
      <div style={{transform: `scale(${s}) rotate(-12deg)`, opacity: o, border: '14px solid #c0262d', color: '#c0262d', padding: '6px 46px', borderRadius: 18,
        fontFamily: BEBAS, fontSize: 230, letterSpacing: 14, background: 'rgba(255,240,228,0.82)', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>{text}</div>
    </AbsoluteFill>
  );
};

const TitleCard: React.FC<{text: string; dir: string; vertical: boolean}> = ({text, dir, vertical}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const sp = interpolate(f, [0, 90], [22, 12], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#05070d', justifyContent: 'center', alignItems: 'center'}}>
      <Img src={staticFile(`${dir}/img/K01.jpg`)} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.28) blur(3px)'}} />
      <div style={{opacity: o, textAlign: 'center', position: 'relative'}}>
        <div style={{fontFamily: ELITE, color: '#c9a96a', fontSize: vertical ? 40 : 36, letterSpacing: 10}}>THE PETTY GHOST · FILE 01</div>
        <div style={{fontFamily: BEBAS, color: '#f3e6c8', fontSize: vertical ? 170 : 190, letterSpacing: sp, marginTop: 8}}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- captions (shorts only) ----------
const Captions: React.FC<{lines: Line[]}> = ({lines}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
  const l = lines.find((x) => t >= x.t && t < x.t + x.d + 0.15);
  if (!l) return null;
  const words = l.text.split(' '); const n = Math.ceil(words.length / 5);
  const chunks = Array.from({length: n}, (_, i) => words.slice(Math.floor(i * words.length / n), Math.floor((i + 1) * words.length / n)).join(' '));
  const k = Math.min(n - 1, Math.floor(((t - l.t) / l.d) * n));
  const color = l.who === 'MN' ? '#ffffff' : l.who === 'BR' ? '#f1c27d' : '#bfe3ff';
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 340}}>
      <div style={{fontFamily: BEBAS, fontSize: 104, color, textAlign: 'center', lineHeight: 1.05, padding: '0 70px', letterSpacing: 2,
        WebkitTextStroke: '3px #000', textShadow: '0 6px 20px rgba(0,0,0,0.9)'}}>{chunks[k]}</div>
    </AbsoluteFill>
  );
};

export const PettyEp: React.FC<Props> = ({tl, dir, audio, captions}) => {
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#05070d'}}>
      {tl.shots.map((s, i) => {
        const from = Math.round(s.t * fps); const xf = i === 0 ? 0 : Math.round(XF * fps);
        const len = Math.round(s.d * fps) + xf + Math.round(XF * fps);
        return (
          <Sequence key={s.id} from={from - xf} durationInFrames={len}>
            <Fade xf={xf}>
              {s.img && <ImgShot src={staticFile(`${dir}/img/${s.img}.jpg`)} move={s.move} dur={s.d + XF} vertical={tl.vertical} focus={s.focus} />}
              {s.host && <HostShot mode={s.host} mano={tl.mano} from={from - xf} vertical={tl.vertical} dur={s.d} photo={lastImg(tl.shots, i, dir)} />}
              {s.title && <TitleCard text={s.title} dir={dir} vertical={tl.vertical} />}
              {s.card?.kind === 'file' && <FileCard c={s.card} vertical={tl.vertical} />}
              {s.card?.kind === 'quote' && s.card.text && <QuoteCard text={s.card.text} vertical={tl.vertical} />}
              {s.card?.kind === 'next' && s.card.text && <NextCard text={s.card.text} />}
              {s.stamp && (s.id === 'rule2' ? <Sequence from={xf + 3}><Stamp text={s.stamp} /></Sequence> : <StampStatic text={s.stamp} />)}
            </Fade>
          </Sequence>
        );
      })}
      {captions && <Captions lines={tl.lines} />}
      <Audio src={staticFile(audio)} />
    </AbsoluteFill>
  );
};

const lastImg = (shots: Shot[], i: number, dir: string) => {
  for (let k = i - 1; k >= 0; k--) if (shots[k].img) return staticFile(`${dir}/img/${shots[k].img}.jpg`);
  const nxt = shots.slice(i).find((x) => x.img); return nxt ? staticFile(`${dir}/img/${nxt.img}.jpg`) : undefined;
};

const StampStatic: React.FC<{text: string}> = ({text}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', transform: 'translate(330px, 60px)'}}>
    <div style={{transform: 'rotate(-12deg)', border: '14px solid #c0262d', color: '#c0262d', padding: '6px 46px', borderRadius: 18, fontFamily: BEBAS, fontSize: 230, letterSpacing: 14, background: 'rgba(255,240,228,0.82)', boxShadow: '0 12px 30px rgba(0,0,0,0.5)'}}>{text}</div>
  </AbsoluteFill>
);

const Fade: React.FC<{xf: number; children: React.ReactNode}> = ({xf, children}) => {
  const f = useCurrentFrame();
  const o = xf ? interpolate(f, [0, xf], [0, 1], {extrapolateRight: 'clamp'}) : 1;
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};
