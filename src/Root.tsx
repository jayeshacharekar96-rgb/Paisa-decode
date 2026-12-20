import React from 'react';
import { Composition } from 'remotion';
import { CoffeeStory } from './CoffeeStory';
import { FinanceExplainer } from './compositions/FinanceExplainer';
import { PaisaDecode3D } from './compositions/PaisaDecode3D';
import {
  StarbucksBank,
  STARBUCKS_FPS,
  STARBUCKS_TOTAL_FRAMES,
} from './compositions/StarbucksBank';
import {
  QuillShort,
  QUILL_SHORT_FPS,
  QUILL_SHORT_TOTAL_FRAMES,
} from './compositions/QuillShort';
import { FPS, TOTAL_DURATION_FRAMES } from './data/scenes';
import {
  PAISA_DECODE_FPS,
  PAISA_DECODE_TOTAL_FRAMES,
} from './data/paisaDecodeScript';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StarbucksBank"
        component={StarbucksBank}
        durationInFrames={STARBUCKS_TOTAL_FRAMES}
        fps={STARBUCKS_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="QuillShort"
        component={QuillShort}
        durationInFrames={QUILL_SHORT_TOTAL_FRAMES}
        fps={QUILL_SHORT_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="PaisaDecode3D"
        component={PaisaDecode3D}
        durationInFrames={PAISA_DECODE_TOTAL_FRAMES}
        fps={PAISA_DECODE_FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="FinanceExplainer"
        component={FinanceExplainer}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="CoffeeStory"
        component={CoffeeStory}
        durationInFrames={1500}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
