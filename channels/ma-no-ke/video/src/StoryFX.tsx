// StoryFX = Story + hiệu ứng (chỉ P01V4-LONG): máy quay cầm tay (noise), nghiêng 2.5D, crossfade giữa shot,
// hạt bụi bay, grain, vignette, đèn chập chờn cảnh tối. Story.tsx dùng chung giữ nguyên.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import {loadFont} from '@remotion/google-fonts/BeVietnamPro';
import {noise2D} from '@remotion/noise';

const {fontFamily} = loadFont('normal', {weights: ['800'], subsets: ['vietnamese', 'latin']});
const FPS = 30;
const XF = 9; // frame crossfade
const f = (s: number) => Math.round(s * FPS);

type Crop = [number, number, number];
type Shot = {img: string; sw: number; sh: number; t0: number; t1: number; a: Crop; b: Crop; shake?: number; flash?: number; blur?: number; dark?: number};
type Cut = {img: string; size: number; t0: number; t1: number; from: Crop; to: Crop; bob: boolean; wob?: number}; // wob: biên độ lắc nhẹ (px) cho nhân vật đứng; không có = hành vi cũ
type Pop = {t0: number; t1: number; text: string; color: string};
type Sfx = {t: number; src: string; vol: number; dur?: number};
type Sub = {t: number; dur: number; text: string};
type Com = {t: number; u: string; c: string; end: number};
type Timeline = {
  w: number; h: number; duration: number; shots: Shot[]; cuts: Cut[]; pops: Pop[]; sfx: Sfx[]; subs: Sub[]; comments: Com[];
  voice: {t: number; src: string}[]; mutes: [number, number][]; live: [number, number][]; music: {src: string; len: number; vol: number};
};

const PAR = 16; // biên độ displacement (px màn hình), ± theo shot
// Ảnh + parallax: <Img> ẩn để Remotion chờ tải (delayRender), SVG vẽ ảnh qua bộ lọc dịch theo depth
const DepthImg: React.FC<{s: Shot; k: number; x: number; y: number; amp: number; fr: number; depth: string; par: number; id: string; blur?: string}> = ({s, k, x, y, amp, fr, depth, par, id, blur}) => {
  const W2 = s.sw * k, H2 = s.sh * k;
  return <>
    <Img src={staticFile(depth)} style={{position: 'absolute', width: 1, height: 1, opacity: 0}} />
    <Img src={staticFile(s.img)} style={{position: 'absolute', width: 1, height: 1, opacity: 0}} />
    <svg width={W2} height={H2} style={{position: 'absolute', left: -x * k + amp * Math.sin(fr * 2.7), top: -y * k + amp * Math.cos(fr * 3.3), filter: blur}}>
      <defs><filter id={id} x="0" y="0" width={W2} height={H2} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feImage href={staticFile(depth)} x="0" y="0" width={W2} height={H2} preserveAspectRatio="none" result="dm" />
        <feDisplacementMap in="SourceGraphic" in2="dm" scale={par} xChannelSelector="R" yChannelSelector="G" />
      </filter></defs>
      <image href={staticFile(s.img)} x="0" y="0" width={W2} height={H2} preserveAspectRatio="none" filter={`url(#${id})`} />
    </svg>
  </>;
};

