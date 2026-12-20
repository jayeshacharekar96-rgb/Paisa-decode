import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface ShortScene {
  id: string;
  durationInFrames: number;
  imagePath: string;
  audioPath: string;
  headline: string;
  caption: string;
  accentColor: string;
}

export const QUILL_SHORT_FPS = 30;
export const QUILL_SHORT_SCENES: ShortScene[] = [
  {
    id: 's1',
    durationInFrames: 300,
    imagePath: 'images/quill-short/s1.jpg',
    audioPath: 'audio/quill-short/s1.mp3',
    headline: '$80B SECRET MONOPOLY',
    caption:
      'Every time you step into an elevator, you are paying a secret eighty billion dollar monopoly.',
    accentColor: '#facc15',
  },
  {
    id: 's2',
    durationInFrames: 300,
    imagePath: 'images/quill-short/s2.jpg',
    audioPath: 'audio/quill-short/s2.mp3',
    headline: 'THE 4 PUPPET MASTERS',
    caption:
      'Just four companies control almost every elevator on Earth: Otis, Schindler, Kone, and TK Elevator.',
    accentColor: '#38bdf8',
  },
  {
    id: 's3',
    durationInFrames: 300,
    imagePath: 'images/quill-short/s3.jpg',
    audioPath: 'audio/quill-short/s3.mp3',
    headline: 'THE GENIUS LOCK-IN',
    caption:
      'Here is their genius trick: they sell the elevator cheap, then lock buildings into decades of expensive maintenance.',
    accentColor: '#4ade80',
  },
  {
    id: 's4',
    durationInFrames: 300,
    imagePath: 'images/quill-short/s4.jpg',
    audioPath: 'audio/quill-short/s4.mp3',
    headline: 'NO OTHER CHOICE',
    caption:
      'Because only their parts fit, building owners have no choice but to pay up every single year.',
    accentColor: '#fb923c',
  },
  {
    id: 's5',
    durationInFrames: 300,
    imagePath: 'images/quill-short/s5.jpg',
    audioPath: 'audio/quill-short/s5.mp3',
    headline: 'QUILL & CAPITAL',
    caption:
      'It is the most boring monopoly in America. Follow Quill and Capital for more hidden money stories.',
    accentColor: '#facc15',
  },
];

export const QUILL_SHORT_TOTAL_FRAMES = QUILL_SHORT_SCENES.reduce(
  (acc, s) => acc + s.durationInFrames,
  0
);

const ShortSceneView: React.FC<{ scene: ShortScene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const opacity = interpolate(
    frame,
    [0, 10, scene.durationInFrames - 10, scene.durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const imgScale = interpolate(frame, [0, scene.durationInFrames], [1.0, 1.12], {
    extrapolateRight: 'clamp',
  });

  const words = scene.caption.split(' ');
  const activeIdx = Math.floor(
    interpolate(frame, [8, scene.durationInFrames - 20], [0, words.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a', opacity }}>
      <Audio src={staticFile(scene.audioPath)} />

      {/* Full-bleed 9:16 Cartoon Illustration */}
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        <Img
          src={staticFile(scene.imagePath)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${imgScale})`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.05) 35%, rgba(15,23,42,0.88) 100%)',
          }}
        />
      </AbsoluteFill>

      {/* Top Bold Headline */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 48,
          right: 48,
          textAlign: 'center',
          transform: `scale(${Math.max(0.85, entrance)})`,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: scene.accentColor,
            color: '#090d16',
            padding: '12px 28px',
            borderRadius: 14,
            fontSize: 42,
            fontWeight: 900,
            letterSpacing: -0.5,
            boxShadow: '0 10px 28px rgba(0,0,0,0.55)',
          }}
        >
          {scene.headline}
        </div>
      </div>

      {/* Bottom Word-by-Word Highlighted Captions */}
      <div
        style={{
          position: 'absolute',
          bottom: 140,
          left: 44,
          right: 44,
          display: 'flex',
          justifyContent: 'center',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(9, 13, 22, 0.86)',
            border: `2px solid ${scene.accentColor}`,
            borderRadius: 20,
            padding: '24px 30px',
            textAlign: 'center',
            lineHeight: 1.4,
            boxShadow: '0 14px 36px rgba(0,0,0,0.7)',
          }}
        >
          {words.map((w, i) => {
            const isCurrent = i === activeIdx;
            const isSpoken = i < activeIdx;
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  marginRight: 10,
                  fontSize: 40,
                  fontWeight: 900,
                  color: isCurrent
                    ? scene.accentColor
                    : isSpoken
                      ? '#ffffff'
                      : '#94a3b8',
                  transform: isCurrent ? 'scale(1.08)' : 'scale(1)',
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const QuillShort: React.FC = () => {
  let start = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      {QUILL_SHORT_SCENES.map((scene) => {
        const from = start;
        start += scene.durationInFrames;
        return (
          <Sequence
            key={scene.id}
            from={from}
            durationInFrames={scene.durationInFrames}
          >
            <ShortSceneView scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
