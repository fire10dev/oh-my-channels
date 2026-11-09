import {loadFont as loadCinzel} from '@remotion/google-fonts/Cinzel';
import {loadFont as loadBVP} from '@remotion/google-fonts/BeVietnamPro';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {BRAND, DrumStar} from './Brand';
import cfg from './long.config.json';

const {fontFamily: cinzel} = loadCinzel('normal', {weights: ['700', '900'], subsets: ['latin']});
const {fontFamily: body} = loadBVP('normal', {weights: ['500', '600'], subsets: ['latin', 'vietnamese']});

// One narration line of a 16:9 long video (built by tools/md2long.py from the script md).
export type LongLine = {
  id: string;
  chapter: string; // "Cold open" · "1 · An invitation that was refused" · … · "Outro"
  text: string; // on-screen caption (real spelling)
  say: string; // TTS spelling
  key: string; // image key, or title / end / split / card
  img: string | null; // null = image not generated yet → placeholder
  fit: 'cover' | 'pillar' | 'card'; // pillar = 9:16 image on a blurred copy of itself
  tag: '' | 'R' | 'A' | 'D';
};
export type LongTimed = {id: string; file: string | null; seconds: number};
export type LongProps = {lines: LongLine[]; timeline: LongTimed[]; dir: string; title: string; subtitle: string; bgm?: string; bgmVolume?: number; captions?: boolean};

export const LONG_FPS = cfg.fps;
const X = cfg.xfade;
const numbered = (c: string) => /^\d+ · /.test(c);

type Slot = {kind: 'card'; from: number; frames: number; chapter: string} | {kind: 'line'; from: number; frames: number; i: number};

// Timeline: [chapter card 2.5 s] before each numbered chapter, then one slot per narration line (voice + pad).
export const longLayout = (lines: LongLine[], timeline: LongTimed[]) => {
  const slots: Slot[] = [];
  let at = 0;
  lines.forEach((l, i) => {
    if (numbered(l.chapter) && (i === 0 || lines[i - 1].chapter !== l.chapter)) {
      const frames = Math.round(cfg.card * cfg.fps);
      slots.push({kind: 'card', from: at, frames, chapter: l.chapter});
      at += frames;
    }
    const frames = Math.round((timeline[i].seconds + cfg.pad + (i === lines.length - 1 ? cfg.tail : 0)) * cfg.fps);
    slots.push({kind: 'line', from: at, frames, i});
    at += frames;
  });
  return {slots, total: at};
};
export const longFrames = (lines: LongLine[], timeline: LongTimed[]) => longLayout(lines, timeline).total;

// Visual segments: consecutive lines with the same image share one continuous Ken Burns move.
type Seg = {from: number; frames: number; line?: LongLine; chapter?: string; n: number};
const segments = (lines: LongLine[], slots: Slot[]): Seg[] => {
  const out: Seg[] = [];
  for (const s of slots) {
    const prev = out[out.length - 1];
    if (s.kind === 'card') out.push({from: s.from, frames: s.frames, chapter: s.chapter, n: out.length});
    else if (prev?.line && prev.line.key === lines[s.i].key && prev.from + prev.frames === s.from) prev.frames += s.frames;
    else out.push({from: s.from, frames: s.frames, line: lines[s.i], n: out.length});
  }
  return out;
};

const Placeholder: React.FC<{label: string}> = ({label}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #2a1c10, ${BRAND.lacquer} 70%)`, alignItems: 'center', justifyContent: 'center'}}>
    <div style={{opacity: 0.12}}><DrumStar size={760} /></div>
    <div style={{position: 'absolute', fontFamily: body, fontSize: 34, color: BRAND.gold, opacity: 0.7}}>[image {label}]</div>
  </AbsoluteFill>
);

