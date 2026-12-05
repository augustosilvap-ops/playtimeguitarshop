import React from 'react';
import { Composition } from 'remotion';
import { Brothers, BS_FPS, BS_TOTAL } from './Brothers';
import { Ruah, RU_FPS, RU_TOTAL } from './Ruah';
export const Root: React.FC = () => (
  <>
    <Composition id="Brothers" component={Brothers} durationInFrames={BS_TOTAL * BS_FPS} fps={BS_FPS} width={1920} height={1080} />
    <Composition id="Ruah" component={Ruah} durationInFrames={RU_TOTAL * RU_FPS} fps={RU_FPS} width={1920} height={1080} />
  </>
);