type Tr = 'whip' | 'fade' | 'none';
const ShotView: React.FC<{s: Shot; W: number; H: number; k: number; tr: Tr}> = ({s, W, H, k: seed, tr}) => {
  const fr = useCurrentFrame();
  const p = interpolate(fr, [0, f(s.t1 - s.t0)], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const cx = s.a[0] + (s.b[0] - s.a[0]) * p, cy = s.a[1] + (s.b[1] - s.a[1]) * p;
  let w = s.a[2] + (s.b[2] - s.a[2]) * p;
  w = Math.min(w, s.sw, (s.sh * W) / H);
  const h = (w * H) / W, k = W / w;
  const x = Math.min(Math.max(cx - w / 2, 0), s.sw - w), y = Math.min(Math.max(cy - h / 2, 0), s.sh - h);
  const amp = s.shake ? s.shake * 1.6 * Math.max(0, 1 - fr / 14) : 0;
  const flash = s.flash ? interpolate(fr, [0, 6], [0.85, 0], {extrapolateRight: 'clamp'}) : 0;
  const t = fr / FPS;
  // máy quay 3D: quỹ đạo nghiêng rõ (±5°) + rung tay noise
  const dir = seed % 2 ? 1 : -1;
  const ry = 0;
  const rx = 0;
  const hx = noise2D('x' + seed, t * 0.15, 0) * 3, hy = noise2D('y' + seed, t * 0.15, 0) * 2, rot = 0; // v4.4: bỏ nghiêng/lắc (user: nhức mắt)
  const night = (s.dark || 0) >= 0.15 || (s.blur || 0) > 0;
  const dip = 1; // đèn chập: thỉnh thoảng sụt sáng
  const flick = night ? (1 + noise2D('f' + seed, t * 0.8, 0) * 0.03) * dip : 1;
  // chuyển cảnh: whip-pan có motion blur, hoặc hoà
  const dx = tr === 'whip' ? interpolate(fr, [0, XF], [dir * W * 0.55, 0], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}) : 0;
  const mb = tr === 'whip' ? interpolate(fr, [0, XF], [28, 0], {extrapolateRight: 'clamp'}) : 0;
  const op = tr === 'fade' ? interpolate(fr, [0, XF], [0, 1], {extrapolateRight: 'clamp'}) : tr === 'whip' ? interpolate(fr, [0, 4], [0.3, 1], {extrapolateRight: 'clamp'}) : 1;
  // glitch RGB ở shot giật (shake): bùng 10 frame đầu + chớp ngẫu nhiên
  const gl = s.shake ? Math.max(Math.max(0, 1 - fr / 10), 0) * 10 : 0;
  const img = (extra: React.CSSProperties) => <Img src={staticFile(s.img)} style={{position: 'absolute', width: s.sw * k, height: s.sh * k,
    left: -x * k + amp * Math.sin(fr * 2.7), top: -y * k + amp * Math.cos(fr * 3.3), ...extra}} />;
  // parallax thật: depth map (Depth Anything V2 Small) → SVG feDisplacementMap; gần (trắng) trượt ngược xa theo thời gian
  const depth = 'p01v4/depth/' + s.img.replace(/\//g, '__');
  const par = s.blur ? 0 : dir * interpolate(p, [0, 1], [-PAR, PAR]);
  const blur = [s.blur ? `blur(${s.blur}px)` : '', mb ? `blur(${mb}px)` : ''].join(' ').trim() || undefined;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#0b0f1e', opacity: op, perspective: 1400, transform: `translateX(${dx}px)`}}>
      <AbsoluteFill style={{transform: `scale(1.05) rotateX(${rx}deg) rotateY(${ry}deg) rotate(${rot}deg) translate(${hx}px, ${hy}px)`, filter: `brightness(${flick})`}}>
        {!s.blur ? <DepthImg s={s} k={k} x={x} y={y} amp={amp} fr={fr} depth={depth} par={par} id={'d' + seed} blur={blur} /> : img({filter: blur})}
        {gl > 0.5 ? <>
          {img({filter: 'sepia(1) saturate(10) hue-rotate(-50deg)', mixBlendMode: 'screen', opacity: 0.45, transform: `translateX(${gl}px)`})}
          {img({filter: 'sepia(1) saturate(10) hue-rotate(150deg)', mixBlendMode: 'screen', opacity: 0.45, transform: `translateX(${-gl}px)`})}
        </> : null}
      </AbsoluteFill>
      {night ? <Fog seed={seed} W={W} H={H} /> : <Leak seed={seed} W={W} H={H} />}
      {s.dark ? <AbsoluteFill style={{background: `rgba(5,8,20,${s.dark})`}} /> : null}
      {flash ? <AbsoluteFill style={{background: `rgba(255,255,255,${flash})`}} /> : null}
    </AbsoluteFill>
  );
};

// sương đêm trôi (2 lớp, ngược chiều)
const Fog: React.FC<{seed: number; W: number; H: number}> = ({seed, W, H}) => {
  const t = useCurrentFrame() / FPS;
  const L = (k: number, sp: number, y: number, o: number) => <div style={{position: 'absolute', left: -W * 0.5 + noise2D('fg' + seed + k, t * sp / 400, 0) * W * 0.15, top: H * y, width: W * 2, height: H * 0.7,
    background: 'radial-gradient(ellipse at 30% 50%, rgba(190,205,255,.55), rgba(190,205,255,0) 60%), radial-gradient(ellipse at 75% 40%, rgba(170,190,240,.45), rgba(170,190,240,0) 55%)',
    filter: 'blur(40px)', opacity: o}} />;
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>{L(1, 40, 0.55, 0.12)}{L(-1, 25, 0.35, 0.07)}</AbsoluteFill>;
};

