import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Mike, Sam } from '../components/characters';
import { GoldenTree, WalletIcon } from './SceneIcons';

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const bigNumberSpring = spring({ frame: frame - 20, fps, config: { damping: 10, stiffness: 130 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '100px 48px',
      }}
    >
      <div
        style={{
          transform: `translateY(${(1 - headerSpring) * 30}px)`,
          opacity: headerSpring,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: '#E0F2FE',
            borderRadius: 24,
            padding: '12px 36px',
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: 40, fontWeight: 800, color: '#0369A1' }}>Age 65</span>
        </div>

        <div style={{ transform: `scale(${bigNumberSpring})` }}>
          <h2 style={{ fontSize: 96, fontWeight: 900, color: '#D97706', margin: 0 }}>
            $500,000+
          </h2>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 64, alignItems: 'flex-end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ marginBottom: 20 }}>
            <WalletIcon size={140} empty />
          </div>
          <Mike size={280} mood="stressed" />
          <span style={{ fontSize: 34, fontWeight: 700, color: '#DC2626', marginTop: 12 }}>
            Mike: $0
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ marginBottom: -40 }}>
            <GoldenTree growth={1} size={320} />
          </div>
          <Sam size={280} mood="relaxed" wink={false} />
          <span style={{ fontSize: 34, fontWeight: 700, color: '#15803D', marginTop: 12 }}>
            Sam: $500,000+
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
