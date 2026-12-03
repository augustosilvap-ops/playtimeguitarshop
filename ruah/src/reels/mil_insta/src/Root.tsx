import React from 'react';
import { Composition } from 'remotion';
import { MilInsta, DUR } from './MilInsta';

export const Root: React.FC = () => (
  <Composition id="MilInsta" component={MilInsta} durationInFrames={DUR} fps={30} width={1080} height={1920}
    defaultProps={{ bgm: true }} />
);
