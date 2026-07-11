# Project History

Append-only log of completed work. Keep `context/current-feature.md` focused on
what is active now, and summarize shipped work here after it lands.

## Completed work

### 2026-07-11 — Micro-Motion & Feedback States Polish (`feature/v2-micro-motion-feedback-states`)

- Onboarding's two async waits now have distinct, honest copy —
  "Generating your story questions..." for `POST /api/onboarding/questions`
  and "Setting up your story..." for `POST /api/onboarding` — each paired
  with a new CSS-only spinner (`.motion-spinner`, `globals.css`), wrapped in
  `role="status" aria-live="polite"` so screen readers get an equivalent
  signal.
- `/write`'s submit button shows the same spinner alongside "Reviewing your
  draft..." instead of just swapping button text.
- Added a brief, non-gamified success acknowledgment ("Entry saved —
  here's your feedback.") that fades in and back out (`.motion-success`,
  1400ms, matched by a `setTimeout` unmount) just above the feedback panel
  on successful submit.
- Reused the transition tokens/utilities from the already-landed V2 Visual
  Refresh (`.motion-fade-in`, `.motion-card-in`, `.motion-submit`) rather
  than defining a parallel set; all new motion added to the existing
  `prefers-reduced-motion: reduce` block.
- Error states were left untouched by design — verified via Playwright
  against the real dev server that a failed submit surfaces the error
  message in ~54ms with no animation delay and the draft `textarea` value
  preserved exactly.
- `npm run lint` / `npm run build` pass; the 17 pre-existing lint errors
  (`.claude/skills/**` require-imports, `src/app/story/page.tsx` `any`
  usage) were confirmed present on `main` before this branch via `git
  stash` comparison, same as prior features.

### 2026-07-10 — Story Progress Dashboard (`feature/v2-story-progress-dashboard`)

- `GET /api/stories/current` now selects only the entry fields the dashboard
  needs (`id`, `dayNumber`, `createdAt`, `rawText`) and truncates `rawText`
  to 200 chars server-side, instead of shipping full entry text over the
  wire.
- `/` (`src/app/page.tsx`) gained three new sections: "Recent entries" (last
  3, date + truncated snippet, with an empty state), "Open threads" (count +
  up to 3 descriptions filtered from `story.threads` by `status === "open"`,
  with an empty state), and a one-line preview of today's task target
  (`gapTargeted`) fetched via the existing `/api/tasks/today` GET — no new
  task is created just by loading the dashboard.
- Replaced the page's `any`-typed story state with real `DashboardStory` /
  `RecentEntry` / `TaskPreview` types, incidentally fixing a pre-existing
  lint error on this file.
- `npm run lint` / `npm run build` both pass; remaining lint errors are the
  same pre-existing, unrelated ones (`.claude/skills/**` require-imports,
  `src/app/story/page.tsx` `any` usage) confirmed present on `main` before
  this branch via `git stash` comparison.

### 2026-07-10 — Deploy MVP to Production (`chore/v2-deploy-mvp`)

- Repo-side deploy prep shipped: `postinstall: prisma generate` in
  `package.json`, `.env.example` finally committed (was silently excluded by
  an overly broad `.env*` gitignore pattern — fixed with a `!.env.example`
  exception), and a real Deployment section in `README.md` covering Prisma
  Postgres and Vercel, required env vars, first-time setup, and migration
  re-run steps.
- Discovered mid-feature that local `.env` already pointed at a live Prisma
  Postgres database (`db.prisma.io`), so the plan shifted from provisioning
  Neon to using the existing database — confirmed with the user before
  proceeding.
- Verified `npx prisma migrate deploy` against that production database:
  schema already in sync, no pending migrations. `npm run build` passes.
  Pre-existing lint errors (unrelated `any` usages, `.claude/skills/**`
  require-imports) were left untouched as out of scope.
- Vercel project creation, GitHub connection, env var entry, and the public
  URL smoke test were done directly by the user in the dashboard (not by
  the agent) and confirmed working before this feature was marked complete.
- Follow-up raised and spec'd during this work: the app has no auth
  (`stories/current` route is explicitly single-user) and is now reachable
  at a public URL. `v2-06-auth-byo-api-key` was queued as the next feature
  to add per-user accounts and private stories before the link is shared
  widely.

### 2026-07-10 — V2 Visual Refresh (`feature/v2-visual-refresh`)

- Replaced the default-Tailwind look with a warm, cohesive token system:
  `globals.css` now defines light/dark `--color-bg`, `--color-surface`,
  `--color-ink`, `--color-muted`, `--color-accent`, `--color-accent-foreground`,
  `--color-border`, `--radius-card`, `--shadow-card`, plus dedicated
  `--status-open/resolved/dormant` tokens so `StoryStateView.tsx` thread
  badges keep distinct hues without raw palette classes.
- Added Cormorant Garamond as a `next/font/google` display font, applied
  only to page-level `<h1>`/`<h2>` across `/`, `/onboarding`, `/write`,
  `/story`; body/UI text stays on Geist Sans.
- Added three reduced-motion-aware transitions (task card entrance, submit
  button state, feedback panel reveal) — pure CSS, no new dependencies.
- Every `neutral-*`/`indigo-*`/`orange-*`/`amber-*`/`emerald-*` utility in
  the touched pages/components was replaced with the new tokens; no
  component prop signatures changed.
- Verified with `npm run lint` / `npm run build` (both clean aside from
  pre-existing unrelated errors) and manual QA via Playwright screenshots
  of all four routes in light, dark, and mobile (375px) viewports against
  the live dev server with real story data.

### 2026-07-10 — Character Trait Builder (`feature/v2-character-trait-builder`)

- Added an inline, per-character question flow on `/story`: each character
  card gets an "Answer a few questions about {name}" action (or "Add more
  detail" once fully filled in), plus a "+ Add a new character" action at
  the bottom of the Characters section — both open the same
  `CharacterQuestionForm`, no modal.
- Questions are templated locally (no LLM call) in
  `src/lib/characterQuestions.ts`: existing `unknownsGaps` map 1:1 to
  questions first (classified as trait vs. motivation by keyword), falling
  back to generic trait/motivation prompts once gaps are resolved; a new
  character gets role/want/trait starter questions.
- Answers are stored close to verbatim (no rewrite) via a new
  `PATCH /api/characters/[id]` (update) and `POST /api/characters` (create),
  one round trip per submit; resolved gaps are removed from `unknownsGaps`
  and a "Saved — N gap(s) resolved" confirmation shows in place, no reload.
- Verified end-to-end against the live dev server and its real database:
  called both routes directly, confirmed traits appended/gaps cleared and a
  new character created correctly, then reverted/deleted that test data
  before finishing so the dev database was left exactly as found.
- `npm run lint` / `npm run build` both pass (aside from pre-existing,
  unrelated `any` usages on `main` that were left untouched as out of
  scope).

## Notes

- Keep entries concise but useful.
- Prefer user-visible outcomes over raw implementation inventory.
- If deployment details matter, record only the durable facts here.
