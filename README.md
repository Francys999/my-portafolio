# FRANCYS — portfolio

Personal portfolio built around one idea: **I build things.**

Software, AI, vibecoding, music and sport presented as one person with several
outputs — not as separate departments.

```bash
npm run dev
```

Then open http://localhost:3000

---

## Before you deploy

Everything below is a placeholder. Nothing in this repo invents a fact about
you — where information was missing, the interface renders an explicit empty
state (`[ add link ]`, `Template — replace`) so an unfinished field is obvious
to you and never a dead link to a visitor.

| What                    | Where                          |
| ----------------------- | ------------------------------ |
| Email, GitHub, LinkedIn, Instagram | `src/data/site.ts` → `socials` |
| Spotify / YouTube / SoundCloud     | `src/data/site.ts` → `musicLinks` |
| Production domain       | `src/data/site.ts` → `site.url` |
| Surname (SEO metadata)  | `src/data/site.ts` → `site.legalName` |
| Projects                | `src/data/projects.ts`         |

## Adding a project

1. Open `src/data/projects.ts`.
2. Copy one of the two template entries.
3. Set `template: false`, give it a unique `slug`, and fill in the fields.
4. Delete one entry from `reservedSlots` so the empty-state grid stays balanced.

It appears in the Work index and gets its own case-study page at
`/work/<slug>` automatically — no component changes, no route to register.
Delete the two `template: true` entries once you have real work.

## Content lives in data, not components

```
src/data/
  site.ts        identity, navigation, contact links, microcopy
  about.ts       the About narrative and spec sheet
  vibecoding.ts  thesis, the loop, principles, the "not this / this" contrast
  projects.ts    the Work index and every case study
  sport.ts       Sport × Technology — framed as intent, not track record
  creative.ts    Francys Ninee
  stack.ts       capabilities grouped by purpose
```

Editing copy should never mean editing a component.

## Design system

One void, one accent, two typefaces. Tokens live at the top of
`src/app/globals.css`:

- **Ink** `#000000` — the page is genuinely black, not dark grey
- **Bone** `#e9e7e2` / **Ash** `#8a8781` / **Dust** `#78746b` — three readable
  text tiers, the lowest set at the AA contrast threshold on black
- **Signal** `#4a78e8` — the only chroma on the site. Used to mark what
  matters, never as decoration. It is a navy hue raised in luminance until it
  clears AA on black: a true marine blue reads at ~2:1 there and disappears at
  label sizes
- **Navy** `#14294f` — the actual deep marine tone, used where it sits behind
  light type (text selection) and its depth is visible
- **Archivo** for the voice, **JetBrains Mono** for the machine

## Architecture

```
src/
  app/          routes, metadata, OG image, sitemap, robots
  components/
    layout/     frame, nav, footer, scroll meter
    sections/   the eight chapters of the page
    system/     cursor, grain, reveal engine
    ui/         Section, Reveal, LinkRow, Marquee, Clock
  data/         all content
  lib/          fonts, helpers
```

## Motion

Scroll reveals are pure CSS driven by a **single** `IntersectionObserver`
(`src/components/system/RevealEngine.tsx`), so sections stay Server Components
and no JavaScript ships per animated element. `motion` is used only where
physics genuinely help: the cursor spring and the mobile menu.

`prefers-reduced-motion` disables all of it — including the grain drift, the
marquee and the hero canvas — and the custom cursor hands control back to the
system cursor.

Above-the-fold entrances use CSS animations rather than the observer, so the
first screen never waits on JavaScript to paint.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion

Every route is statically prerendered.

```bash
npm run build   # production build
npm run lint    # eslint
```
