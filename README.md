# Motion Portfolio — Mahmoud Osama

A motion-graphics portfolio for **Mahmoud Osama, Full-Stack Developer (MERN stack)**
based in Cairo, Egypt. The site plays like a motion-graphics video: a cinematic
intro sequence, then the page scrolls like video scenes — each section is a scene
with its own number, animated in with GSAP as you scroll.

## The concept

- **Intro sequence** — on load, the name animates in letter by letter over a
  progress bar, then the curtain lifts into the hero. (Skipped entirely when
  `prefers-reduced-motion` is on.)
- **Video-player chrome** — a thin red scroll-progress bar at the top, a live
  scene indicator (`01 · Intro` … `06 · Contact`) and a scroll percentage, like
  a video timeline.
- **Scroll-driven scenes** — hero title sequence with parallax portrait,
  a skills marquee, cinematic project cards, an experience timeline whose rail
  draws itself as you scroll, service frames, and a single contact section.
- **Never traps scrolling** — nothing is pinned on mobile; every scene scrolls
  past with a normal swipe.
- **Reduced motion respected** — with `prefers-reduced-motion`, all animation
  is skipped and every piece of content is visible by default.

## Content

Everything on the site is real: the 8 featured projects and their live URLs
come from the original portfolio, experience and education come from Mahmoud's
CV. No invented testimonials, clients, stats or prices.

## Images

This repo is **text-only** on purpose (so it can be pushed with the GitHub
connector, which cannot push binaries). All images are loaded from the original
portfolio repo via `raw.githubusercontent.com` URLs — see `src/data.ts`.

## Run it

```bash
npm install
npm run dev     # local dev server
npm run build   # production build -> dist/
npm run preview # preview the production build
```

## Deploy on Vercel

1. Import the `motion-portfolio` repo in Vercel.
2. Framework preset: **Vite**.
3. Build command: `npm run build` — output directory: `dist`.
4. Deploy. No environment variables are needed.

## Stack

Vite + React 19 + TypeScript + Tailwind CSS v4 + GSAP (ScrollTrigger).
