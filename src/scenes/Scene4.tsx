import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Sam } from '../components/characters';
import { CoinIcon, GoldenTree, PotIcon } from './SceneIcons';

const MILESTONES = [
  { age: 25, startFrame: 20 },
  { age: 35, startFrame: 100 },
  { age: 45, startFrame: 180 },
  { age: 55, startFrame: 260 },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const growth = interpolate(frame, [20, 320], [0.15, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Coin drop cycle every 60 frames
  const coinProgress = (frame % 60) / 60;
  const coinY = interpolate(coinProgress, [0, 0.8, 1], [-180, 10, 20]);
  const coinOpacity = interpolate(coinProgress, [0, 0.2, 0.75, 1], [0, 1, 1, 0]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '100px 48px',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: 52, fontWeight: 800, color: '#15803D', margin: 0 }}>
          Sam invests consistently
        </h2>
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginTop: 28 }}>
          {MILESTONES.map(({ age, startFrame }) => {
            const badgeSpring = spring({
              frame: frame - startFrame,
              fps,
              config: { damping: 12, stiffness: 140 },
            });
            return (
              <div
                key={age}
                style={{
                  transform: `scale(${badgeSpring})`,
                  backgroundColor: '#FEF3C7',
                  border: '3px solid #F59E0B',
                  borderRadius: 20,
                  padding: '12px 24px',
                }}
              >
                <span style={{ fontSize: 34, fontWeight: 800, color: '#B45309' }}>
                  Age {age}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 48 }}>
        <Sam size={290} mood="relaxed" wink={false} />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div
            style={{
              position: 'absolute',
              top: 40,
              transform: `translateY(${coinY}px)`,
              opacity: coinOpacity,
              zIndex: 2,
            }}
          >
            <CoinIcon size={54} />
          </div>
          <div style={{ marginBottom: -30 }}>
            <GoldenTree growth={growth} size={360} />
          </div>
          <PotIcon size={150} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
