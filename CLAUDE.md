# CLAUDE.md

Guidance for working in this repository.

## Project

**Nora Selva** — a single-page portfolio site for a (fictional) editorial &
portrait photographer. Bold editorial typography, near-monochrome palette with a
sage accent, and a motion-heavy, image-led layout.

All copy and the persona are fictional, written for this project. Photos are
Unsplash URLs rendered black & white via a CSS `grayscale` filter.

## Stack

- **Next.js (App Router) + TypeScript** — static single page (`app/page.tsx`).
- **Tailwind CSS v4** — CSS-first config via `@theme` in `app/globals.css`.
- **Framer Motion** — all animation (spotlight mask, marquees, scroll-driven
  gallery, scroll-spy nav).
- **Lenis** — smooth scrolling + section snap (desktop only).
- **lucide-react** — the mobile menu icons only.

## Layout

```
app/
  layout.tsx      # fonts (next/font), <SmoothScroll>, <SpotlightProvider>, <Header>
  page.tsx        # mounts the 8 sections in order
  globals.css     # @theme tokens + .font-heading / .font-body helpers
components/
  layout/   smooth-scroll.tsx · header.tsx
  ui/       marquee.tsx · spotlight-reveal.tsx · spotlight-context.tsx · placeholder-image.tsx
  sections/ hero · about · services · testimonial · approach · work · contact · footer
lib/
  content.ts      # ALL copy + image URLs (single source of truth)
  hooks.ts        # useIsMobile, useCenteredActive, useActiveSection
  lenis.ts        # module store sharing the Lenis instance with the nav
  utils.ts        # cn()
```

## Conventions & gotchas

- **All content lives in `lib/content.ts`.** Sections are presentational and read
  from it. To change text/images, edit that file only — don't hardcode strings in
  components. (One exception: `services.tsx` hardcodes its hover bg colors as
  `rgba(...)` inside the Framer variants, because Framer animates raw color values,
  not Tailwind tokens — update those if the palette changes.)
- **Design tokens** are Tailwind `@theme` vars in `globals.css`:
  `--color-paper` (off-white bg), `--color-ink` (near-black text),
  `--color-brand` (sage accent), `--color-line` (placeholders/borders). Used as
  `bg-paper`, `text-ink`, `bg-brand`, etc.
- **Fonts (Tailwind v4 + next/font gotcha):** reference the `next/font` CSS vars
  **directly** inside the `font-family` of `.font-heading` / `.font-body` in
  `globals.css`. Do not route them through an intermediate `@theme`/`:root` var or
  the webfont silently falls back. Heading = BenchNine, body/meta = Saira Semi
  Condensed (free Google substitutes).
- **Spotlight ("lupa"):** `SpotlightProvider` tracks the cursor at the **window
  level** via `mousemove` (not `pointermove` — it didn't fire reliably in Chrome
  here) and exposes spring-smoothed coords + radius + `active` via context. The
  hero accent layer punches a hole at the cursor; the header and hero text render
  a duplicate **white** layer masked to the same circle (white inside, black
  outside). Radius is 400px desktop, 2/3 of that on mobile.
- **Scroll snap is desktop-only** (`min-width: 1024px`), implemented with the
  Lenis Snap addon in `smooth-scroll.tsx` over elements with `.snap-section`.
  Plain CSS scroll-snap does not work with Lenis.
- **Footer reveal:** on desktop the footer is `fixed` behind the content (which
  has `mb-[44vh]`), so scrolling uncovers it. On mobile it's a normal in-flow
  block.
- **Mobile "hover" states:** sections with hover-highlight cards (services,
  approach) use `useCenteredActive` to activate the card nearest the viewport
  center on scroll, since there's no hover on touch.
- **Section ids** (`home`, `about`, `services`, `testimonials`, `why-us`,
  `projects`, `contact`) drive the nav scroll-spy. The nav only lists a subset.

## Commands

```bash
npm run dev      # http://localhost:3000
npm run build    # type-check + production build
npm run lint
```

If the dev server serves stale chunks after large edits (provider/context
changes), restart it: stop the process, `rm -rf .next`, `npm run dev`. A browser
hard refresh alone won't fix a stale Turbopack module graph.
