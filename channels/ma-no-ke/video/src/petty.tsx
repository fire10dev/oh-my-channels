// Remotion root for The Petty Ghost (channels/the-petty-ghost). Timelines come from tools/pg.py (copied into public/pg/<ep>/<part>.json).
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {PettyEp, TL} from './petty/PettyEp';
import {PettyThumb} from './petty/PettyThumb';
import e01long from '../public/pg/ep01-brownie/long.json';
import e01sh1 from '../public/pg/ep01-brownie/sh1.json';
import e01sh2 from '../public/pg/ep01-brownie/sh2.json';
import e01sh3 from '../public/pg/ep01-brownie/sh3.json';

const EPS: {id: string; dir: string; part: string; tl: TL}[] = [
  {id: 'PG-E01-LONG', dir: 'pg/ep01-brownie', part: 'long', tl: e01long as unknown as TL},
  {id: 'PG-E01-SH1', dir: 'pg/ep01-brownie', part: 'sh1', tl: e01sh1 as unknown as TL},
  {id: 'PG-E01-SH2', dir: 'pg/ep01-brownie', part: 'sh2', tl: e01sh2 as unknown as TL},
  {id: 'PG-E01-SH3', dir: 'pg/ep01-brownie', part: 'sh3', tl: e01sh3 as unknown as TL},
];

const Root: React.FC = () => (
  <>
    {EPS.map((e) => (
      <Composition key={e.id} id={e.id} component={PettyEp} fps={e.tl.fps} durationInFrames={Math.round(e.tl.duration * e.tl.fps)}
        width={e.tl.vertical ? 1080 : 1920} height={e.tl.vertical ? 1920 : 1080}
        defaultProps={{tl: e.tl, dir: e.dir, audio: `${e.dir}/${e.part}.wav`, captions: e.tl.vertical}} />
    ))}
    <Composition id="PG-THUMB" component={PettyThumb} fps={30} durationInFrames={1} width={1280} height={720}
      defaultProps={{img: 'pg/ep01-brownie/img/K16.jpg', line1: 'HE LEFT.', mano: true}} />
  </>
);
registerRoot(Root);
