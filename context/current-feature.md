# Current Feature: User Accounts, Auth, and Bring-Your-Own Anthropic Key

Use this file as the live tracker for what is active now. Keep it lean. When a
feature lands, summarize the completed work in `context/history.md` and move
this file forward to the next task.

Branch: `feature/v2-06-auth-byo-api-key`.

## Status

In Progress

### Active scope

- Add a `User` model + auth mechanism (Next.js-native library, e.g. Auth.js —
  don't hand-roll sessions/password hashing).
- Scope every query under `src/app/api/**` (stories, tasks, entries,
  onboarding) by the authenticated user's id; no cross-user data access via
  guessed/reused ids.
- Add a per-user optional `anthropicApiKey` field, encrypted at rest, with a
  settings UI to add/replace/remove it (never shown in plaintext again).
- `src/lib/llm/client.ts` requires the requesting user's own key — no shared
  operator fallback. AI features are blocked until a user adds their key.
- Add login/signup/logout UI flows; sign-in is the first thing a new visitor
  hits.
- Keep onboarding → write → feedback → `/story` loop working, now per-user
  (gated on the user having added their API key).

### Definition of done

- [x] Unauthenticated visitor cannot read or write any story data — verified
      via Playwright (`/write` redirects to `/login`) and curl (`/api/**`
      routes 401 with no session cookie).
- [x] Signed-in user only ever sees their own story — verified via Playwright
      two-account run + direct Prisma ownership-query checks.
- [x] User can add/update/remove their own Anthropic API key — Settings page
      + `updateApiKey`/`removeApiKey` server actions; masked display
      verified via Playwright.
- [x] AI calls use the signed-in user's key; blocked with a clear prompt to
      add a key when absent (no shared-key fallback) — verified via
      Playwright (onboarding shows the missing-key message pre-key).
- [x] `npm run build` and `npm run lint` pass (same pre-existing unrelated
      lint errors as prior features).
- [x] Migration applied directly to the connected database (`db.prisma.io`)
      via `npx prisma migrate dev`, with explicit user confirmation before
      running — there was no separate non-prod database available to test
      against first, unlike the spec's ideal.
- [x] `context/history.md` entry added.
- [ ] Ready for `/feature review` or `/feature complete` (commit/push/merge
      not yet done — awaiting explicit go-ahead).

### Notes

- Spec: `context/features/v2-06-auth-byo-api-key.md`.
- Resolved decisions: (1) no shared-key fallback — BYO key is required, not
  optional, for AI features; (2) existing single-user MVP story data is
  discarded (not migrated/attributed) when the `User` model lands.
- Out of scope: payments/billing, team/shared stories, password
  reset/email verification beyond library defaults, non-trivial social
  login, rate limiting/abuse prevention.
- `prisma/schema.prisma` has no `User` model today — this is additive
  against a live database, but existing rows will be dropped, not backfilled.

---

## Up next

- `v2-05-multi-story-support` — deferred; scope (true multi-story vs.
  archive/restart) not yet confirmed with user. Spec at
  `context/features/v2-05-multi-story-support.md`.

---

## Recently landed

- Micro-Motion & Feedback States Polish
  (`feature/v2-micro-motion-feedback-states`, 2026-07-11) — see
  `context/history.md` for details.
- Story Progress Dashboard (`feature/v2-story-progress-dashboard`, 2026-07-10)
  — see `context/history.md` for details.
- Character Trait Builder (`feature/v2-character-trait-builder`, 2026-07-10) —
  see `context/history.md` for details.
- V2 Visual Refresh (`feature/v2-visual-refresh`, 2026-07-10) — see
  `context/history.md` for details.

---

- Keep this file current before implementation starts.
- Update it again after merge so it reflects reality on `main`.
- Do not let this turn into a full project diary; that belongs in `context/history.md`.
