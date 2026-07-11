# Project History

Append-only log of completed work. Keep `context/current-feature.md` focused on
what is active now, and summarize shipped work here after it lands.

## Completed work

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

## Notes

- Keep entries concise but useful.
- Prefer user-visible outcomes over raw implementation inventory.
- If deployment details matter, record only the durable facts here.