// light leak ấm quét ngang cảnh sáng
const Leak: React.FC<{seed: number; W: number; H: number}> = ({seed, W, H}) => {
  const fr = useCurrentFrame(), t = fr / FPS;
  const x = ((noise2D('lk' + seed, t * 0.15, 0) + 1) / 2) * W, o = 0.08 + 0.04 * noise2D('lo' + seed, t * 0.2, 0);
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: o,
    background: `radial-gradient(circle at ${x}px ${H * 0.15}px, rgba(255,170,90,.9), rgba(255,90,60,.35) 25%, rgba(0,0,0,0) 55%)`}} />;
};

const Dust: React.FC<{W: number; H: number}> = ({W, H}) => {
  const fr = useCurrentFrame(), t = fr / FPS;
  return <AbsoluteFill style={{pointerEvents: 'none'}}>{Array.from({length: 16}, (_, i) => {
    const x = ((noise2D('dx' + i, t * 0.04, 0) + 1) / 2) * W, y = ((noise2D('dy' + i, t * 0.03, 0) + 1) / 2) * H;
    const r = 3 + (i % 5) * 2, o = 0.15 + 0.2 * ((noise2D('do' + i, t * 0.2, 0) + 1) / 2);
    return <div key={i} style={{position: 'absolute', left: x, top: y, width: r, height: r, borderRadius: r, background: '#ffe9c4', opacity: o, filter: `blur(${1 + (i % 3)}px)`, boxShadow: '0 0 12px rgba(255,220,160,.8)'}} />;
  })}</AbsoluteFill>;
};

const Grain: React.FC = () => {
  const fr = useCurrentFrame();
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.1}}>
    <svg width="100%" height="100%"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(fr / 3) % 50} /></filter><rect width="100%" height="100%" filter="url(#g)" /></svg>
  </AbsoluteFill>;
};

const CutView: React.FC<{c: Cut}> = ({c}) => {
  const fr = useCurrentFrame();
  const p = c.bob ? spring({frame: fr, fps: FPS, config: {damping: 11, stiffness: 90}})
    : interpolate(fr, [0, f(c.t1 - c.t0)], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const x = c.from[0] + (c.to[0] - c.from[0]) * p, y = c.from[1] + (c.to[1] - c.from[1]) * p;
  const bob = c.wob !== undefined ? Math.sin(fr / 9) * c.wob : c.bob ? Math.sin(fr / 9) * 8 : Math.sin(fr / 3) * 12;
  const nx = noise2D('cx' + c.img, fr / 40, 0) * 10;
  return <Img src={staticFile(c.img)} style={{position: 'absolute', left: x + nx, top: y + bob, width: c.size * c.from[2], filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.55))'}} />;
};

const stroke = (px: number) => ({WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as const});

const PopView: React.FC<{p: Pop; W: number; size: number; top: number}> = ({p, W, size, top}) => {
  const fr = useCurrentFrame();
  const sc = spring({frame: fr, fps: FPS, config: {damping: 9, stiffness: 160}});
  return (
    <div style={{position: 'absolute', top, width: W, padding: '0 80px', boxSizing: 'border-box', textAlign: 'center', fontFamily, fontWeight: 800, fontSize: size,
      color: p.color, transform: `scale(${sc}) rotate(${(1 - sc) * -5}deg)`, lineHeight: 1.08, ...stroke(12)}}>{p.text}</div>
  );
};

const Comment: React.FC<{c: Com; idx: number; top: number}> = ({c, idx, top}) => {
  const fr = useCurrentFrame();
  const a = interpolate(fr, [0, 5], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', right: 60, top: top + idx * 120, width: 620, opacity: a, transform: `translateX(${(1 - a) * 60}px)`,
      background: 'rgba(10,10,20,.75)', borderRadius: 24, padding: '12px 24px', fontFamily}}>
      <div style={{color: '#9fd3ff', fontSize: 24, fontWeight: 800}}>{c.u}</div>
      <div style={{color: '#fff', fontSize: 38, fontWeight: 800}}>{c.c}</div>
    </div>
  );
};

const Live: React.FC<{top: number}> = ({top}) => {
  const fr = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top, left: 50, display: 'flex', alignItems: 'center', gap: 12, background: '#e5252a', borderRadius: 12, padding: '6px 18px', fontFamily, fontWeight: 800, fontSize: 32, color: '#fff'}}>
      <div style={{width: 16, height: 16, borderRadius: 8, background: '#fff', opacity: Math.floor(fr / 15) % 2 ? 0.35 : 1}} />LIVE
    </div>
  );
};

