import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CssIsometricWorld } from '../components/three/CssIsometricWorld';
import {
  PAISA_DECODE_SCENES,
  PaisaDecodeScene,
} from '../data/paisaDecodeScript';

const SceneView: React.FC<{ scene: PaisaDecodeScene }> = ({ scene }) => {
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

  const slideY = interpolate(textEntrance, [0, 1], [28, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#090d16', opacity }}>
      {/* 3D Isometric World */}
      <CssIsometricWorld
        sceneType={scene.sceneType}
        accentColor={scene.accentColor}
      />

      {/* Top-left Headline & Metric Card */}
      <div
        style={{
          position: 'absolute',
          top: 64,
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
              padding: '6px 14px',
              borderRadius: 6,
              backgroundColor: `${scene.accentColor}22`,
              border: `1px solid ${scene.accentColor}`,
              color: scene.accentColor,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2,
              marginBottom: 14,
            }}
          >
            DECODING THE NUMBERS
          </div>
          <h1
            style={{
              margin: 0,
              color: '#f8fafc',
              fontSize: 56,
              fontWeight: 800,
              letterSpacing: -1,
              textShadow: '0 4px 24px rgba(0,0,0,0.65)',
            }}
          >
            {scene.headline}
          </h1>
        </div>

        {scene.metricLabel && scene.metricValue && (
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              border: `2px solid ${scene.accentColor}`,
              borderRadius: 16,
              padding: '20px 32px',
              textAlign: 'right',
              backdropFilter: 'blur(8px)',
              boxShadow: `0 12px 32px rgba(0,0,0,0.5)`,
            }}
          >
            <div
              style={{
                color: '#94a3b8',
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
                fontSize: 48,
                fontWeight: 900,
              }}
            >
              {scene.metricValue}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Narration / Subtitle Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 64,
          left: 72,
          right: 72,
          display: 'flex',
          justifyContent: 'center',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(9, 13, 22, 0.88)',
            borderLeft: `5px solid ${scene.accentColor}`,
            padding: '20px 36px',
            borderRadius: 12,
            maxWidth: 1100,
            boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
          }}
        >
          <p
            style={{
              margin: 0,
              color: '#f1f5f9',
              fontSize: 32,
              fontWeight: 600,
              lineHeight: 1.35,
            }}
          >
            {scene.subtext}
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const PaisaDecode3D: React.FC = () => {
  let currentStart = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#090d16' }}>
      {PAISA_DECODE_SCENES.map((scene) => {
        const from = currentStart;
        currentStart += scene.durationInFrames;
        return (
          <Sequence
            key={scene.id}
            from={from}
            durationInFrames={scene.durationInFrames}
          >
            <SceneView scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
