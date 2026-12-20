import React, { useMemo } from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS } from '../data/scenes';

interface CaptionBarProps {
  voiceover: string;
  durationFrames: number;
}

const splitIntoChunks = (text: string, wordsPerChunk = 9): string[] => {
  const words = text.trim().split(/\s+/);
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += wordsPerChunk) {
    chunks.push(words.slice(i, i + wordsPerChunk).join(' '));
  }
  return chunks;
};

export const CaptionBar: React.FC<CaptionBarProps> = ({
  voiceover,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chunks = useMemo(() => splitIntoChunks(voiceover, 9), [voiceover]);
  const framesPerChunk = Math.max(1, durationFrames / chunks.length);
  const currentIndex = Math.min(
    chunks.length - 1,
    Math.floor(frame / framesPerChunk)
  );
  const chunkFrame = frame - currentIndex * framesPerChunk;

  const pop = spring({
    frame: chunkFrame,
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  const opacity = interpolate(pop, [0, 1], [0.2, 1]);
  const translateY = interpolate(pop, [0, 1], [10, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 44,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 120px',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(15, 23, 42, 0.88)',
          border: `2px solid ${COLORS.cardBorder}`,
          borderRadius: 18,
          padding: '16px 34px',
          boxShadow: '0 14px 35px rgba(0, 0, 0, 0.45)',
          transform: `translateY(${translateY}px)`,
          opacity,
          maxWidth: 1400,
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            fontSize: 34,
            fontWeight: 800,
            lineHeight: 1.32,
            color: COLORS.white,
            letterSpacing: '-0.01em',
            textShadow: '0 2px 8px rgba(0,0,0,0.6)',
          }}
        >
          {chunks[currentIndex]}
        </span>
      </div>
    </div>
  );
};
