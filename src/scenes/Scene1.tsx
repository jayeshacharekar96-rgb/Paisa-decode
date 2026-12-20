import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Mike, Sam } from '../components/characters';
import { CoffeeCupIcon } from './SceneIcons';

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const textSpring = spring({ frame: frame - 12, fps, config: { damping: 14, stiffness: 110 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: 48,
      }}
    >
      <div
        style={{
          transform: `translateY(${(1 - textSpring) * 40}px)`,
          opacity: textSpring,
          textAlign: 'center',
          marginBottom: 80,
        }}
      >
        <h1
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: '#1E293B',
            margin: 0,
            lineHeight: 1.15,
          }}
        >
          Same salary.
          <br />
          <span style={{ color: '#0284C7' }}>Different result.</span>
        </h1>
      </div>

      <div
        style={{
          display: 'flex',
          gap: 64,
          alignItems: 'flex-end',
          transform: `scale(${0.85 + entrance * 0.15})`,
          opacity: entrance,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
          <Mike size={320} mood="neutral" />
          <div style={{ position: 'absolute', right: -10, bottom: 36 }}>
            <CoffeeCupIcon size={84} />
          </div>
          <span style={{ fontSize: 36, fontWeight: 700, color: '#334155', marginTop: 12 }}>Mike</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
          <Sam size={320} wink={false} />
          <div style={{ position: 'absolute', left: -10, bottom: 36 }}>
            <CoffeeCupIcon size={84} />
          </div>
          <span style={{ fontSize: 36, fontWeight: 700, color: '#334155', marginTop: 12 }}>Sam</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
