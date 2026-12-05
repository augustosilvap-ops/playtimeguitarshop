import React from 'react';
import { Composition } from 'remotion';
import { Reel, FPS, TOTAL } from './Reel';
export const Root: React.FC = () => (
  <Composition id="Reel" component={Reel} durationInFrames={Math.round(TOTAL * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ bgm: true }} />
);