const chunks = (s: Sub) => {
  const parts = s.text.split(/(?<=[.,!?:])\s+/).filter(Boolean);
  const tot = parts.reduce((a, x) => a + x.length, 0);
  let acc = 0;
  return parts.map((x) => {const a = s.t + (acc / tot) * s.dur; acc += x.length; return {x, t0: a, t1: s.t + (acc / tot) * s.dur};});
};
const SubView: React.FC<{x: string; W: number; top: number; size: number}> = ({x, W, top, size}) => {
  const fr = useCurrentFrame();
  const sc = interpolate(fr, [0, 4], [0.92, 1], {extrapolateRight: 'clamp'});
  return <div style={{position: 'absolute', top, width: W, padding: '0 120px', boxSizing: 'border-box', textAlign: 'center', fontFamily, fontWeight: 800,
    fontSize: size, lineHeight: 1.18, color: '#fff', transform: `scale(${sc})`, ...stroke(10)}}>{x}</div>;
};

export const StoryFX: React.FC<{tl: Timeline}> = ({tl}) => {
  const {w: W, h: H} = tl;
  const wide = W > H;
  const musicVol = (t: number) => {
    for (const [a, b] of tl.mutes) if (t > a && t < b) return interpolate(Math.min(t - a, b - t), [0, 0.4], [0, tl.music.vol * 0.15], {extrapolateRight: 'clamp'});
    if (t > tl.duration - 1.5) return interpolate(t, [tl.duration - 1.5, tl.duration], [tl.music.vol, 0], {extrapolateRight: 'clamp'});
    return tl.music.vol;
  };
  const loops = Math.ceil(tl.duration / tl.music.len);
  return (
    <AbsoluteFill style={{background: '#0b0f1e'}}>
      {tl.shots.map((s, k) => {
        const prev = tl.shots[k - 1];
        const tr: Tr = k === 0 || s.flash || s.shake ? 'none' : 'fade';
        return <Sequence key={'s' + k} from={f(s.t0)} durationInFrames={Math.max(1, f(s.t1) - f(s.t0)) + XF}><ShotView s={s} W={W} H={H} k={k} tr={tr} /></Sequence>;
      })}
      {tl.cuts.map((c, k) => <Sequence key={'c' + k} from={f(c.t0)} durationInFrames={Math.max(1, f(c.t1) - f(c.t0))}><CutView c={c} /></Sequence>)}
      <Dust W={W} H={H} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.7) 100%)'}} />
      <Grain />
      {tl.live.map(([a, b], k) => <Sequence key={'l' + k} from={f(a)} durationInFrames={Math.max(1, f(b) - f(a))}><Live top={wide ? 40 : 200} /></Sequence>)}
      {tl.comments.map((c, k) => {
        const idx = tl.comments.filter((o, j) => j < k && o.end === c.end).length;
        return <Sequence key={'m' + k} from={f(c.t)} durationInFrames={Math.max(1, f(c.end) - f(c.t))}><Comment c={c} idx={idx} top={wide ? 220 : 1000} /></Sequence>;
      })}
      {tl.pops.map((p, k) => <Sequence key={'p' + k} from={f(p.t0)} durationInFrames={Math.max(1, f(p.t1) - f(p.t0))}><PopView p={p} W={W} size={wide ? 84 : 68} top={wide ? 70 : 300} /></Sequence>)}
      {tl.subs.flatMap((s, k) => chunks(s).map((c, j) => (
        <Sequence key={`u${k}-${j}`} from={f(c.t0)} durationInFrames={Math.max(1, f(c.t1) - f(c.t0))}>
          <SubView x={c.x} W={W} top={wide ? H - 210 : 1430} size={wide ? 56 : 66} />
        </Sequence>
      )))}
      {tl.voice.map((v, k) => <Sequence key={'v' + k} from={f(v.t)}><Audio src={staticFile(v.src)} /></Sequence>)}
      {tl.sfx.map((s, k) => <Sequence key={'x' + k} from={f(s.t)} durationInFrames={s.dur ? f(s.dur) : undefined}><Audio src={staticFile(s.src)} volume={s.vol} /></Sequence>)}
      {Array.from({length: loops}, (_, k) => (
        <Sequence key={'mu' + k} from={f(k * tl.music.len)} durationInFrames={f(tl.music.len)}>
          <Audio src={staticFile(tl.music.src)} volume={(fr) => musicVol(k * tl.music.len + fr / FPS)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
