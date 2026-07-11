# Feature Spec: V2 Visual Refresh

## Status

Not Started

## Overview

Replace the MVP's default-Tailwind look (neutral-900/white cards, no type
hierarchy, indigo-50 used once) with a small, cohesive token system that
matches the product's intended "warm, focused writing desk" identity from
`context/project-overview.md`. This is a token-level and class-level pass —
no new dependencies, no new components, no rewritten pages.

## Problem

* `src/app/globals.css` only defines `--background`/`--foreground`; every
  other color is an ungoverned Tailwind neutral/indigo utility applied
  ad hoc per file.
* Both headings and body text use Geist Sans, so there's no visual hierarchy
  between a page title and a paragraph.
* No shared shadow/radius scale — `rounded-xl`, `rounded-2xl`, `shadow-sm`
  are mixed without a system.
* No motion anywhere — task load, submit, and feedback reveal all snap
  instantly, which reads as unfinished.
* The result is functionally correct but visually generic — indistinguishable
  from an unstyled scaffold, which undersells the product for portfolio use.

## Goal

The same four pages and four components look and feel like a considered,
cozy, editorial writing app — via CSS custom properties, one added display
font, and small transitions — without touching any data flow, route, or
component API.

## Requirements

* Extend `src/app/globals.css` with a real token set (light + dark):
  `--color-bg`, `--color-surface`, `--color-ink`, `--color-muted`,
  `--color-accent`, `--color-accent-foreground`, `--color-border`,
  `--radius-card`, `--shadow-card` — wired through `@theme inline` the same
  way `--background`/`--foreground` already are.
* Add one display/serif Google Font via `next/font/google` in
  `src/app/layout.tsx` (e.g. Cormorant Garamond or Libre Baskerville),
  exposed as a `--font-display` CSS variable alongside the existing
  `--font-geist-sans`/`--font-geist-mono`. Keep Geist Sans for body/UI text —
  drafting must stay highly readable.
* Apply `--font-display` only to page-level `<h1>`/`<h2>` headings across the
  four pages; leave body copy, buttons, and form fields on the sans font.
* Replace hardcoded `neutral-*`/`indigo-*`/`orange-*`/`amber-*`/`emerald-*`
  utility colors in the touched files with the new tokens where they serve
  the same semantic role (background, surface, border, accent). Status
  colors in `StoryStateView.tsx` (open/resolved/dormant) may keep distinct
  hues but should route through tokens, not raw Tailwind palette classes.
* Add 2-3 CSS transitions using only `transform`/`opacity`, 150-250ms,
  respecting `prefers-reduced-motion`:
  * Task card entrance on `/write`.
  * Submit button loading/disabled state transition.
  * Feedback panel reveal after submit.
* Preserve every existing component prop/API — this is a styling-only pass.

## Out Of Scope

* Any new npm dependency (no shadcn, no animation library, no icon library).
* New components, new routes, or restructured layouts.
* Changing `src/lib/llm/*`, `src/lib/storyBible.ts`, `prisma/*`, or any API
  route.
* A full design system doc or Storybook.
* Illustration, imagery, or custom iconography (emoji `🔥` in
  `StreakBadge.tsx` can stay for now — icon library work is out of scope).
* Redesigning information architecture or page structure.

## UX Notes

* Keep contrast AA-compliant (4.5:1 body text) in both the new light (cream)
  and existing dark palette — verify independently, don't assume dark mode
  "just works" by inverting light values.
* Motion must respect `prefers-reduced-motion: reduce` — no animation should
  be required to understand app state.
* Loading and error states (already present in `write/page.tsx`,
  `onboarding/page.tsx`) keep their current text/logic; only their visual
  treatment changes.
* Do not rely on color alone for thread status in `StoryStateView.tsx` — text
  labels already exist, keep them.

## Technical Notes

Exact files to touch (all pre-existing, confirmed by repo inspection):

* `src/app/globals.css` — token definitions, `@theme inline` wiring, base
  transition utilities.
* `src/app/layout.tsx` — add display font import/variable.
* `src/app/page.tsx`
* `src/app/onboarding/page.tsx`
* `src/app/write/page.tsx`
* `src/app/story/page.tsx`
* `src/components/TaskCard.tsx`
* `src/components/Editor.tsx`
* `src/components/StreakBadge.tsx`
* `src/components/StoryStateView.tsx`

Do not touch: `src/lib/llm/*`, `src/lib/storyBible.ts`, `prisma/*`, any
`src/app/api/*` route, `src/generated/prisma/*`.

Implementation notes:

* Read `src/app/globals.css` and `src/app/layout.tsx` fully before editing —
  match the existing `@theme inline` Tailwind v4 pattern exactly.
* Prefer adding/renaming Tailwind arbitrary-value-free token classes over
  inline styles.
* If the display font import would require a new package, stop and confirm —
  `next/font/google` fonts are fetched by the Next.js build, not npm
  installed, so this should not add a dependency, but verify against the
  Next.js 16 docs in `node_modules/next/dist/docs/` per `AGENTS.md` since API
  shape may differ from training data.

## Acceptance Criteria

* All four routes (`/`, `/onboarding`, `/write`, `/story`) render with the
  new token palette in both light and dark mode.
* Headings visibly use the display font; body/UI text stays on Geist Sans.
* No raw `indigo-*`/stray `neutral-*` color utilities remain in the touched
  files where a token applies.
* Task card, submit button, and feedback panel show smooth (150-250ms)
  transitions that respect reduced-motion.
* No component prop signatures changed.
* `npm run build` passes.
* `npm run lint` passes.
* `CHANGELOG.md` updated under `## [Unreleased]`.

## Verification

Manual QA:

* Load `/` in light and dark OS mode; confirm palette and heading font.
* Walk onboarding → write → submit → feedback and confirm transitions feel
  smooth, not jarring, and no layout jump occurs.
* Visit `/story` and confirm status badges remain legible without relying on
  color alone.
* Enable OS-level reduced motion and confirm transitions are skipped/instant.
* Check mobile (375px), tablet, and desktop widths.
* Tab through interactive elements and confirm focus states remain visible
  against the new palette.

Commands to run:

* `npm run lint`
* `npm run build`

## References

* `context/project-overview.md` (Design System section)
* `src/app/globals.css`
* `src/app/layout.tsx`

## Suggested Branch

`feature/v2-visual-refresh`

## Suggested Commit

`feat: apply v2 visual refresh tokens and micro-motion`
