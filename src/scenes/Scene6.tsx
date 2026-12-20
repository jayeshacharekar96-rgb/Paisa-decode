import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Sam } from '../components/characters';

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const samSpring = spring({ frame, fps, config: { damping: 12, stiffness: 120 } });
  const titleSpring = spring({ frame: frame - 12, fps, config: { damping: 14, stiffness: 110 } });
  const subSpring = spring({ frame: frame - 28, fps, config: { damping: 14, stiffness: 110 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: 48,
      }}
    >
      <div style={{ transform: `scale(${samSpring})`, marginBottom: 48 }}>
        <Sam size={380} mood="relaxed" wink />
      </div>

      <div
        style={{
          transform: `translateY(${(1 - titleSpring) * 30}px)`,
          opacity: titleSpring,
          textAlign: 'center',
          marginBottom: 32,
        }}
      >
        <h1 style={{ fontSize: 72, fontWeight: 900, color: '#1E293B', margin: 0 }}>
          Pay yourself first.
        </h1>
      </div>

      <div
        style={{
          transform: `translateY(${(1 - subSpring) * 24}px)`,
          opacity: subSpring,
          backgroundColor: '#16A34A',
          borderRadius: 36,
          padding: '20px 48px',
          boxShadow: '0 12px 28px rgba(22, 163, 74, 0.25)',
        }}
      >
        <span style={{ fontSize: 38, fontWeight: 700, color: '#FFFFFF' }}>
          Follow for more money tips.
        </span>
      </div>
    </AbsoluteFill>
  );
};
