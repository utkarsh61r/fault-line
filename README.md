# Faultline

A landing page for a fictional product: an API contract-drift monitor that
flags breaking response-shape changes before they reach production.

## Stack

- **Next.js 14 (App Router) + TypeScript** — file-based routing, React Server
  Components by default, `next/font` for zero-layout-shift self-hosted
  Google Fonts.
- **Tailwind CSS** — the whole design-token system (colors, fonts) lives in
  `tailwind.config.js`, so every component pulls from one source of truth
  instead of hardcoded hex values.
- **Framer Motion** — used for every *component-level* animation: page-load
  stagger in the hero, scroll-triggered reveals (`components/Reveal.tsx`),
  the mobile nav open/close, card hover lifts, and the integrations marquee.
  Framer Motion's declarative variants are a natural fit for React state
  (`whileInView`, `whileHover`, `AnimatePresence` for mount/unmount).
- **GSAP** — used for exactly one thing: the seismograph waveform in the hero
  (`components/Seismograph.tsx`). That animation isn't a one-shot transition;
  it's a perpetual, imperative loop over 48 SVG point coordinates, interrupted
  on a timer by a sequenced "drift" event (spike in → hold → spike out, in
  sync with two label tags swapping). GSAP's timelines, `repeat`/`repeatDelay`,
  and `onUpdate` ticker are a better fit for that kind of continuous,
  imperatively-computed animation than Framer Motion's variant model — so the
  two libraries are doing genuinely different jobs, not overlapping.
- **No Three.js / R3F** — deliberately left out. The brand's visual language
  is 2D and signal-based (line charts, JSON diffs), not spatial. Reaching for
  3D here would be an effect without a reason, which was explicitly on the
  "don't" list.

## Structure

```
app/
  layout.tsx      → fonts (next/font/google) + metadata
  page.tsx        → composes all sections
  globals.css     → Tailwind layers + a couple of small component classes
components/
  Nav.tsx         → sticky header, animated mobile menu
  Hero.tsx        → staggered entrance + <Seismograph />
  Seismograph.tsx → the signature GSAP animation (see above)
  IncidentLog.tsx → "problem" section, incident-log framing
  ProductDemo.tsx → diff card with a staggered line reveal
  HowItWorks.tsx  → the one legitimately-numbered 3-step sequence
  Features.tsx    → 6-item grid with hover micro-interactions
  Integrations.tsx→ infinite marquee (Framer Motion `animate` loop)
  Testimonial.tsx
  Pricing.tsx     → 3 plans, featured plan highlighted
  CTA.tsx
  Footer.tsx
  Reveal.tsx      → shared scroll-reveal wrapper (one easing curve, reused)
```

Every animated component is a small, single-purpose file — no single giant
page file, no shared "god" component.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
```

To build for production:

```bash
npm run build
npm start
```

## Notes

- All copy (company name, testimonial, pricing) is placeholder content
  written for this concept — not a real product or real people.
- Respects `prefers-reduced-motion`: the seismograph freezes to a flat calm
  line and Framer Motion transitions are skipped where the OS setting is on.
- Fully responsive: mobile nav collapses under `md`, grids stack to a single
  column under `md`, and the hero/CTA type scale uses `clamp`-equivalent
  Tailwind breakpoints throughout.
