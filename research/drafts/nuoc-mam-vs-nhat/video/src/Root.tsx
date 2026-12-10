import React from 'react';
import {Composition} from 'remotion';
import {NuocMam} from './Video';
import spec from './video.json';

export const Root: React.FC = () => (
  <Composition id="NuocMam" component={NuocMam} durationInFrames={Math.ceil(spec.duration * spec.fps)} fps={spec.fps} width={1920} height={1080} />
);
