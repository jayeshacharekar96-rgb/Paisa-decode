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
import {
  PAISA_DECODE_SCENES,
  PaisaDecodeScene,
} from '../data/paisaDecodeScript';

const WordByWordCaption: React.FC<{
  text: string;
  accentColor: string;
  durationInFrames: number;
}> = ({ text, accentColor, durationInFrames }) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');
  const activeIndex = Math.floor(
    interpolate(frame, [10, durationInFrames - 20], [0, words.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <div
      style={{
        backgroundColor: 'rgba(9, 13, 22, 0.86)',
        border: `2px solid ${accentColor}55`,
        borderBottom: `5px solid ${accentColor}`,
        padding: '22px 40px',
        borderRadius: 18,
        maxWidth: 1280,
        boxShadow: '0 16px 40px rgba(0,0,0,0.75)',
        backdropFilter: 'blur(10px)',
        textAlign: 'center',
        lineHeight: 1.45,
      }}
    >
      {words.map((word, idx) => {
        const isCurrent = idx === activeIndex;
        const isSpoken = idx < activeIndex;
        return (
          <span
            key={idx}
            style={{
              display: 'inline-block',
              marginRight: 12,
              fontSize: 36,
              fontWeight: isCurrent ? 900 : 700,
              color: isCurrent
                ? accentColor
                : isSpoken
                  ? '#ffffff'
                  : '#94a3b8',
              transform: isCurrent ? 'scale(1.08)' : 'scale(1)',
              textShadow: isCurrent ? `0 0 18px ${accentColor}88` : 'none',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

const SceneView: React.FC<{ scene: PaisaDecodeScene; audioPath: string }> = ({
  scene,
  audioPath,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textEntrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const opacity = interpolate(
    frame,
    [0, 12, scene.durationInFrames - 12, scene.durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Smooth Ken Burns zoom & pan
  const imgScale = interpolate(frame, [0, scene.durationInFrames], [1.02, 1.14], {
    extrapolateRight: 'clamp',
  });
  const imgPanX = interpolate(frame, [0, scene.durationInFrames], [-12, 12], {
    extrapolateRight: 'clamp',
  });

  const slideY = interpolate(textEntrance, [0, 1], [28, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#090d16', opacity }}>
      <Audio src={staticFile(audioPath)} />
      {/* Full-bleed 3D Isometric AI Visual with Ken Burns motion */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Img
          src={staticFile(scene.imagePath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${imgScale}) translateX(${imgPanX}px)`,
          }}
        />
        {/* Cinematic dark vignette for text contrast */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(9,13,22,0.82) 0%, rgba(9,13,22,0.18) 45%, rgba(9,13,22,0.88) 100%)',
          }}
        />
      </AbsoluteFill>

      {/* Top-left Headline & Metric Card */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 72,
          right: 72,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          transform: `translateY(${slideY}px)`,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-block',
              padding: '6px 16px',
              borderRadius: 8,
              backgroundColor: `${scene.accentColor}28`,
              border: `1.5px solid ${scene.accentColor}`,
              color: scene.accentColor,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 14,
            }}
          >
            DECODING THE NUMBERS
          </div>
          <h1
            style={{
              margin: 0,
              color: '#ffffff',
              fontSize: 58,
              fontWeight: 900,
              letterSpacing: -1,
              textShadow: '0 6px 28px rgba(0,0,0,0.85)',
            }}
          >
            {scene.headline}
          </h1>
        </div>

        {scene.metricLabel && scene.metricValue && (
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
              border: `2.5px solid ${scene.accentColor}`,
              borderRadius: 18,
              padding: '20px 34px',
              textAlign: 'right',
              backdropFilter: 'blur(10px)',
              boxShadow: `0 12px 36px rgba(0,0,0,0.65)`,
            }}
          >
            <div
              style={{
                color: '#cbd5e1',
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 1.5,
                marginBottom: 6,
              }}
            >
              {scene.metricLabel}
            </div>
            <div
              style={{
                color: scene.accentColor,
                fontSize: 50,
                fontWeight: 900,
              }}
            >
              {scene.metricValue}
            </div>
          </div>
        )}
      </div>

      {/* Bottom YouTube-Style Highlighted Captions */}
      <div
        style={{
          position: 'absolute',
          bottom: 56,
          left: 72,
          right: 72,
          display: 'flex',
          justifyContent: 'center',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <WordByWordCaption
          text={scene.subtext}
          accentColor={scene.accentColor}
          durationInFrames={scene.durationInFrames}
        />
      </div>
    </AbsoluteFill>
  );
};

export const PaisaDecode3D: React.FC = () => {
  let currentStart = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#090d16' }}>
      {PAISA_DECODE_SCENES.map((scene, index) => {
        const from = currentStart;
        currentStart += scene.durationInFrames;
        return (
          <Sequence
            key={scene.id}
            from={from}
            durationInFrames={scene.durationInFrames}
          >
            <SceneView
              scene={scene}
              audioPath={`audio/paisa-decode/scene${index + 1}.mp3`}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
