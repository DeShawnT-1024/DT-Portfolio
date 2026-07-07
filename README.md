# DeShawn Taylor — Interactive Portfolio

A personal portfolio built around one idea: scrolling the page feels like taking
a lap around an Atlanta skate rink. A single line draws itself down the page as
you scroll, a glowing puck rides its leading edge, and each section is a waypoint
on the lap (Drop In, The Line Up, The Spot, Cool Down, and more).

## Tech

- **Vite + React + TypeScript**
- **Tailwind CSS** driven by a custom design-token palette (see `src/index.css`)
- **Framer Motion** for the scroll-linked line draw and section reveals
- Fully responsive, keyboard accessible, and respects `prefers-reduced-motion`

## Run it

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Editing the site

**You do not need to touch the code to update your content.** Read
[`EDITING.md`](./EDITING.md) — it explains, in plain language, exactly where to
change your words, colors, fonts, resume, and more.

Quick map:

- `src/content.ts` — every word on the site
- `src/index.css` — every color and font (the `:root` block at the top)
- `public/resume.pdf` — replace this with your real resume
- `src/App.tsx` — the order of the sections

## Project layout

```
src/
  content.ts            All text content (edit this to change wording)
  index.css             Design tokens: colors, fonts, base styles
  App.tsx               Page assembly + section order
  components/
    RinkLine.tsx        The signature scroll-drawn line + puck + waypoints
    LapHUD.tsx          Fixed top nav + lap-progress bar + mobile menu
    Section.tsx         Reusable section shell + signage header
    Reveal.tsx          Scroll-in animation wrapper (respects reduced motion)
    LinkButton.tsx, Tag.tsx, Backlights.tsx, icons.tsx
  sections/             One file per section of the lap
  hooks/                Reduced-motion + active-section helpers
public/
  resume.pdf            Placeholder resume (replace with the real one)
  favicon.svg
```

## Deploy

Push to GitHub, import the repo at [vercel.com](https://vercel.com), and deploy.
Vercel auto-detects Vite. Every push then redeploys automatically. Full steps
are in `EDITING.md`.

## The design brief

The original concept, tokens, content, and rules live in
[`CLAUDE.md`](./CLAUDE.md).
