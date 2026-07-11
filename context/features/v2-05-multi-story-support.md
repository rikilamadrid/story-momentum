# Feature Spec: Multi-Story Support (Deferred)

## Status

Not Started — Deferred / Confirm Before Scheduling

## Overview

Allow a writer to work on more than one story project at a time, with a way
to list and switch between them. This is listed for completeness as a V2
candidate but is **not recommended** to schedule alongside the other slices
unless there's a concrete reason a single active story is insufficient.

## Problem

* `GET /api/stories/current` (see `src/app/api/stories/current/route.ts`)
  implies a single "current" story model — likely the most recently created
  or an explicit "active" story, not a list.
* `Story.status` in `prisma/schema.prisma` already has `active`/`paused`/
  `completed`, which hints multi-story was considered but not built.
* `context/project-overview.md` explicitly lists "Multi-project persistence
  unless the MVP already supports it" as Out of Scope in the example spec,
  and `context/init-project-prompt.md` guardrails say not to add scope
  beyond the chosen V2 slice.

## Goal

Not defined yet — intentionally. Before writing requirements, confirm with
the user whether the actual need is:

(a) true multi-story (writer juggles two active novels at once), or
(b) just archiving/starting over (finish or abandon one story, start a new
    one, keep history) — which is a much smaller "story selector +
    status change" feature, not full multi-tenancy.

## Requirements

Do not implement until scope is confirmed. Likely differs significantly
between (a) and (b) above:

* (b) would only need: a `/projects` list route, a way to mark a `Story`
  `completed`/`paused`, and a way to start a new one — reusing existing
  onboarding.
* (a) would need: an active-story switcher persisted somewhere (session,
  cookie, or user-level state — note the schema has no `User` model today,
  so "current story" is likely global/singleton, which (a) would need to
  change).

## Out Of Scope

* Anything beyond what's confirmed above.
* Authentication/accounts (there is no `User` model in
  `prisma/schema.prisma` today — introducing one is a much larger change
  than this spec's scope and should be its own decision, not bundled here).

## UX Notes

Not applicable until scope is confirmed.

## Technical Notes

* `prisma/schema.prisma` has no `User` model — "current story" is likely
  resolved without per-user scoping today (confirm by reading
  `src/app/api/stories/current/route.ts`). This is the key architectural
  fact that determines how big this feature really is.

## Acceptance Criteria

Not defined until scope is confirmed with the user.

## Verification

Not applicable yet.

## References

* `context/project-overview.md`
* `context/init-project-prompt.md` (Guardrails)
* `src/app/api/stories/current/route.ts`
* `prisma/schema.prisma`

## Suggested Branch

`feature/v2-multi-story-support` (do not create until scope is confirmed)

## Suggested Commit

N/A — do not implement without explicit confirmation of scope (a) vs (b).
