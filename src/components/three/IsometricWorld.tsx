import React, { useMemo } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Scene3DType } from '../../data/paisaDecodeScript';

interface IsometricWorldProps {
  sceneType: Scene3DType;
  accentColor: string;
}

const ShopMiniature: React.FC<{ progress: number; accentColor: string }> = ({
  progress,
  accentColor,
}) => {
  const scale = Math.max(0.01, progress);
  return (
    <group scale={[scale, scale, scale]} position={[0, -0.5, 0]}>
      {/* Ground slab */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.3, 4.4]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
      {/* Main building */}
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 1.7, 2.2]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>
      {/* Glowing storefront */}
      <mesh position={[0, 0.55, 1.12]}>
        <boxGeometry args={[1.8, 0.9, 0.08]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.8}
        />
      </mesh>
      {/* Awning */}
      <mesh position={[0, 1.25, 1.35]} rotation={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[2.2, 0.12, 0.7]} />
        <meshStandardMaterial color={accentColor} roughness={0.4} />
      </mesh>
      {/* Roof sign */}
      <mesh position={[0, 1.95, 0.3]} castShadow>
        <boxGeometry args={[1.6, 0.45, 0.25]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive={accentColor}
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
};

const ChartMiniature: React.FC<{ progress: number; accentColor: string }> = ({
  progress,
  accentColor,
}) => {
  const bars = useMemo(
    () => [
      { x: -1.3, h: 1.0, color: '#475569' },
      { x: -0.45, h: 1.7, color: '#64748b' },
      { x: 0.4, h: 2.3, color: '#94a3b8' },
      { x: 1.25, h: 3.1, color: accentColor },
    ],
    [accentColor]
  );

  return (
    <group position={[0, -0.8, 0]}>
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.3, 3.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
      {bars.map((bar, idx) => {
        const barProgress = Math.max(0.02, Math.min(1, progress * 1.3 - idx * 0.12));
        const height = bar.h * barProgress;
        return (
          <mesh
            key={bar.x}
            position={[bar.x, height / 2, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.62, height, 0.62]} />
            <meshStandardMaterial
              color={bar.color}
              emissive={bar.color === accentColor ? accentColor : '#000000'}
              emissiveIntensity={bar.color === accentColor ? 0.4 : 0}
              roughness={0.35}
            />
          </mesh>
        );
      })}
    </group>
  );
};

const FactoryMiniature: React.FC<{ progress: number; accentColor: string }> = ({
  progress,
  accentColor,
}) => {
  const scale = Math.max(0.01, progress);
  return (
    <group scale={[scale, scale, scale]} position={[0, -0.6, 0]}>
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[4.8, 0.3, 4.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
      {/* Main warehouse */}
      <mesh position={[-0.3, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 1.5, 2.4]} />
        <meshStandardMaterial color="#334155" roughness={0.6} />
      </mesh>
      {/* Chimneys */}
      <mesh position={[0.7, 1.7, -0.6]} castShadow>
        <cylinderGeometry args={[0.22, 0.28, 1.6, 16]} />
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </mesh>
      <mesh position={[0.1, 1.5, -0.6]} castShadow>
        <cylinderGeometry args={[0.18, 0.24, 1.2, 16]} />
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </mesh>
      {/* Glowing loading bay */}
      <mesh position={[-0.3, 0.45, 1.22]}>
        <boxGeometry args={[1.6, 0.7, 0.08]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.65}
        />
      </mesh>
    </group>
  );
};

const CoinsMiniature: React.FC<{
  frame: number;
  progress: number;
  accentColor: string;
}> = ({ frame, progress, accentColor }) => {
  const scale = Math.max(0.01, progress);
  const floatY = Math.sin(frame * 0.08) * 0.12;
  const rotY = frame * 0.03;

  return (
    <group scale={[scale, scale, scale]} position={[0, -0.4, 0]}>
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.3, 4.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.8} />
      </mesh>
      {/* Stacked coins */}
      {[0, 0.28, 0.56, 0.84].map((y, idx) => (
        <mesh key={idx} position={[-0.8, y + 0.14, 0.2]} castShadow>
          <cylinderGeometry args={[0.65, 0.65, 0.22, 32]} />
          <meshStandardMaterial
            color={accentColor}
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>
      ))}
      {/* Floating hero coin */}
      <mesh
        position={[0.85, 1.1 + floatY, -0.1]}
        rotation={[Math.PI / 2, 0, rotY]}
        castShadow
      >
        <cylinderGeometry args={[0.85, 0.85, 0.22, 32]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.25}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
};

export const IsometricWorld: React.FC<IsometricWorldProps> = ({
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

  // Subtle documentary camera pan
  const orbitY = interpolate(frame, [0, 120], [-0.25, 0.25], {
    extrapolateRight: 'clamp',
  });

  return (
    <>
      <color attach="background" args={['#090d16']} />
      <fog attach="fog" args={['#090d16', 8, 22]} />

      {/* Moody documentary 3-point lighting */}
      <ambientLight intensity={0.45} color="#cbd5e1" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={2.2}
        color="#fffbeb"
        castShadow
      />
      <pointLight position={[-5, 4, -4]} intensity={1.8} color={accentColor} />

      <group rotation={[0.35, orbitY + 0.65, 0]}>
        {sceneType === 'shop' && (
          <ShopMiniature progress={entrance} accentColor={accentColor} />
        )}
        {sceneType === 'chart' && (
          <ChartMiniature progress={entrance} accentColor={accentColor} />
        )}
        {sceneType === 'factory' && (
          <FactoryMiniature progress={entrance} accentColor={accentColor} />
        )}
        {sceneType === 'coins' && (
          <CoinsMiniature
            frame={frame}
            progress={entrance}
            accentColor={accentColor}
          />
        )}
      </group>
    </>
  );
};
