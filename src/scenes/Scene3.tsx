import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Mike } from '../components/characters';
import { CoffeeCupIcon, MoneyBillIcon, TakeoutBoxIcon, WalletIcon } from './SceneIcons';

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  const flyingItems = [
    { delay: 15, x: -160, icon: <CoffeeCupIcon size={88} /> },
    { delay: 45, x: 150, icon: <TakeoutBoxIcon size={88} /> },
    { delay: 80, x: -90, icon: <MoneyBillIcon size={90} /> },
    { delay: 120, x: 120, icon: <CoffeeCupIcon size={84} /> },
    { delay: 160, x: -140, icon: <TakeoutBoxIcon size={84} /> },
    { delay: 200, x: 70, icon: <MoneyBillIcon size={90} /> },
  ];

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
          transform: `translateY(${(1 - titleSpring) * 30}px)`,
          opacity: titleSpring,
          textAlign: 'center',
          marginBottom: 40,
        }}
      >
        <h2 style={{ fontSize: 52, fontWeight: 800, color: '#DC2626', margin: 0 }}>
          Mike spends it all
        </h2>
        <p style={{ fontSize: 34, color: '#475569', margin: '12px 0 0' }}>
          Daily coffee, takeout &amp; impulse buys
        </p>
      </div>

      <div style={{ position: 'relative', width: 500, height: 520, display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
        {flyingItems.map((item, idx) => {
          const progress = interpolate(frame - item.delay, [0, 70], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const y = interpolate(progress, [0, 1], [0, -340]);
          const opacity = interpolate(progress, [0, 0.15, 0.8, 1], [0, 1, 1, 0]);
          const rotate = interpolate(progress, [0, 1], [0, idx % 2 === 0 ? -25 : 25]);

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                bottom: 130,
                transform: `translate(${item.x * progress}px, ${y}px) rotate(${rotate}deg)`,
                opacity,
              }}
            >
              {item.icon}
            </div>
          );
        })}

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 28 }}>
          <Mike size={300} mood="stressed" />
          <div style={{ marginBottom: 32 }}>
            <WalletIcon size={140} empty />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