// Slow Ken Burns; direction rotates per segment so cuts don't feel identical.
const Picture: React.FC<{line: LongLine; frames: number; n: number}> = ({line, frames, n}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, frames + X], [0, 1], {extrapolateRight: 'clamp'});
  const move = [
    {s: [1.04, 1.12], x: [0, 0]},
    {s: [1.12, 1.04], x: [0, 0]},
    {s: [1.1, 1.1], x: [40, -40]},
    {s: [1.1, 1.1], x: [-40, 40]},
  ][n % 4];
  const scale = move.s[0] + (move.s[1] - move.s[0]) * p;
  const x = move.x[0] + (move.x[1] - move.x[0]) * p;
  if (!line.img) return <Placeholder label={line.key} />;
  const src = staticFile(line.img);
  if (line.fit === 'pillar')
    return (
      <AbsoluteFill style={{background: BRAND.lacquer}}>
        <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(40px) brightness(0.45)', transform: 'scale(1.2)'}} />
        <AbsoluteFill style={{flexDirection: 'row', justifyContent: 'center'}}>
          <Img src={src} style={{height: '100%', width: 'auto', objectFit: 'contain', transform: `scale(${1 + (scale - 1) / 2})`}} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  return <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `translateX(${x}px) scale(${scale})`}} />;
};

const Lacquer: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #24180d, ${BRAND.lacquer} 72%)`, alignItems: 'center', justifyContent: 'center'}}>
    <div style={{position: 'absolute', opacity: 0.08}}><DrumStar size={900} /></div>
    {children}
  </AbsoluteFill>
);

const Rule = () => <div style={{width: 220, height: 2, background: BRAND.gold, opacity: 0.7, margin: '26px 0'}} />;

const ChapterCard: React.FC<{chapter: string; frames: number}> = ({chapter, frames}) => {
  const f = useCurrentFrame();
  const [num, name] = chapter.split(' · ');
  const o = interpolate(f, [0, 12, frames - 6, frames + X], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <Lacquer>
      <div style={{opacity: o, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{fontFamily: cinzel, fontWeight: 700, fontSize: 40, letterSpacing: 10, color: BRAND.gold}}>CHAPTER {num}</div>
        <Rule />
        <div style={{fontFamily: cinzel, fontWeight: 900, fontSize: 92, color: BRAND.goldLight, maxWidth: 1500, lineHeight: 1.1}}>{name}</div>
      </div>
    </Lacquer>
  );
};

const SpecialCard: React.FC<{line: LongLine; title: string; subtitle: string}> = ({line, title, subtitle}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 15], [0, 1], {extrapolateRight: 'clamp'});
  const big = {fontFamily: cinzel, fontWeight: 900, color: BRAND.goldLight, textAlign: 'center' as const, lineHeight: 1.1};
  const small = {fontFamily: cinzel, fontWeight: 700, color: BRAND.gold, letterSpacing: 8, fontSize: 40};
  if (line.key === 'split')
    return (
      <AbsoluteFill style={{flexDirection: 'row', opacity: o}}>
        {[['YUAN RECORDS', 'a stubborn vassal'], ['VIETNAMESE HISTORIES', 'resistance and victory']].map(([h, s], k) => (
          <AbsoluteFill key={h} style={{position: 'relative', flex: 1, background: k ? '#1a110a' : BRAND.lacquer, alignItems: 'center', justifyContent: 'center', borderRight: k ? 'none' : `2px solid ${BRAND.gold}55`}}>
            <div style={small}>{h}</div>
            <Rule />
            <div style={{...big, fontSize: 64}}>{s}</div>
          </AbsoluteFill>
        ))}
      </AbsoluteFill>
    );
  return (
    <Lacquer>
      <div style={{opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        {line.key === 'end' ? (
          <>
            <div style={{...big, fontSize: 110}}>RICE &amp; EMPIRES</div>
            <Rule />
            <div style={{...small, letterSpacing: 4, fontSize: 36}}>Sources and corrections: see the description</div>
          </>
        ) : line.key === 'title' ? (
          <>
            <div style={{...big, fontSize: 120}}>{title}</div>
            <Rule />
            <div style={{fontFamily: body, fontWeight: 600, fontSize: 40, letterSpacing: 6, color: BRAND.gold}}>{subtitle.toUpperCase()}</div>
          </>
        ) : (
          <Placeholder label={line.key} />
        )}
      </div>
    </Lacquer>
  );
};

// Image labels so viewers never mistake a painting for evidence (review r1 §5C).
const TAG: Record<string, string> = {R: 'Artistic reconstruction', A: 'Illustration based on the excavated site', D: 'Diagram, not to scale'};

const Visual: React.FC<{seg: Seg; first: boolean; title: string; subtitle: string}> = ({seg, first, title, subtitle}) => {
  const f = useCurrentFrame();
  const opacity = first ? 1 : interpolate(f, [0, X], [0, 1], {extrapolateRight: 'clamp'});
  const l = seg.line;
  return (
    <AbsoluteFill style={{opacity, background: BRAND.lacquer}}>
      {seg.chapter ? (
        <ChapterCard chapter={seg.chapter} frames={seg.frames} />
      ) : l && l.fit === 'card' ? (
        <SpecialCard line={l} title={title} subtitle={subtitle} />
      ) : l ? (
        <>
          <Picture line={l} frames={seg.frames} n={seg.n} />
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.55) 100%)'}} />
          {l.tag && (
            <div style={{position: 'absolute', top: 34, right: 44, fontFamily: body, fontWeight: 500, fontSize: 24, color: 'rgba(255,255,255,0.8)', letterSpacing: 1}}>
              {TAG[l.tag]}
            </div>
          )}
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// Captions: ≤ 12-word chunks at punctuation, timed by character share of the line.
const chunks = (text: string): string[] => {
  const out: string[] = [];
  for (const part of text.split(/(?<=[.?!;:,])\s+/)) {
    const w = part.split(/\s+/).filter(Boolean);
    const n = Math.ceil(w.length / 12);
    const size = Math.ceil(w.length / n);
    for (let i = 0; i < w.length; i += size) out.push(w.slice(i, i + size).join(' '));
  }
  // merge very short fragments into the previous chunk
  return out.reduce<string[]>((a, c) => (a.length && c.split(' ').length < 4 && (a[a.length - 1] + ' ' + c).split(' ').length <= 14 ? [...a.slice(0, -1), a[a.length - 1] + ' ' + c] : [...a, c]), []);
};

const Caption: React.FC<{text: string; frames: number}> = ({text, frames}) => {
  const f = useCurrentFrame();
  const parts = chunks(text);
  const total = parts.reduce((t, c) => t + c.length + 4, 0);
  const speak = Math.max(1, frames - Math.round(cfg.pad * cfg.fps));
  let acc = 0;
  let cur = parts.length - 1;
  for (let i = 0; i < parts.length; i++) {
    acc += parts[i].length + 4;
    if (f < (acc / total) * speak) { cur = i; break; }
  }
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 70}}>
      <div style={{fontFamily: body, fontWeight: 600, fontSize: 44, lineHeight: 1.3, color: 'white', textAlign: 'center', maxWidth: 1500, padding: '10px 26px', borderRadius: 10, background: 'rgba(10,6,2,0.55)'}}>
        {parts[cur]}
      </div>
    </AbsoluteFill>
  );
};

