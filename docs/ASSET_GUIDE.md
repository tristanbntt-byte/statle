# Asset guide and inventory

Use original, commissioned or properly licensed assets only. Keep source files (SVG/PSD/AI/Aseprite/Blender) alongside optimized exports where practical. Record creator, license, source and attribution in `public/assets/ASSET_CREDITS.md`.

## Brand
- `public/assets/brand/logo.svg` — primary wordmark
- `public/assets/brand/mark.svg` — compact icon
- `public/favicon.ico`, `public/icon-192.png`, `public/icon-512.png`
- `public/og/statle-social.png` — social preview, ideally 1200×630

## Visual world
- `public/assets/backgrounds/arcade-grid.svg`
- `public/assets/backgrounds/pixel-landscape.svg`
- `public/assets/sprites/player/` — optional avatar sprite sheets
- `public/assets/sprites/mountain/` — answer reveal landscape
- `public/assets/sprites/graph/` — graph markers, bars and particles
- `public/assets/icons/` — category, navigation and status icons
- `public/assets/badges/` — streaks, medals and achievements

## Motion and audio
- `public/assets/animations/` — Lottie or sprite sequences
- `public/assets/audio/music/` — optional looping menu music
- `public/assets/audio/sfx/` — reveal, success, miss and reward sounds
- `public/assets/audio/ui/` — subtle navigation and button feedback

## Delivery requirements
- Provide SVG or 2× raster exports for scalable UI artwork.
- Optimize raster images (WebP/AVIF where supported).
- Keep sprite sheets documented with frame dimensions and frame order.
- Audio must be short, compressed and user-controllable; default to respectful volume and provide mute.
- Respect reduced-motion preferences; never make animation necessary to understand a score.
- Include alt text for meaningful images; mark decorative imagery appropriately.
