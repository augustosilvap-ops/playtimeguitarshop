import React from 'react';
import { Composition } from 'remotion';
import { Brothers, BS_FPS, BS_TOTAL } from './Brothers';
import { Ruah, RU_FPS, RU_TOTAL } from './Ruah';
import { Brothers2, B2_FPS, B2_TOTAL } from './Brothers2';
import { Sites, ST_FPS, ST_TOTAL } from './Sites';
export const Root: React.FC = () => (
  <>
    <Composition id="Brothers" component={Brothers} durationInFrames={BS_TOTAL * BS_FPS} fps={BS_FPS} width={1920} height={1080} />
    <Composition id="Ruah" component={Ruah} durationInFrames={RU_TOTAL * RU_FPS} fps={RU_FPS} width={1920} height={1080} />
    <Composition id="Brothers2" component={Brothers2} durationInFrames={B2_TOTAL * B2_FPS} fps={B2_FPS} width={1920} height={1080} />
    <Composition id="Sites" component={Sites} durationInFrames={ST_TOTAL * ST_FPS} fps={ST_FPS} width={1920} height={1080} />
  </>
);
