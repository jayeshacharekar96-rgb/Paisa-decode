import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, SceneData } from '../data/scenes';
import { CartoonCharacter } from './CartoonCharacter';

interface SceneCardProps {
  scene: SceneData;
}

const BulletList: React.FC<{ bullets: string[]; accent: string }> = ({
  bullets,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {bullets.map((bullet, idx) => {
        const delay = idx * 12;
        const enter = spring({
          frame: Math.max(0, frame - delay),
          fps,
          config: { damping: 16, stiffness: 140 },
        });
        const translateX = interpolate(enter, [0, 1], [-28, 0]);
        return (
          <div
            key={bullet}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              backgroundColor: 'rgba(15, 23, 42, 0.72)',
              border: `1.5px solid ${accent}`,
              borderRadius: 14,
              padding: '14px 22px',
              opacity: enter,
              transform: `translateX(${translateX}px)`,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: accent,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              {bullet}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const HookVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const drip1 = (frame * 3) % 90;
  const drip2 = ((frame + 45) * 3) % 90;

  return (
    <svg width="680" height="390" viewBox="0 0 680 390" fill="none">
      {/* Paycheck Source */}
      <rect
        x="24"
        y="30"
        width="190"
        height="72"
        rx="14"
        fill="#1E293B"
        stroke={COLORS.gold}
        strokeWidth="3"
      />
      <text
        x="119"
        y="74"
        textAnchor="middle"
        fill={COLORS.gold}
        fontSize="24"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        PAYCHECK
      </text>

      {/* Main Pipe */}
      <path
        d="M 214 66 L 340 66 L 340 160"
        stroke="#475569"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Branch Pipes */}
      <path
        d="M 340 110 L 470 110"
        stroke="#475569"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 340 160 L 470 210"
        stroke="#475569"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 340 160 L 210 245"
        stroke="#475569"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Bills & Subscriptions Nodes */}
      <rect
        x="470"
        y="80"
        width="185"
        height="56"
        rx="12"
        fill="#1E293B"
        stroke={COLORS.muted}
        strokeWidth="2"
      />
      <text
        x="562"
        y="115"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="20"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        Bills Autopay
      </text>

      <rect
        x="470"
        y="182"
        width="185"
        height="56"
        rx="12"
        fill="#1E293B"
        stroke={COLORS.coral}
        strokeWidth="2.5"
      />
      <text
        x="562"
        y="216"
        textAnchor="middle"
        fill={COLORS.coral}
        fontSize="18"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        Subs & Takeout
      </text>

      {/* Leaky Checking Bucket */}
      <path
        d="M 110 220 L 230 220 L 212 315 L 128 315 Z"
        fill="#1E293B"
        stroke={COLORS.coral}
        strokeWidth="3"
      />
      <text
        x="170"
        y="272"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="18"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        0.01% Checking
      </text>

      {/* Animated Leaks */}
      <circle cx="150" cy={320 + drip1 * 0.6} r="6" fill={COLORS.coral} />
      <circle cx="190" cy={320 + drip2 * 0.6} r="6" fill={COLORS.coral} />
    </svg>
  );
};

const FixLeakVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.1) * 0.04;

  return (
    <svg width="680" height="390" viewBox="0 0 680 390" fill="none">
      {/* Credit Card APR Flame */}
      <rect
        x="24"
        y="70"
        width="180"
        height="115"
        rx="14"
        fill="#1E293B"
        stroke={COLORS.coral}
        strokeWidth="3"
      />
      <text
        x="114"
        y="118"
        textAnchor="middle"
        fill={COLORS.coral}
        fontSize="20"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        HIGH-APR
      </text>
      <text
        x="114"
        y="148"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="18"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        Credit Card
      </text>
      <path
        d="M 114 25 C 128 45, 134 60, 114 68 C 94 60, 100 45, 114 25 Z"
        fill={COLORS.coral}
        transform={`scale(${pulse})`}
        style={{ transformOrigin: '114px 50px' }}
      />

      {/* Redirect Arrow */}
      <path
        d="M 225 128 L 315 128"
        stroke={COLORS.emerald}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M 300 114 L 320 128 L 300 142"
        stroke={COLORS.emerald}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Glowing HYSA Bucket */}
      <rect
        x="340"
        y="55"
        width="310"
        height="150"
        rx="18"
        fill="rgba(16, 185, 129, 0.14)"
        stroke={COLORS.emerald}
        strokeWidth="3"
      />
      <text
        x="495"
        y="108"
        textAnchor="middle"
        fill={COLORS.emerald}
        fontSize="24"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        FDIC-Insured HYSA
      </text>
      <text
        x="495"
        y="142"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="18"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        3–6 Month Buffer
      </text>
      <text
        x="495"
        y="172"
        textAnchor="middle"
        fill={COLORS.gold}
        fontSize="16"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
      >
        (Check current APY)
      </text>

      {/* Subscription Audit Checklist */}
      <rect
        x="140"
        y="245"
        width="400"
        height="110"
        rx="14"
        fill="#1E293B"
        stroke={COLORS.gold}
        strokeWidth="2.5"
      />
      <text
        x="340"
        y="288"
        textAnchor="middle"
        fill={COLORS.gold}
        fontSize="20"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        Quarterly Subscription Audit
      </text>
      <text
        x="340"
        y="324"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="18"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        Cut $150/mo = Zero-Risk Return
      </text>
    </svg>
  );
};

const TrendingVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame, fps, config: { damping: 18, stiffness: 90 } });
  const chartScale = interpolate(rise, [0, 1], [0.2, 1]);

  const vaults = [
    {
      title: '401(k) Match',
      sub: 'Immediate Return',
      color: COLORS.gold,
      x: 20,
    },
    {
      title: 'Roth / Trad IRA',
      sub: 'Check IRS Limits',
      color: COLORS.emerald,
      x: 235,
    },
    {
      title: 'Index ETFs (DCA)',
      sub: 'Low-Cost & Steady',
      color: '#38BDF8',
      x: 450,
    },
  ];

  return (
    <svg width="680" height="390" viewBox="0 0 680 390" fill="none">
      {vaults.map((v) => (
        <g key={v.title}>
          <rect
            x={v.x}
            y="45"
            width="200"
            height="285"
            rx="18"
            fill="#1E293B"
            stroke={v.color}
            strokeWidth="3"
          />
          <circle
            cx={v.x + 100}
            cy="120"
            r="34"
            fill="rgba(255,255,255,0.06)"
            stroke={v.color}
            strokeWidth="3"
          />
          <text
            x={v.x + 100}
            y="195"
            textAnchor="middle"
            fill={v.color}
            fontSize="20"
            fontWeight="800"
            fontFamily="Inter, sans-serif"
          >
            {v.title}
          </text>
          <text
            x={v.x + 100}
            y="228"
            textAnchor="middle"
            fill={COLORS.white}
            fontSize="16"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            {v.sub}
          </text>
        </g>
      ))}
      {/* Rising ETF Line inside 3rd vault */}
      <path
        d="M 480 295 L 520 275 L 560 282 L 620 245"
        stroke="#38BDF8"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform={`scale(1, ${chartScale})`}
        style={{ transformOrigin: '550px 295px' }}
      />
    </svg>
  );
};

const WeeklyRuleVisual: React.FC = () => {
  const frame = useCurrentFrame();
  const coinX = (frame * 3.5) % 440;

  return (
    <svg width="680" height="390" viewBox="0 0 680 390" fill="none">
      {/* Conveyor Belt */}
      <rect
        x="30"
        y="95"
        width="480"
        height="26"
        rx="13"
        fill="#334155"
        stroke={COLORS.muted}
        strokeWidth="2"
      />
      <circle cx={60 + coinX} cy="75" r="18" fill={COLORS.gold} />
      <text
        x={60 + coinX}
        y="82"
        textAnchor="middle"
        fill="#0F172A"
        fontSize="18"
        fontWeight="900"
        fontFamily="Inter, sans-serif"
      >
        $
      </text>

      {/* 3 Jars */}
      {[
        { label: 'Bills', x: 50, color: COLORS.muted },
        { label: 'HYSA', x: 205, color: COLORS.emerald },
        { label: 'Index', x: 360, color: COLORS.gold },
      ].map((jar) => (
        <g key={jar.label}>
          <rect
            x={jar.x}
            y="160"
            width="120"
            height="135"
            rx="14"
            fill="#1E293B"
            stroke={jar.color}
            strokeWidth="3"
          />
          <text
            x={jar.x + 60}
            y="234"
            textAnchor="middle"
            fill={jar.color}
            fontSize="22"
            fontWeight="800"
            fontFamily="Inter, sans-serif"
          >
            {jar.label}
          </text>
        </g>
      ))}

      {/* Step-up Stairs */}
      <path
        d="M 515 310 L 555 310 L 555 270 L 595 270 L 595 230 L 645 230"
        stroke={COLORS.emerald}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="580"
        y="195"
        textAnchor="middle"
        fill={COLORS.emerald}
        fontSize="18"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        +1–2% / Raise
      </text>
    </svg>
  );
};

