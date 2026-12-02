import React from 'react';
import {Composition} from 'remotion';
import {LongVideo, FPS, LongData} from './LongVideo';
import l001 from './l001.json';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="L001"
      component={LongVideo}
      durationInFrames={Math.ceil((l001 as LongData).total * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{data: l001 as LongData}}
    />
    <Composition
      id="L001-Prologue"
      component={LongVideo}
      durationInFrames={Math.ceil((l001 as LongData).chapters[1].start * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{data: l001 as LongData}}
    />
  </>
);
