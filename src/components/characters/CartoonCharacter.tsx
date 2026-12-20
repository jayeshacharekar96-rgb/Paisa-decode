import React from 'react';

export type CharacterMood = 'neutral' | 'stressed' | 'relaxed';

export interface CartoonCharacterProps {
  /** Overall width/height in pixels (SVG scales via viewBox) */
  size?: number;
  /** Shirt fill color */
  shirtColor: string;
  /** Skin fill color */
  skinColor?: string;
  /** Hair fill color */
  hairColor?: string;
  /** Facial expression / mood */
  mood?: CharacterMood;
  /** Enable gentle bouncing animation */
  bounce?: boolean;
  /** Enable periodic blinking animation */
  blink?: boolean;
  /** Enable periodic wink animation (left eye winks) */
  wink?: boolean;
  /** Optional accessible label */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Reusable 2D flat-color SVG cartoon character with round head, simple face,
 * and built-in CSS animations (bouncing, blinking, and optional winking).
 */
export const CartoonCharacter: React.FC<CartoonCharacterProps> = ({
  size = 200,
  shirtColor,
  skinColor = '#FFD1A9',
  hairColor = '#3E2723',
  mood = 'neutral',
  bounce = true,
  blink = true,
  wink = false,
  label = 'Cartoon character',
  className,
  style,
}) => {
  const isStressed = mood === 'stressed';
  const isRelaxed = mood === 'relaxed';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      className={className}
      style={style}
    >
      <style>{`
        @keyframes cc-bounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes cc-blink {
          0%, 90%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.08); }
        }
        @keyframes cc-wink {
          0%, 72%, 86%, 100% { transform: scaleY(1); }
          78%, 82% { transform: scaleY(0.1); }
        }
        .cc-bounce {
          animation: cc-bounce 2.2s ease-in-out infinite;
          transform-origin: 100px 200px;
        }
        .cc-blink {
          animation: cc-blink 4s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        .cc-wink {
          animation: cc-wink 4.5s ease-in-out infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
      `}</style>

      <g className={bounce ? 'cc-bounce' : undefined}>
        {/* Torso / Shirt */}
        <path
          d="M52 210 C52 162, 70 148, 100 148 C130 148, 148 162, 148 210 Z"
          fill={shirtColor}
        />
        {/* Simple collar */}
        <path
          d="M84 148 Q100 162 116 148"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />

        {/* Neck */}
        <rect x="88" y="132" width="24" height="22" rx="8" fill={skinColor} />

        {/* Ears */}
        <circle cx="48" cy="92" r="10" fill={skinColor} />
        <circle cx="152" cy="92" r="10" fill={skinColor} />

        {/* Round Head */}
        <circle cx="100" cy="88" r="52" fill={skinColor} />

        {/* Simple Hair */}
        <path
          d="M48 82 C48 44, 76 30, 100 30 C124 30, 152 44, 152 82 C142 64, 124 56, 100 56 C76 56, 58 64, 48 82 Z"
          fill={hairColor}
        />

        {/* Eyebrows */}
        {isStressed && (
          <>
            <line
              x1="68"
              y1="72"
              x2="86"
              y2="78"
              stroke={hairColor}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="132"
              y1="72"
              x2="114"
              y2="78"
              stroke={hairColor}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </>
        )}
        {isRelaxed && (
          <>
            <path
              d="M68 74 Q77 69 86 74"
              stroke={hairColor}
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M114 74 Q123 69 132 74"
              stroke={hairColor}
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          </>
        )}

        {/* Eyes */}
        <g className={wink ? 'cc-wink' : blink ? 'cc-blink' : undefined}>
          <circle cx="78" cy="88" r="6" fill="#212121" />
          <circle cx="80" cy="86" r="2" fill="#FFFFFF" />
        </g>
        <g className={blink ? 'cc-blink' : undefined}>
          <circle cx="122" cy="88" r="6" fill="#212121" />
          <circle cx="124" cy="86" r="2" fill="#FFFFFF" />
        </g>

        {/* Mouth */}
        {isStressed ? (
          <path
            d="M82 118 Q91 111 100 118 Q109 125 118 118"
            stroke="#212121"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : isRelaxed ? (
          <path
            d="M82 114 Q100 128 118 114"
            stroke="#212121"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <line
            x1="85"
            y1="116"
            x2="115"
            y2="116"
            stroke="#212121"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}

        {/* Stressed sweat drop */}
        {isStressed && (
          <path
            d="M140 60 C140 60, 147 70, 147 75 C147 79, 144 82, 140 82 C136 82, 133 79, 133 75 C133 70, 140 60, 140 60 Z"
            fill="#4FC3F7"
          />
        )}

        {/* Relaxed blush cheeks */}
        {isRelaxed && (
          <>
            <circle cx="66" cy="102" r="6" fill="#FF8A80" opacity="0.45" />
            <circle cx="134" cy="102" r="6" fill="#FF8A80" opacity="0.45" />
          </>
        )}
      </g>
    </svg>
  );
};
