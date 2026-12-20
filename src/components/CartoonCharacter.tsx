import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CharacterExpression, COLORS } from '../data/scenes';

interface CartoonCharacterProps {
  expression: CharacterExpression;
  scale?: number;
}

export const CartoonCharacter: React.FC<CartoonCharacterProps> = ({
  expression,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const bob = Math.sin(frame * 0.08) * 5;
  const translateY = interpolate(enter, [0, 1], [35, 0]) + bob;

  const isWorried = expression === 'worried';
  const isHappy = expression === 'happy';
  const isPointing = expression === 'pointing';

  const eyeY = isWorried ? 104 : 100;
  const leftBrowPath = isWorried
    ? 'M 80 86 Q 90 80 98 88'
    : isHappy
      ? 'M 80 82 Q 90 77 98 82'
      : 'M 80 85 L 98 85';
  const rightBrowPath = isWorried
    ? 'M 122 88 Q 130 80 140 86'
    : isHappy
      ? 'M 122 82 Q 130 77 140 82'
      : 'M 122 85 L 140 85';

  const mouthPath = isWorried
    ? 'M 94 132 Q 110 120 126 132'
    : isHappy || isPointing
      ? 'M 92 124 Q 110 142 128 124'
      : 'M 96 128 Q 110 131 124 128';

  return (
    <div
      style={{
        transform: `translateY(${translateY}px) scale(${scale * enter})`,
        transformOrigin: 'bottom center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width={260}
        height={340}
        viewBox="0 0 220 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle ground shadow */}
        <ellipse cx="110" cy="285" rx="64" ry="10" fill="rgba(0,0,0,0.35)" />

        {/* Torso / Hoodie */}
        <path
          d="M 55 182 C 55 156, 165 156, 165 182 L 175 270 C 175 278, 168 282, 160 282 L 60 282 C 52 282, 45 278, 45 270 Z"
          fill="#1E293B"
          stroke={COLORS.gold}
          strokeWidth="3"
        />
        {/* Hoodie collar */}
        <path
          d="M 80 164 Q 110 184 140 164"
          stroke={COLORS.emerald}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Left Arm */}
        <path
          d="M 58 186 Q 34 218 46 248"
          stroke="#1E293B"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <circle cx="46" cy="250" r="12" fill="#FDBA74" />

        {/* Right Arm (pointing or resting) */}
        {isPointing ? (
          <g>
            <path
              d="M 162 186 Q 192 175 208 156"
              stroke="#1E293B"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <circle cx="210" cy="154" r="12" fill="#FDBA74" />
          </g>
        ) : (
          <g>
            <path
              d="M 162 186 Q 186 218 174 248"
              stroke="#1E293B"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <circle cx="174" cy="250" r="12" fill="#FDBA74" />
          </g>
        )}

        {/* Neck */}
        <rect x="97" y="142" width="26" height="24" rx="10" fill="#FDBA74" />

        {/* Head */}
        <circle
          cx="110"
          cy="104"
          r="48"
          fill="#FDBA74"
          stroke="#0F172A"
          strokeWidth="3"
        />

        {/* Hair */}
        <path
          d="M 62 96 C 62 56, 158 56, 158 96 C 146 76, 126 70, 110 72 C 92 70, 74 78, 62 96 Z"
          fill="#0F172A"
        />

        {/* Eyebrows */}
        <path
          d={leftBrowPath}
          stroke="#0F172A"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d={rightBrowPath}
          stroke="#0F172A"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <circle cx="90" cy={eyeY} r="5.5" fill="#0F172A" />
        <circle cx="130" cy={eyeY} r="5.5" fill="#0F172A" />
        <circle cx="92" cy={eyeY - 2} r="1.8" fill="#FFFFFF" />
        <circle cx="132" cy={eyeY - 2} r="1.8" fill="#FFFFFF" />

        {/* Mouth */}
        <path
          d={mouthPath}
          stroke="#0F172A"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Worried sweat drop */}
        {isWorried && (
          <path
            d="M 148 76 C 148 76, 156 88, 152 94 C 149 98, 144 96, 144 91 C 144 86, 148 76, 148 76 Z"
            fill="#38BDF8"
          />
        )}
      </svg>
    </div>
  );
};
