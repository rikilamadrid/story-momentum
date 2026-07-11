# Current Feature: Micro-Motion & Feedback States Polish

Use this file as the live tracker for what is active now. Keep it lean. When a
feature lands, summarize the completed work in `context/history.md` and move
this file forward to the next task.

Branch: `feature/v2-micro-motion-feedback-states` (suggested; not yet created).

## Status

In Progress

### Active scope

- Differentiate onboarding's two loading moments with distinct copy
  ("Generating your story questions..." vs. "Setting up your story...").
- Add a CSS-only loading indicator (spinner/pulsing dot, no new deps) in
  onboarding and on the write submit button ("Reviewing your draft...").
- Animate the feedback panel's entrance on `/write` (fade/slide, 150-300ms,
  transform/opacity only) instead of an instant pop-in.
- Add a brief, subtle success acknowledgment on successful submit (no
  gamification/confetti).
- All motion must respect `prefers-reduced-motion: reduce`; error states stay
  immediate with no animation delay and must preserve draft text exactly.

### Definition of done

- Onboarding shows distinct copy + indicator for question-generation vs.
  story-seeding loading states.
- Write submit shows a loading indicator, not just button text change.
- Feedback panel animates in; errors appear immediately, draft text intact.
- Reduced-motion respected; screen reader users get equivalent state
  announcements (aria-live or accessible loading text).
- `npm run lint` and `npm run build` pass.
- `CHANGELOG.md` updated under `## [Unreleased]`.

### Notes

- Files to touch: `src/app/onboarding/page.tsx`, `src/app/write/page.tsx`,
  `src/app/globals.css`.
- Do not touch: `src/lib/llm/*`, API routes, Prisma schema.
- If V2 Visual Refresh already landed, reuse its transition tokens/utilities
  rather than defining a parallel set.
- Spinner should be a tiny CSS-only construct (border + `@keyframes spin`),
  not an SVG/icon library import.
- Full spec: `context/features/v2-04-micro-motion-feedback-states.md`.

---

## Up next

- `v2-04-micro-motion-feedback-states`
- `v2-05-multi-story-support`
- `v2-06-auth-byo-api-key` — user accounts + per-user private stories +
  bring-your-own Anthropic key. Spec at
  `context/features/v2-06-auth-byo-api-key.md`. Do this before sharing the
  live link widely (app currently has zero auth).

---

## Recently landed

- Story Progress Dashboard (`feature/v2-story-progress-dashboard`, 2026-07-10)
  — see `context/history.md` for details.
- Character Trait Builder (`feature/v2-character-trait-builder`, 2026-07-10) —
  see `context/history.md` for details.
- V2 Visual Refresh (`feature/v2-visual-refresh`, 2026-07-10) — see
  `context/history.md` for details.
- Deploy MVP to Production (`chore/v2-deploy-mvp`, 2026-07-10) — see
  `context/history.md` for details.

---

- Keep this file current before implementation starts.
- Update it again after merge so it reflects reality on `main`.
- Do not let this turn into a full project diary; that belongs in `context/history.md`.
