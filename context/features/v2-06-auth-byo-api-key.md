# Feature Spec: User Accounts, Auth, and Bring-Your-Own Anthropic Key

## Status

Not Started

## Overview

The MVP is single-user with no auth: `src/app/api/stories/current/route.ts`
literally says "MVP: single-user, single-active-story app. No auth yet."
Once deployed to a public URL (see `v2-00-deploy-mvp`), anyone with the link
can read and write the one shared story, and every AI call spends the
operator's own `ANTHROPIC_API_KEY`. This feature adds real per-user accounts
so stories are private, and lets each user optionally supply their own
Anthropic API key instead of using a shared one.

## Problem

* No `User` model exists; every `Story`/`Character`/`Entry`/etc. row is
  globally visible via `storyId` alone, with no ownership check anywhere in
  `src/app/api/**`.
* `ANTHROPIC_API_KEY` in `src/lib/llm/client.ts` is a single server-wide key
  — every user's AI usage draws from the operator's account and budget.
* No session/login mechanism exists in the app at all.

## Goal

A visitor must sign in to see or create a story. Each user only ever sees
their own story/character/entry data. A user can optionally paste their own
Anthropic API key so their writing/feedback calls run against their own
Anthropic account and billing instead of the app operator's.

## Requirements

* Add a `User` model and an auth mechanism (library choice TBD — see
  Technical Notes; do not build session/password handling from scratch).
* Scope every existing query in `src/app/api/**` (`stories`, `tasks`,
  `entries`, `onboarding`) by the authenticated user's id, not just
  `storyId`. A user must not be able to read or write another user's story
  by guessing/reusing an id.
* Add a per-user optional `anthropicApiKey` field, encrypted at rest, with
  a settings UI to add/replace/remove it.
* `src/lib/llm/client.ts` (or its caller) must use the requesting user's key
  when present, falling back to the operator's `ANTHROPIC_API_KEY` when the
  user hasn't supplied one — confirm this fallback behavior is what's
  wanted before building it (could also require every user to bring their
  own key with no shared fallback).
* Add login/signup/logout UI flows.
* Keep the existing onboarding → write → feedback loop working post-auth,
  just now scoped to the signed-in user.

## Out Of Scope

* Payments/billing beyond letting users supply their own API key.
* Team/collaboration features (shared stories between multiple users).
* Password reset / email verification polish beyond what the chosen auth
  library provides out of the box.
* Social login providers beyond whatever ships trivially with the chosen
  library (don't hand-roll OAuth).
* Rate limiting or abuse prevention beyond what's needed for basic safety.

## UX Notes

* Sign-in should be the first thing a new visitor hits, not a barrier
  bolted onto an already-built dashboard.
* API key entry should clearly explain why (their own usage/billing) and
  never display the key in plaintext once saved (masked, "update" only).
* Preserve the existing mobile-first, calm writing-surface feel from
  `v2-00`/other V2 slices.

## Technical Notes

Likely touch points, confirm before assuming:

* `prisma/schema.prisma` — add `User`, add `userId` (or equivalent
  ownership) to `Story`, add a migration. This is an additive schema
  change against a database that already has live rows from the
  single-user MVP; decide how existing story data is attributed to a user
  (or discarded) before migrating.
* Auth library — evaluate a Next.js-native option (e.g. Auth.js/NextAuth)
  rather than building sessions/password hashing manually.
* `src/lib/llm/client.ts` — needs to accept a per-request API key instead
  of only reading `process.env.ANTHROPIC_API_KEY` at module load.
* Every route under `src/app/api/**` — add auth checks and scope all
  Prisma queries by the authenticated user.
* API key storage needs encryption at rest (not plaintext in Postgres) —
  research the auth/crypto approach before implementing.

## Acceptance Criteria

* An unauthenticated visitor cannot read or write any story data.
* A signed-in user only ever sees their own story.
* A user can add, update, and remove their own Anthropic API key from a
  settings surface.
* AI calls use the signed-in user's key when present.
* Existing onboarding → task → entry → feedback → `/story` loop still works
  end to end, now per-user.
* `context/history.md` gets an entry once this lands.

## Verification

Manual QA with two separate accounts:

* Sign up as user A, complete onboarding, create a story.
* Sign up as user B, confirm they see no story data from user A.
* Add an API key as user B, submit an entry, confirm the request uses B's
  key (verify via Anthropic's usage dashboard or a temporary log during
  dev only — never log the key itself).
* Remove user B's key, confirm behavior falls back per whatever fallback
  decision was made (shared key vs. hard requirement).
* Sign out and confirm the app is fully inaccessible without signing back
  in.

Commands to run, adjusted to the repo's actual scripts:

* `npm run build`
* `npm run lint`
* `npx prisma migrate deploy` (against a non-production database first if
  at all possible, given this migration touches live MVP data)

## References

* `context/features/v2-00-deploy-mvp.md`
* `src/app/api/stories/current/route.ts`
* `src/lib/llm/client.ts`
* `prisma/schema.prisma`

## Suggested Branch

`feature/v2-06-auth-byo-api-key`

## Suggested Commit

`feat: add user accounts, auth, and bring-your-own Anthropic key`
