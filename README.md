# STATLE

**Seven stats. One daily challenge. How close can you get?**

STATLE is a daily numerical-estimation game with a retro 8-bit arcade identity. Every day, players answer seven niche statistical questions. Each answer earns up to 1,000 points based on how close the estimate is to the verified answer, for a daily maximum of 7,000 points.

## Product principles

- One shared daily set of seven questions for everyone.
- Fast, satisfying numeric guessing with clear units and useful feedback.
- Transparent answer reveals: show the verified answer, explanation, reference period and source.
- Free daily play; optional STATLE Pro subscription at a planned €2.99/month for unlimited practice and category-specific modes.
- Accessible controls, reduced-motion support and mute/volume controls.
- No ads interrupting a question or its answer reveal.

## Planned experience

1. **Daily challenge** — seven questions, one attempt per question (final attempt policy to be confirmed).
2. **Scoring** — 0–1,000 points per question; 7,000 points maximum.
3. **Reveal** — an arcade-style graph/mountain animation communicates the guess and distance from the answer.
4. **Practice** — unlimited practice and focused category modes for Pro members.
5. **Progress** — streaks, category accuracy, personal bests and daily rankings.
6. **Sharing** — spoiler-free score cards.

## Tech direction

- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase (planned): authentication, Postgres, leaderboards and daily question data
- Stripe (planned): Pro subscriptions and billing portal
- Vercel: hosting and deployment
- Vitest / Testing Library: scoring and application tests

This repository begins as a product, design and asset scaffold. Integrations are intentionally not wired until credentials, policies and production requirements are configured.

## Repository map

- `docs/` — product brief, scoring, question editorial standards, asset guide and deployment notes
- `public/assets/` — brand, backgrounds, sprites, UI icons, badges and audio
- `src/app/` — application routes and API route placeholders
- `src/components/` — reusable game, animation, audio, layout and UI components
- `src/features/` — question, scoring, daily challenge, subscription and achievement domains
- `src/data/` — category definitions and clearly labelled sample question data
- `supabase/` — planned schema migrations, seed data and edge functions
- `tests/` — scoring and game behavior tests

## Quick start (once the app scaffold is implemented)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

See [.env.example](.env.example). Never commit real secrets. Configure Supabase and Stripe values only in local environment files or deployment secrets.

## Content quality bar

Every published question must have:
- one unambiguous numeric answer and unit;
- a clearly defined population, geography and reference period;
- a primary or reputable source URL and retrieval/publication date;
- a short explanation of what is being measured;
- editorial verification and a review status.

Do not ship placeholder sample values as factual daily answers.

## Status

**Playable front-end MVP committed.** The daily game flow, seven-question demo set, client-side scoring, answer reveals, source links and results screen are implemented. Accounts, persistent scores, editorial question delivery, real daily rotation, audio playback, payments and leaderboards are not connected yet. See [docs/ROADMAP.md](docs/ROADMAP.md) for milestones.

## License

All rights reserved unless a license is added. Do not assume placeholder brand or asset files grant permission to reuse third-party material.
