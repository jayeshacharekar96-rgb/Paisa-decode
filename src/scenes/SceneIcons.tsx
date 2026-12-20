import React from 'react';

export const CoffeeCupIcon: React.FC<{ size?: number }> = ({ size = 90 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path d="M22 24 H58 L53 68 H27 Z" fill="#FFFFFF" stroke="#5D4037" strokeWidth="3.5" />
    <path d="M24 38 H56 L54 52 H26 Z" fill="#A1887F" />
    <path d="M18 24 H62 L60 16 H20 Z" fill="#6D4C41" />
    <path d="M32 10 Q35 4 32 0 M44 10 Q47 4 44 0" stroke="#90A4AE" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const MoneyBillIcon: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 100 60" fill="none">
    <rect x="4" y="4" width="92" height="52" rx="8" fill="#66BB6A" stroke="#2E7D32" strokeWidth="3.5" />
    <circle cx="50" cy="30" r="14" fill="#A5D6A7" />
    <text x="50" y="36" textAnchor="middle" fill="#1B5E20" fontSize="22" fontWeight="bold">
      $
    </text>
  </svg>
);

export const CoinIcon: React.FC<{ size?: number }> = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" fill="none">
    <circle cx="25" cy="25" r="22" fill="#FFD54F" stroke="#F57F17" strokeWidth="3" />
    <circle cx="25" cy="25" r="16" stroke="#FFB300" strokeWidth="2" />
    <text x="25" y="32" textAnchor="middle" fill="#E65100" fontSize="20" fontWeight="bold">
      $
    </text>
  </svg>
);

export const TakeoutBoxIcon: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
    <path d="M18 30 L62 30 L56 68 L24 68 Z" fill="#FF7043" stroke="#BF360C" strokeWidth="3" />
    <path d="M14 30 L66 30 L58 18 L22 18 Z" fill="#FFAB91" stroke="#BF360C" strokeWidth="3" />
    <path d="M32 18 Q40 8 48 18" stroke="#5D4037" strokeWidth="3" fill="none" />
  </svg>
);

export const WalletIcon: React.FC<{ size?: number; empty?: boolean }> = ({
  size = 130,
  empty = false,
}) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 120 96" fill="none">
    <rect x="8" y="20" width="104" height="68" rx="12" fill="#8D6E63" stroke="#4E342E" strokeWidth="4" />
    <path d="M8 32 H112" stroke="#4E342E" strokeWidth="3" />
    <rect x="76" y="44" width="36" height="22" rx="6" fill="#6D4C41" stroke="#4E342E" strokeWidth="3" />
    <circle cx="88" cy="55" r="4" fill="#FFD54F" />
    {empty && (
      <path d="M30 14 Q45 4 60 14 Q75 4 90 14" stroke="#90A4AE" strokeWidth="3" strokeDasharray="5 5" fill="none" />
    )}
  </svg>
);

export const PotIcon: React.FC<{ size?: number }> = ({ size = 140 }) => (
  <svg width={size} height={size * 0.85} viewBox="0 0 140 120" fill="none">
    <path d="M24 32 H116 L102 108 H38 Z" fill="#D84315" stroke="#870000" strokeWidth="4" />
    <rect x="16" y="20" width="108" height="18" rx="6" fill="#FF7043" stroke="#870000" strokeWidth="4" />
  </svg>
);

export const GoldenTree: React.FC<{ growth?: number; size?: number }> = ({
  growth = 1,
  size = 380,
}) => {
  const clamped = Math.max(0.1, Math.min(1, growth));
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 320"
      fill="none"
      style={{
        transform: `scale(${0.4 + clamped * 0.6})`,
        transformOrigin: 'bottom center',
      }}
    >
      {/* Trunk */}
      <path
        d="M136 300 L142 160 L158 160 L164 300 Z"
        fill="#6D4C41"
      />
      <path d="M148 210 L110 170" stroke="#6D4C41" strokeWidth="10" strokeLinecap="round" />
      <path d="M152 195 L192 160" stroke="#6D4C41" strokeWidth="10" strokeLinecap="round" />

      {/* Canopy */}
      <circle cx="150" cy="120" r="72" fill="#43A047" />
      <circle cx="102" cy="145" r="52" fill="#66BB6A" />
      <circle cx="198" cy="145" r="52" fill="#66BB6A" />
      <circle cx="150" cy="80" r="54" fill="#81C784" />

      {/* Golden leaves / coins */}
      {clamped > 0.25 && (
        <>
          <circle cx="120" cy="110" r="12" fill="#FFD54F" stroke="#F57F17" strokeWidth="2.5" />
          <circle cx="180" cy="115" r="12" fill="#FFD54F" stroke="#F57F17" strokeWidth="2.5" />
        </>
      )}
      {clamped > 0.5 && (
        <>
          <circle cx="150" cy="70" r="13" fill="#FFD54F" stroke="#F57F17" strokeWidth="2.5" />
          <circle cx="95" cy="148" r="11" fill="#FFD54F" stroke="#F57F17" strokeWidth="2.5" />
        </>
      )}
      {clamped > 0.75 && (
        <>
          <circle cx="205" cy="148" r="11" fill="#FFD54F" stroke="#F57F17" strokeWidth="2.5" />
          <circle cx="150" cy="135" r="14" fill="#FFE082" stroke="#F57F17" strokeWidth="2.5" />
          <circle cx="118" cy="82" r="10" fill="#FFD54F" stroke="#F57F17" strokeWidth="2.5" />
          <circle cx="182" cy="82" r="10" fill="#FFD54F" stroke="#F57F17" strokeWidth="2.5" />
        </>
      )}
    </svg>
  );
};
