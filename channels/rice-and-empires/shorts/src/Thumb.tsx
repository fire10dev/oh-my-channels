import {loadFont as loadCinzel} from '@remotion/google-fonts/Cinzel';
import {loadFont as loadBVP} from '@remotion/google-fonts/BeVietnamPro';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND} from './Brand';

const {fontFamily: cinzel} = loadCinzel('normal', {weights: ['900'], subsets: ['latin']});
const {fontFamily: body} = loadBVP('normal', {weights: ['800'], subsets: ['latin', 'vietnamese']});

// YouTube thumbnail 1280×720: one image, ≤ 3 words of big text, small tag line. Readable at 160 px wide.
export type ThumbProps = {img: string; title: string; tag: string; focusX?: number};

export const Thumb: React.FC<ThumbProps> = ({img, title, tag, focusX = 50}) => (
  <AbsoluteFill style={{background: BRAND.lacquer}}>
    <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${focusX}% 50%`, transform: 'scale(1.08)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(10,6,2,0.92) 0%, rgba(10,6,2,0.75) 38%, rgba(10,6,2,0) 68%)'}} />
    <AbsoluteFill style={{padding: '0 0 0 64px', justifyContent: 'center'}}>
      <div style={{fontFamily: body, fontWeight: 800, fontSize: 44, letterSpacing: 4, color: BRAND.vermilion, background: BRAND.goldLight, alignSelf: 'flex-start', padding: '4px 18px', borderRadius: 6}}>
        {tag}
      </div>
      <div style={{fontFamily: cinzel, fontWeight: 900, fontSize: 132, lineHeight: 0.98, color: BRAND.goldLight, marginTop: 18, maxWidth: 640, textShadow: '0 6px 24px rgba(0,0,0,0.9)'}}>
        {title}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
