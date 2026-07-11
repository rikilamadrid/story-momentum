# Current Feature: V2 Visual Refresh

Use this file as the live tracker for what is active now. Keep it lean. When a
feature lands, summarize the completed work in `context/history.md` and move
this file forward to the next task.

Branch: `feature/v2-visual-refresh`.

## Status

In Progress

### Active scope

- Extend `src/app/globals.css` with a real token set (light + dark):
  `--color-bg`, `--color-surface`, `--color-ink`, `--color-muted`,
  `--color-accent`, `--color-accent-foreground`, `--color-border`,
  `--radius-card`, `--shadow-card`, wired through `@theme inline`.
- Add one display/serif Google Font (e.g. Cormorant Garamond or Libre
  Baskerville) via `next/font/google` in `src/app/layout.tsx`, exposed as
  `--font-display`; apply only to page-level `<h1>`/`<h2>` across the four
  pages. Keep Geist Sans for body/UI text.
- Replace hardcoded `neutral-*`/`indigo-*`/`orange-*`/`amber-*`/`emerald-*`
  utilities in the touched files with the new tokens; status colors in
  `StoryStateView.tsx` may keep distinct hues but should route through
  tokens.
- Add 2-3 CSS transitions (`transform`/`opacity`, 150-250ms, respecting
  `prefers-reduced-motion`): task card entrance on `/write`, submit button
  loading/disabled state, feedback panel reveal after submit.
- Preserve every existing component prop/API — styling-only pass, no new
  dependencies/components/routes.

### Definition of done

- All four routes (`/`, `/onboarding`, `/write`, `/story`) render the new
  token palette in both light and dark mode.
- Headings visibly use the display font; body/UI text stays on Geist Sans.
- No raw `indigo-*`/stray `neutral-*` utilities remain where a token
  applies.
- Task card, submit button, and feedback panel show smooth, reduced-motion
  aware transitions.
- No component prop signatures changed.
- `npm run build` passes.
- `npm run lint` passes.
- `CHANGELOG.md` updated under `## [Unreleased]`.
- `context/history.md` gets an entry once this lands.

---

## Up next

- `v2-02-story-progress-dashboard`
- `v2-03-character-trait-builder`
- `v2-04-micro-motion-feedback-states`
- `v2-05-multi-story-support`
- `v2-06-auth-byo-api-key` — user accounts + per-user private stories +
  bring-your-own Anthropic key. Spec at
  `context/features/v2-06-auth-byo-api-key.md`. Do this before sharing the
  live link widely (app currently has zero auth).

---

## Recently landed

- Deploy MVP to Production (`chore/v2-deploy-mvp`, 2026-07-10) — see
  `context/history.md` for details.

---

## Notes

- Full spec: `context/features/v2-01-visual-refresh.md`.
- Exact files to touch: `src/app/globals.css`, `src/app/layout.tsx`,
  `src/app/page.tsx`, `src/app/onboarding/page.tsx`, `src/app/write/page.tsx`,
  `src/app/story/page.tsx`, `src/components/TaskCard.tsx`,
  `src/components/Editor.tsx`, `src/components/StreakBadge.tsx`,
  `src/components/StoryStateView.tsx`.
- Do not touch: `src/lib/llm/*`, `src/lib/storyBible.ts`, `prisma/*`, any
  `src/app/api/*` route, `src/generated/prisma/*`.
- Read `src/app/globals.css` and `src/app/layout.tsx` fully before editing —
  match the existing `@theme inline` Tailwind v4 pattern exactly.
- `next/font/google` fonts are fetched by the Next.js build, not npm
  installed — should not add a dependency, but verify against Next.js 16
  docs in `node_modules/next/dist/docs/` per `AGENTS.md` since API shape may
  differ from training data.
- Keep contrast AA-compliant (4.5:1 body text) in both new light (cream) and
  existing dark palette — verify independently.
- Out of scope: new npm dependencies, new components/routes, changes to
  `src/lib/llm/*`/`storyBible.ts`/`prisma/*`/API routes, a full design
  system doc, illustration/iconography beyond the existing 🔥 emoji.
- Suggested branch: `feature/v2-visual-refresh`.
- Suggested commit: `feat: apply v2 visual refresh tokens and micro-motion`.
- Keep this file current before implementation starts.
- Update it again after merge so it reflects reality on `main`.
- Do not let this turn into a full project diary; that belongs in `context/history.md`.