const OutroVisual: React.FC = () => {
  return (
    <svg width="680" height="390" viewBox="0 0 680 390" fill="none">
      {/* Comment Poll Card */}
      <rect
        x="30"
        y="50"
        width="300"
        height="240"
        rx="18"
        fill="#1E293B"
        stroke={COLORS.gold}
        strokeWidth="3"
      />
      <text
        x="180"
        y="102"
        textAnchor="middle"
        fill={COLORS.gold}
        fontSize="22"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        COMMENT POLL
      </text>
      <text
        x="180"
        y="150"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="18"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        1. High-Yield Cash
      </text>
      <text
        x="180"
        y="190"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="18"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        2. Kill Card Interest
      </text>
      <text
        x="180"
        y="230"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="18"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        3. Automate Index Buys
      </text>

      {/* Next Video Teaser Card */}
      <rect
        x="360"
        y="50"
        width="290"
        height="240"
        rx="18"
        fill="rgba(16, 185, 129, 0.12)"
        stroke={COLORS.emerald}
        strokeWidth="3"
      />
      <text
        x="505"
        y="112"
        textAnchor="middle"
        fill={COLORS.emerald}
        fontSize="20"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        UP NEXT
      </text>
      <text
        x="505"
        y="165"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="22"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        Roth IRA vs.
      </text>
      <text
        x="505"
        y="198"
        textAnchor="middle"
        fill={COLORS.white}
        fontSize="22"
        fontWeight="800"
        fontFamily="Inter, sans-serif"
      >
        Taxable Brokerage
      </text>
    </svg>
  );
};

export const SceneCard: React.FC<SceneCardProps> = ({ scene }) => {
  const accent =
    scene.visualKey === 'hook' || scene.visualKey === 'fix-leak'
      ? COLORS.coral
      : scene.visualKey === 'trending' || scene.visualKey === 'weekly-rule'
        ? COLORS.emerald
        : COLORS.gold;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 90px 160px',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: accent,
              marginBottom: 8,
            }}
          >
            How Americans Actually Save & Invest
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 54,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: '-0.02em',
            }}
          >
            {scene.title}
          </h1>
        </div>
      </div>

      {/* Main Content Grid */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 48,
          flex: 1,
        }}
      >
        {/* Left: Character + Bullets */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 32,
            flex: 1,
          }}
        >
          <CartoonCharacter expression={scene.expression} scale={1.05} />
          <div style={{ flex: 1 }}>
            <BulletList bullets={scene.bullets} accent={accent} />
          </div>
        </div>

        {/* Right: Metaphor Card */}
        <div
          style={{
            backgroundColor: COLORS.cardBg,
            border: `2px solid ${COLORS.cardBorder}`,
            borderRadius: 28,
            padding: 24,
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
          }}
        >
          {scene.visualKey === 'hook' && <HookVisual />}
          {scene.visualKey === 'fix-leak' && <FixLeakVisual />}
          {scene.visualKey === 'trending' && <TrendingVisual />}
          {scene.visualKey === 'weekly-rule' && <WeeklyRuleVisual />}
          {scene.visualKey === 'outro' && <OutroVisual />}
        </div>
      </div>

      {/* Optional Outro Disclaimer */}
      {scene.disclaimer && (
        <div
          style={{
            textAlign: 'center',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 20,
            fontWeight: 600,
            color: COLORS.muted,
            marginBottom: 8,
          }}
        >
          {scene.disclaimer}
        </div>
      )}
    </div>
  );
};
