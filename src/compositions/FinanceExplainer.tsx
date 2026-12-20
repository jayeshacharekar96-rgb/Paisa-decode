import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Audio,
  continueRender,
  delayRender,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { CaptionBar } from '../components/CaptionBar';
import { SceneCard } from '../components/SceneCard';
import { COLORS, SCENES, SceneData } from '../data/scenes';

const SceneWrapper: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const fadeFrames = 15;

  const opacity = interpolate(
    frame,
    [0, fadeFrames, scene.durationFrames - fadeFrames, scene.durationFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ opacity }}>
      <SceneCard scene={scene} />
      <CaptionBar
        voiceover={scene.voiceover}
        durationFrames={scene.durationFrames}
      />
    </AbsoluteFill>
  );
};

export const FinanceExplainer: React.FC = () => {
  const [hasVoiceover, setHasVoiceover] = useState(false);
  const [handle] = useState(() => delayRender('Checking voiceover.mp3'));

  useEffect(() => {
    fetch(staticFile('voiceover.mp3'), { method: 'HEAD' })
      .then((res) => {
        setHasVoiceover(res.ok);
        continueRender(handle);
      })
      .catch(() => {
        setHasVoiceover(false);
        continueRender(handle);
      });
  }, [handle]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${COLORS.bgSlate} 0%, ${COLORS.bgCharcoal} 100%)`,
      }}
    >
      {/* Subtle ambient glow */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(245, 158, 11, 0.08), transparent 45%), radial-gradient(circle at 80% 75%, rgba(16, 185, 129, 0.08), transparent 45%)',
          pointerEvents: 'none',
        }}
      />

      {hasVoiceover && <Audio src={staticFile('voiceover.mp3')} />}

      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={scene.title}
        >
          <SceneWrapper scene={scene} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
