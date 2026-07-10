# Frostworks

An ice cream company site built with Next.js (App Router), TypeScript, and Tailwind CSS. Includes an interactive "build your own" game: pick up to 3 flavors, choose a cone or cup, and pull the machine's handle to serve it.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

- `app/page.tsx` — homepage: hero, flavor lineup, and the game section
- `app/layout.tsx` — root layout, fonts (Fredoka + Manrope), metadata
- `components/IceCreamMachine.tsx` — the interactive game (flavor + vessel selection, lever, serve animation)
- `components/FlavorCard.tsx` — a single selectable flavor button
- `components/VesselToggle.tsx` — cone / cup switch
- `lib/flavors.ts` — flavor data (name, tagline, color) — edit this to add or change flavors

## Customizing

- Add a flavor: add an entry to `flavors` in `lib/flavors.ts` with an `id`, `name`, `tagline`, and `color` (hex).
- Change the flavor cap: edit `MAX_FLAVORS` in `lib/flavors.ts`.
- Colors and fonts: see `tailwind.config.ts` (custom `steel` and `flavor` palettes) and `app/layout.tsx` (Google Fonts).
