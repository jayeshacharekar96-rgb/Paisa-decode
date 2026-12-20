import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface CaptionSegment {
  startSec: number;
  endSec: number;
  text: string;
}

const CAPTION_SEGMENTS: CaptionSegment[] = [
  {
    startSec: 0,
    endSec: 3,
    text: "Two friends. Same age. Same salary. One retired rich. One didn't. Here's why.",
  },
  {
    startSec: 3,
    endSec: 12,
    text: "At 25, Mike and Sam both got a $200 monthly raise. Mike thought, 'Nice, I deserve a treat.' Sam thought, 'Let me invest this.'",
  },
  {
    startSec: 12,
    endSec: 22,
    text: 'Mike spent it on small things. Coffee. Takeout. Subscriptions. It felt harmless.',
  },
  {
    startSec: 22,
    endSec: 34,
    text: 'Sam put $200 every month into an S&P 500 index fund. Boring. Quiet. Automatic.',
  },
  {
    startSec: 34,
    endSec: 45,
    text: "At 65, Mike had spent about $96,000 on stuff he can't remember. Sam's account? Over $500,000, assuming a historical average return of around 7 to 10 percent.",
  },
  {
    startSec: 45,
    endSec: 50,
    text: 'Sam still drinks coffee. He just paid himself first. Follow for more money tips.',
  },
];

const WORDS_PER_CHUNK = 5;

export const CaptionsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeSegment = CAPTION_SEGMENTS.find(
    (seg) => currentSec >= seg.startSec && currentSec < seg.endSec
  );

  if (!activeSegment) {
    return null;
  }

  const words = activeSegment.text.split(/\s+/).filter(Boolean);
  const segDuration = activeSegment.endSec - activeSegment.startSec;
  const secPerWord = segDuration / words.length;
  const elapsedInSeg = currentSec - activeSegment.startSec;
  const activeWordIndex = Math.min(
    words.length - 1,
    Math.max(0, Math.floor(elapsedInSeg / secPerWord))
  );

  const chunkIndex = Math.floor(activeWordIndex / WORDS_PER_CHUNK);
  const chunkStart = chunkIndex * WORDS_PER_CHUNK;
  const chunkWords = words.slice(chunkStart, chunkStart + WORDS_PER_CHUNK);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 320, // Shorts safe area: avoid bottom 300px
        left: 48,
        right: 160, // Shorts safe area: avoid right-side UI icons
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '10px 16px',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {chunkWords.map((word, idx) => {
        const globalIdx = chunkStart + idx;
        const wordStartFrame = (activeSegment.startSec + globalIdx * secPerWord) * fps;
        const isSpoken = globalIdx <= activeWordIndex;
        const isCurrent = globalIdx === activeWordIndex;

        const pop = spring({
          frame: frame - wordStartFrame,
          fps,
          config: { damping: 12, stiffness: 200 },
        });

        const scale = isCurrent ? 1.08 + pop * 0.04 : isSpoken ? 1 : 0.92;

        return (
          <span
            key={`${chunkIndex}-${idx}`}
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: isCurrent ? '#FFE082' : '#FFFFFF',
              WebkitTextStroke: '3px #000000',
              paintOrder: 'stroke fill',
              textShadow: '0 4px 10px rgba(0, 0, 0, 0.75)',
              transform: `scale(${scale})`,
              opacity: isSpoken ? 1 : 0.35,
              lineHeight: 1.15,
              display: 'inline-block',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
