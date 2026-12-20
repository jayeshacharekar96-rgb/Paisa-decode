import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface SbScene {
  id: string;
  durationInFrames: number;
  imagePath: string;
  audioPath: string;
  sfxPath: string;
  badgeText: string;
  accentColor: string;
  effect: 'zoomIn' | 'shake' | 'panRight' | 'popZoom' | 'zoomOut';
}

export const STARBUCKS_FPS = 30;
export const STARBUCKS_SCENES: SbScene[] = [
  {
    id: 's1',
    durationInFrames: 330,
    imagePath: 'images/starbucks/s1.jpg',
    audioPath: 'audio/starbucks/s1.mp3',
    sfxPath: 'audio/sfx/whoosh.wav',
    badgeText: 'SECRET BANK?',
    accentColor: '#10b981',
    effect: 'zoomIn',
  },
  {
    id: 's2',
    durationInFrames: 390,
    imagePath: 'images/starbucks/s2.jpg',
    audioPath: 'audio/starbucks/s2.mp3',
    sfxPath: 'audio/sfx/pop.wav',
    badgeText: '0% INTEREST LOAN',
    accentColor: '#f59e0b',
    effect: 'panRight',
  },
  {
    id: 's3',
    durationInFrames: 390,
    imagePath: 'images/starbucks/s3.jpg',
    audioPath: 'audio/starbucks/s3.mp3',
    sfxPath: 'audio/sfx/chaching.wav',
    badgeText: '$2.5 BILLION CASH',
    accentColor: '#22c55e',
    effect: 'popZoom',
  },
  {
    id: 's4',
    durationInFrames: 390,
    imagePath: 'images/starbucks/s4.jpg',
    audioPath: 'audio/starbucks/s4.mp3',
    sfxPath: 'audio/sfx/chaching.wav',
    badgeText: '$200M FREE PROFIT',
    accentColor: '#eab308',
    effect: 'shake',
  },
  {
    id: 's5',
    durationInFrames: 300,
    imagePath: 'images/starbucks/s5.jpg',
    audioPath: 'audio/starbucks/s5.mp3',
    sfxPath: 'audio/sfx/whoosh.wav',
    badgeText: 'QUILL & CAPITAL',
    accentColor: '#38bdf8',
    effect: 'zoomOut',
  },
];

export const STARBUCKS_TOTAL_FRAMES = STARBUCKS_SCENES.reduce(
  (acc, s) => acc + s.durationInFrames,
  0
);

const SbSceneView: React.FC<{ scene: SbScene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  const opacity = interpolate(
    frame,
    [0, 8, scene.durationInFrames - 8, scene.durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  let scale = 1.04;
  let translateX = 0;
  let translateY = 0;

  if (scene.effect === 'zoomIn') {
    scale = interpolate(frame, [0, scene.durationInFrames], [1.0, 1.15], {
      extrapolateRight: 'clamp',
    });
  } else if (scene.effect === 'zoomOut') {
    scale = interpolate(frame, [0, scene.durationInFrames], [1.14, 1.0], {
      extrapolateRight: 'clamp',
    });
  } else if (scene.effect === 'panRight') {
    scale = 1.1;
    translateX = interpolate(frame, [0, scene.durationInFrames], [-25, 25], {
      extrapolateRight: 'clamp',
    });
  } else if (scene.effect === 'popZoom') {
    scale = interpolate(pop, [0, 1], [1.18, 1.05]);
  } else if (scene.effect === 'shake') {
    scale = 1.08;
    const shakeAmp = frame < 20 ? 10 : 2;
    translateX = Math.sin(frame * 1.3) * shakeAmp;
    translateY = Math.cos(frame * 1.7) * (shakeAmp * 0.6);
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#090d16', opacity }}>
      <Audio src={staticFile(scene.audioPath)} />
      <Audio src={staticFile(scene.sfxPath)} volume={0.45} />

      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Img
          src={staticFile(scene.imagePath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
          }}
        />
      </AbsoluteFill>

      {/* Clean Top-Left Punchy Badge (No Captions) */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 56,
          transform: `scale(${Math.max(0.7, pop)})`,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            backgroundColor: scene.accentColor,
            color: '#090d16',
            padding: '12px 26px',
            borderRadius: 12,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 1,
            boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
          }}
        >
          {scene.badgeText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const StarbucksBank: React.FC = () => {
  let start = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: '#090d16' }}>
      <Audio src={staticFile('audio/bgm.wav')} volume={0.14} loop />
      {STARBUCKS_SCENES.map((scene) => {
        const from = start;
        start += scene.durationInFrames;
        return (
          <Sequence
            key={scene.id}
            from={from}
            durationInFrames={scene.durationInFrames}
          >
            <SbSceneView scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
