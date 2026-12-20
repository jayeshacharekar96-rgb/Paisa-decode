import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Mike, Sam } from '../components/characters';
import { MoneyBillIcon } from './SceneIcons';

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 130 } });
  const floatY = Math.sin(frame / 12) * 14;
  const floatOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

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
          transform: `scale(${badgeSpring})`,
          backgroundColor: '#DCFCE7',
          border: '4px solid #22C55E',
          borderRadius: 32,
          padding: '20px 44px',
          marginBottom: 90,
          boxShadow: '0 12px 30px rgba(34, 197, 94, 0.2)',
        }}
      >
        <span style={{ fontSize: 54, fontWeight: 800, color: '#15803D' }}>
          +$200 / month raise!
        </span>
      </div>

      <div style={{ display: 'flex', gap: 72, alignItems: 'flex-end' }}>
        {[
          { Component: Mike, name: 'Mike', props: { mood: 'neutral' as const } },
          { Component: Sam, name: 'Sam', props: { wink: false } },
        ].map(({ Component, name, props }, idx) => (
          <div
            key={name}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            <div
              style={{
                opacity: floatOpacity,
                transform: `translateY(${floatY + (idx === 1 ? -8 : 0)}px)`,
                display: 'flex',
                gap: 16,
                marginBottom: 20,
              }}
            >
              <MoneyBillIcon size={86} />
              <MoneyBillIcon size={86} />
            </div>
            <Component size={310} {...props} />
            <span style={{ fontSize: 36, fontWeight: 700, color: '#334155', marginTop: 12 }}>
              {name}
            </span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