const ChapterLabel: React.FC<{chapter: string}> = ({chapter}) => (
  <div style={{position: 'absolute', top: 30, left: 44, fontFamily: cinzel, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: BRAND.goldLight, opacity: 0.85, textShadow: '0 2px 8px rgba(0,0,0,0.7)'}}>
    {chapter.toUpperCase()}
  </div>
);

export const LongVideo: React.FC<LongProps> = ({lines, timeline, dir, title, subtitle, bgm, bgmVolume = 0.08, captions = true}) => {
  const {slots} = longLayout(lines, timeline);
  const segs = segments(lines, slots);
  return (
    <AbsoluteFill style={{background: BRAND.lacquer}}>
      {segs.map((s, k) => {
        const start = k === 0 ? 0 : s.from - X;
        return (
          <Sequence key={`v${k}`} from={start} durationInFrames={s.frames + (k === 0 ? 0 : X)} layout="none">
            <Visual seg={s} first={k === 0} title={title} subtitle={subtitle} />
          </Sequence>
        );
      })}
      {slots.map((s) =>
        s.kind === 'card' ? (
          <Sequence key={`c${s.from}`} from={s.from} durationInFrames={s.frames}>
            <Audio src={staticFile('sfx/swoosh-quick.mp3')} volume={0.18} />
          </Sequence>
        ) : (
          <Sequence key={lines[s.i].id} from={s.from} durationInFrames={s.frames}>
            {lines[s.i].fit !== 'card' && numbered(lines[s.i].chapter) && <ChapterLabel chapter={lines[s.i].chapter} />}
            {captions && <Caption text={lines[s.i].text} frames={s.frames} />}
            {timeline[s.i].file && <Audio src={staticFile(`${dir}/${timeline[s.i].file}`)} />}
          </Sequence>
        ),
      )}
      {bgm && <Audio src={staticFile(bgm)} volume={bgmVolume} loop />}
    </AbsoluteFill>
  );
};
