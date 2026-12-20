export type CharacterExpression = 'neutral' | 'worried' | 'happy' | 'pointing';

export type SceneVisualKey =
  | 'hook'
  | 'fix-leak'
  | 'trending'
  | 'weekly-rule'
  | 'outro';

export interface SceneData {
  id: string;
  title: string;
  startSec: number;
  durationSec: number;
  startFrame: number;
  durationFrames: number;
  visualKey: SceneVisualKey;
  expression: CharacterExpression;
  voiceover: string;
  bullets: string[];
  disclaimer?: string;
}

export const FPS = 30;

export const COLORS = {
  bgSlate: '#0F172A',
  bgCharcoal: '#111827',
  gold: '#F59E0B',
  emerald: '#10B981',
  coral: '#F87171',
  white: '#F8FAFC',
  muted: '#94A3B8',
  cardBg: 'rgba(30, 41, 59, 0.82)',
  cardBorder: 'rgba(148, 163, 184, 0.22)',
} as const;

export const SCENES: SceneData[] = [
  {
    id: 'scene-1-hook',
    title: 'The Routing Problem',
    startSec: 0,
    durationSec: 45,
    startFrame: 0,
    durationFrames: 45 * FPS,
    visualKey: 'hook',
    expression: 'worried',
    voiceover:
      "Most people in the U.S. don’t have a money problem—they have a routing problem. Your paycheck hits, bills autopay, and whatever is left quietly disappears into subscriptions, takeout, and low-interest checking accounts. Today, I’m breaking down the exact save-and-invest playbook Americans are actually using right now to build real breathing room—without living on rice and beans.",
    bullets: [
      'Bills Autopay',
      'Subscriptions & Takeout',
      'Idle Checking Account',
    ],
  },
  {
    id: 'scene-2-fix-leak',
    title: 'Fix the Leak First',
    startSec: 45,
    durationSec: 135,
    startFrame: 45 * FPS,
    durationFrames: 135 * FPS,
    visualKey: 'fix-leak',
    expression: 'neutral',
    voiceover:
      'Before you touch a single stock or ETF, plug the two biggest drains: high-APR credit card balances and idle cash. First, separate spending from reserves. A lot of U.S. viewers keep their emergency fund in a big-bank checking account earning practically nothing. Moving that 3-to-6-month buffer into an FDIC-insured high-yield savings account or money market fund—after checking current APYs and terms—keeps it liquid while fighting inflation. Second, audit recurring charges quarterly; cutting $150 a month is equivalent to earning a solid pre-tax return with zero market risk.',
    bullets: [
      'Kill High-APR Debt',
      '3–6 Month HYSA Buffer (check current APY)',
      'Quarterly Subscription Audit',
    ],
  },
  {
    id: 'scene-3-trending',
    title: "What's Trending in U.S. Saving & Investing",
    startSec: 180,
    durationSec: 210,
    startFrame: 180 * FPS,
    durationFrames: 210 * FPS,
    visualKey: 'trending',
    expression: 'happy',
    voiceover:
      'Once your baseline is steady, automation wins. In the U.S., the most durable wealth-building stack still centers on three buckets: First, employer match—if your 401(k) offers a match, capture it, because it’s an immediate return you can’t beat in the market. Second, tax-advantaged accounts—depending on your income and tax bracket today versus retirement, compare a Roth IRA or Traditional IRA, keeping annual IRS contribution limits in mind. Third, low-cost broad index funds—instead of chasing every viral ticker, dollar-cost averaging into broad U.S. equity index funds or ETFs keeps expense ratios tiny and removes emotional timing.',
    bullets: [
      '1. 401(k) Employer Match',
      '2. Roth / Traditional IRA (check IRS limits)',
      '3. Low-Cost Index ETFs (DCA)',
    ],
  },
  {
    id: 'scene-4-weekly-rule',
    title: 'The 3-Step Weekly Rule',
    startSec: 390,
    durationSec: 120,
    startFrame: 390 * FPS,
    durationFrames: 120 * FPS,
    visualKey: 'weekly-rule',
    expression: 'happy',
    voiceover:
      'Here’s the simplest way to execute: on payday, automate bills, emergency or HYSA transfer, and index contributions. Cap lifestyle creep by raising your savings rate by just 1% to 2% every time you get a raise. And remember—this is educational content, not personalized financial or tax advice.',
    bullets: [
      'Automate on Payday',
      'Step Up 1–2% Per Raise',
      'Zero Emotional Timing',
    ],
  },
  {
    id: 'scene-5-outro',
    title: 'Outro & Next Steps',
    startSec: 510,
    durationSec: 60,
    startFrame: 510 * FPS,
    durationFrames: 60 * FPS,
    visualKey: 'outro',
    expression: 'pointing',
    voiceover:
      'If you had to pick one habit to fix this week—high-yield cash, killing credit card interest, or automating index buys—drop it in the comments. Next, I’m comparing Roth IRA vs. taxable brokerage accounts for beginners, so subscribe if you want the math.',
    bullets: [
      'Comment your #1 habit',
      'Next: Roth IRA vs. Taxable Brokerage',
    ],
    disclaimer: 'Educational content only; not financial or tax advice.',
  },
];

export const TOTAL_DURATION_FRAMES = SCENES.reduce(
  (acc, scene) => acc + scene.durationFrames,
  0
);
