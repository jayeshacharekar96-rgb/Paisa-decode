import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Scene3DType } from '../../data/paisaDecodeScript';

interface CssIsometricWorldProps {
  sceneType: Scene3DType;
  accentColor: string;
}

const Cube3D: React.FC<{
  w: number;
  h: number;
  d: number;
  x?: number;
  y?: number;
  z?: number;
  color: string;
  topColor?: string;
  sideColor?: string;
  glow?: string;
}> = ({
  w,
  h,
  d,
  x = 0,
  y = 0,
  z = 0,
  color,
  topColor = color,
  sideColor = color,
  glow,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: w,
        height: d,
        transformStyle: 'preserve-3d',
        transform: `translate3d(${x - w / 2}px, ${y - d / 2}px, ${z}px)`,
      }}
    >
      {/* Top face */}
      <div
        style={{
          position: 'absolute',
          width: w,
          height: d,
          backgroundColor: topColor,
          transform: `translateZ(${h}px)`,
          boxShadow: glow ? `0 0 28px ${glow}` : undefined,
        }}
      />
      {/* Front face */}
      <div
        style={{
          position: 'absolute',
          width: w,
          height: h,
          backgroundColor: color,
          transformOrigin: 'bottom',
          transform: `translateY(${d - h}px) rotateX(-90deg)`,
          boxShadow: glow ? `0 0 24px ${glow}` : undefined,
        }}
      />
      {/* Right face */}
      <div
        style={{
          position: 'absolute',
          width: d,
          height: h,
          backgroundColor: sideColor,
          transformOrigin: 'left',
          transform: `translateX(${w}px) rotateY(90deg) rotateZ(90deg)`,
        }}
      />
    </div>
  );
};

export const CssIsometricWorld: React.FC<CssIsometricWorldProps> = ({
  sceneType,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const panZ = interpolate(frame, [0, 300], [-42, -52], {
    extrapolateRight: 'clamp',
  });
  const floatZ = Math.sin(frame * 0.08) * 14;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: 1400,
        overflow: 'hidden',
        background: `radial-gradient(circle at 50% 45%, ${accentColor}22 0%, #090d16 65%)`,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 600,
          height: 600,
          transformStyle: 'preserve-3d',
          transform: `rotateX(58deg) rotateZ(${panZ}deg) scale(${Math.max(0.1, entrance)})`,
        }}
      >
        {/* Base Isometric Platform */}
        <Cube3D
          w={420}
          d={420}
          h={28}
          color="#1e293b"
          topColor="#273549"
          sideColor="#0f172a"
        />

        {sceneType === 'shop' && (
          <>
            <Cube3D
              w={240}
              d={200}
              h={150}
              z={28}
              color="#334155"
              topColor="#475569"
              sideColor="#1e293b"
            />
            <Cube3D
              w={170}
              d={18}
              h={85}
              y={102}
              z={32}
              color={accentColor}
              topColor={accentColor}
              sideColor={accentColor}
              glow={accentColor}
            />
            <Cube3D
              w={140}
              d={24}
              h={40}
              y={30}
              z={182}
              color="#0f172a"
              topColor={accentColor}
              sideColor="#020617"
              glow={accentColor}
            />
          </>
        )}

        {sceneType === 'chart' && (
          <>
            {[
              { x: -120, h: 90, c: '#475569' },
              { x: -40, h: 150, c: '#64748b' },
              { x: 40, h: 210, c: '#94a3b8' },
              { x: 120, h: 290, c: accentColor, glow: accentColor },
            ].map((bar) => (
              <Cube3D
                key={bar.x}
                w={56}
                d={56}
                h={bar.h * Math.max(0.05, entrance)}
                x={bar.x}
                z={28}
                color={bar.c}
                topColor={bar.c}
                sideColor="#1e293b"
                glow={bar.glow}
              />
            ))}
          </>
        )}

        {sceneType === 'factory' && (
          <>
            <Cube3D
              w={260}
              d={210}
              h={140}
              x={-20}
              z={28}
              color="#334155"
              topColor="#475569"
              sideColor="#1e293b"
            />
            <Cube3D
              w={40}
              d={40}
              h={160}
              x={75}
              y={-55}
              z={168}
              color="#475569"
              topColor="#64748b"
              sideColor="#334155"
            />
            <Cube3D
              w={34}
              d={34}
              h={120}
              x={15}
              y={-55}
              z={168}
              color="#475569"
              topColor="#64748b"
              sideColor="#334155"
            />
            <Cube3D
              w={140}
              d={16}
              h={65}
              x={-20}
              y={108}
              z={32}
              color={accentColor}
              topColor={accentColor}
              sideColor={accentColor}
              glow={accentColor}
            />
          </>
        )}

        {sceneType === 'coins' && (
          <>
            {[0, 26, 52, 78].map((zOff, i) => (
              <Cube3D
                key={i}
                w={105}
                d={105}
                h={22}
                x={-70}
                y={20}
                z={28 + zOff}
                color={accentColor}
                topColor="#fde047"
                sideColor="#ca8a04"
              />
            ))}
            <Cube3D
              w={120}
              d={120}
              h={26}
              x={80}
              y={-20}
              z={120 + floatZ}
              color={accentColor}
              topColor="#fef08a"
              sideColor="#ca8a04"
              glow={accentColor}
            />
          </>
        )}
      </div>
    </div>
  );
};
