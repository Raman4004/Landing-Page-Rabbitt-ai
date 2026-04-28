# Rabbitt AI Voice Bots

Marketing and product website for Rabbitt AI Voice Bots, built with React and Vite.

## Tech Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 4

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build production assets:

```bash
npm run build
```

## Quality Gates

Run each gate individually:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Run all gates together:

```bash
npm run check
```

## Project Standards

- Do not commit generated output from `dist/`.
- Keep commits focused and small.
- Update `guidelines/Guidelines.md` when team policy changes.

## Deployment Notes

- `npm run build` outputs deployable assets into `dist/`.
- CI runs lint, typecheck, test, and build before merge.
