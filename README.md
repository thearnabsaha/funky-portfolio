# Funky Portfolio

Arnab Saha's portfolio: a 90s skate-zine site where a skater rides the scrollbar.

**Credit:** design, skater, deck art and engine by Raghav Goel ([raghavgoel.in](https://www.raghavgoel.in/), code MIT, see LICENSE), used with permission. All content is Arnab Saha's.

## Stack
Next.js 16 App Router, static export (`output: "export"`), React 19 + React Compiler, TypeScript strict, CSS Modules, Lenis. Fonts via next/font (Bowlby One, Archivo, IBM Plex Mono, Permanent Marker).

## Commands
`npm ci`, `npm run dev`, `npm run build` (writes `out/`), `npm run check`.

## Design rules
- Content lives in `src/config` (site.ts, content/*, sections.ts). Components stay content-free.
- Tokens only: `config/theme.ts`, `config/motion.ts`, `styles/globals.css` stay untouched for pixel parity.
- No Tailwind, GSAP or Framer Motion. Every graphic is SVG or CSS.
- No horizontal overflow at 390px; hover-only effects go under `@media (hover:hover)`; honour reduced motion.
- Env: `NEXT_PUBLIC_SITE_URL`, optional `NEXT_PUBLIC_WEB3FORMS_KEY` (without it the form opens the visitor's mail app).
