# How Americans Actually Save & Invest Without Feeling Broke

A 1920×1080, 30fps Remotion (React + TypeScript) YouTube explainer video project.

## Install

```bash
pnpm install
```

## Preview in Remotion Studio

```bash
pnpm dev
```

## Optional Voiceover

Place your voiceover audio at `public/voiceover.mp3`. If the file is not present, the composition renders silently without errors.

## Render Commands

- **15-second draft (frames 0–450):**

```bash
npx remotion render src/index.ts FinanceExplainer out/draft.mp4 --frames=0-450
```

- **Full video (9m30s / 17,100 frames):**

```bash
npx remotion render src/index.ts FinanceExplainer out/final.mp4
```
