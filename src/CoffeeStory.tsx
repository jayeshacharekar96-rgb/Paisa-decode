import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { Scene1 } from './scenes/Scene1';
import { Scene2 } from './scenes/Scene2';
import { Scene3 } from './scenes/Scene3';
import { Scene4 } from './scenes/Scene4';
import { Scene5 } from './scenes/Scene5';
import { Scene6 } from './scenes/Scene6';
import { CaptionsOverlay } from './components/CaptionsOverlay';

const FPS = 30;

// Scene start/end timestamps in seconds (synced to voiceover.mp3)
export const SCENE_TIMINGS_SECONDS = {
  scene1: { start: 0, end: 3 },
  scene2: { start: 3, end: 12 },
  scene3: { start: 12, end: 22 },
  scene4: { start: 22, end: 34 },
  scene5: { start: 34, end: 45 },
  scene6: { start: 45, end: 50 },
} as const;

const toFrames = (start: number, end: number) => Math.round((end - start) * FPS);

const SCENE_DURATIONS = {
  scene1: toFrames(SCENE_TIMINGS_SECONDS.scene1.start, SCENE_TIMINGS_SECONDS.scene1.end),
  scene2: toFrames(SCENE_TIMINGS_SECONDS.scene2.start, SCENE_TIMINGS_SECONDS.scene2.end),
  scene3: toFrames(SCENE_TIMINGS_SECONDS.scene3.start, SCENE_TIMINGS_SECONDS.scene3.end),
  scene4: toFrames(SCENE_TIMINGS_SECONDS.scene4.start, SCENE_TIMINGS_SECONDS.scene4.end),
  scene5: toFrames(SCENE_TIMINGS_SECONDS.scene5.start, SCENE_TIMINGS_SECONDS.scene5.end),
  scene6: toFrames(SCENE_TIMINGS_SECONDS.scene6.start, SCENE_TIMINGS_SECONDS.scene6.end),
};

export interface CoffeeStoryProps {
  /** Set to false to preview without audio files */
  enableVoiceover?: boolean;
  enableMusic?: boolean;
}

export const CoffeeStory: React.FC<CoffeeStoryProps> = ({
  enableVoiceover = true,
  enableMusic = true,
}) => {
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #EBF8FF 0%, #FFF8EB 100%)',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {enableVoiceover && <Audio src={staticFile('voiceover.mp3')} />}
      {enableMusic && <Audio src={staticFile('music.mp3')} volume={0.1} loop />}
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene1}>
          <Scene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene2}>
          <Scene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene3}>
          <Scene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene4}>
          <Scene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene5}>
          <Scene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene6}>
          <Scene6 />
        </Series.Sequence>
      </Series>
      <CaptionsOverlay />
    </AbsoluteFill>
  );
};
