# Feature Spec: Deploy MVP to Production

## Status

Not Started

## Overview

Get the existing MVP live on a real URL with a hosted Postgres database, so the
app can be used from a phone, demoed, and used as the base for every other V2
slice. This is infrastructure work, not a UI or product feature, but it
unblocks everything else and should land first.

## Problem

* The app only exists on `localhost:3007` today.
* `prisma/schema.prisma` targets `postgresql` via `DATABASE_URL`, but there is
  no evidence of a hosted database yet.
* `.env` is gitignored (correct) but not verified to be free of committed
  secrets, and `.env.example` needs to be a complete, accurate template for
  whoever (including future-you) sets this up on a new machine or host.
* `@anthropic-ai/sdk` calls need a production API key wired through platform
  env vars, not local `.env`, with no risk of the key reaching the client
  bundle.
* No deployment docs exist in `context/` or `README.md` yet.

## Goal

The app is reachable at a public URL, backed by a production Postgres
database, with working onboarding → write → feedback flows end to end, and the
deployment process is documented so it can be repeated.

## Requirements

* Choose and provision a host (Vercel is the natural fit given Next.js 16 App
  Router) and a hosted Postgres provider (e.g. Neon, Supabase, Vercel
  Postgres) compatible with the existing Prisma schema.
* Set required environment variables on the host: `DATABASE_URL`,
  `ANTHROPIC_API_KEY` (or whatever `src/lib/llm/client.ts` actually expects —
  confirm before deploying), and any others found in `.env`/`.env.example`.
* Ensure `prisma generate` and `prisma migrate deploy` run correctly as part
  of the build/deploy pipeline (check the existing migration in
  `prisma/migrations/20260710034439_init/` applies cleanly against a fresh
  database).
* Confirm `src/generated/prisma/` (currently gitignored) is regenerated at
  build time on the host, not relied upon as a committed artifact.
* Verify no secrets are logged, exposed in client bundles, or hardcoded.
* Add/update `.env.example` so every variable the app needs is documented
  with a placeholder value and short comment.
* Add a short "Deployment" section to `README.md` (host, DB provider, required
  env vars, how to run migrations against prod).
* Confirm `npm run build` succeeds locally against a production-like config
  before deploying.
* Smoke-test the full loop against the deployed instance: onboarding →
  premise → today's task → submit entry → feedback → story state view.

## Out Of Scope

* Custom domain setup (use the platform's default URL unless trivial).
* CI/CD pipeline beyond the host's default git-push-to-deploy.
* Authentication or multi-tenant access control.
* Staging environment — production only for now.
* Database backup/retention policy beyond the provider's defaults.
* Cost optimization beyond picking a reasonable free/low tier.

## UX Notes

Not applicable — this is infrastructure, not a user-facing change. The
existing UI ships as-is (or with the V2 Visual Refresh, if that lands first).

## Technical Notes

Likely touch points, confirm before assuming:

* `package.json` — verify `build` script triggers `prisma generate`; add a
  `postinstall` or `build` hook if it doesn't (check current `scripts` block
  first, don't assume).
* `.env.example` — bring in sync with actual required vars.
* `README.md` — add deployment section.
* `prisma/schema.prisma` — confirm `datasource db` provider/config works with
  the chosen host's connection string format (some providers need
  `directUrl` for migrations vs. pooled `url` for runtime).
* `src/lib/llm/client.ts` — confirm exact env var name(s) expected for the
  Anthropic key.
* `src/lib/db.ts` — confirm Prisma client instantiation is safe for
  serverless (singleton pattern to avoid exhausting DB connections on
  Vercel's function model).

Implementation notes:

* Read `src/lib/db.ts` and `src/lib/llm/client.ts` first to confirm exact env
  var names — do not guess.
* Do not commit `.env` or any real secret values.
* Do not change the LLM call shapes or add new AI functionality here.
* If the chosen Postgres provider requires connection pooling
  (`pgbouncer`/`?pgbouncer=true` or a separate pooled URL) for serverless,
  configure it — Prisma + serverless without pooling is a common failure
  mode.

## Acceptance Criteria

* The app is reachable at a public URL.
* A fresh visitor can complete onboarding and land on the dashboard.
* A user can request today's task, write, and submit an entry.
* Feedback is returned and displayed.
* `/story` shows extracted characters/threads from real data.
* No secrets appear in client-side bundles or logs.
* `.env.example` accurately lists every required env var.
* `README.md` documents how to deploy and run migrations.
* `context/history.md` gets an entry once this lands.

## Verification

Manual QA against the deployed URL:

* Load the root URL from a phone and a desktop browser.
* Complete onboarding with a short premise.
* Confirm a task appears on `/write`.
* Submit a short draft and confirm feedback renders.
* Visit `/story` and confirm character/thread data appears.
* Check browser devtools network/console for any leaked secrets or failed
  requests.
* Confirm dark mode (OS-level) renders correctly.

Commands to run, adjusted to the repo's actual scripts:

* `npm run build`
* `npm run lint`
* `npx prisma migrate deploy` (against the production database, from CI or
  local machine pointed at prod `DATABASE_URL` — confirm this is the intended
  flow before running it against a real database)

Only run destructive-adjacent database commands after confirming with the
user; `prisma migrate deploy` on the initial migration is expected to be
additive-only.

## References

* `context/project-overview.md`
* `prisma/schema.prisma`
* `src/lib/db.ts`
* `src/lib/llm/client.ts`
* `.env.example`

## Suggested Branch

`chore/v2-deploy-mvp`

## Suggested Commit

`chore: deploy MVP to production`
