# Feature Spec: Story Progress Dashboard

## Status

Not Started

## Overview

Extend the existing dashboard (`src/app/page.tsx`) from a bare
premise-plus-two-links screen into a real "what's the state of my story"
view: recent entries, open plot threads/gaps, and a clear preview of the next
writing move — without duplicating the deeper detail already on `/story`.

## Problem

* `src/app/page.tsx` currently shows only the premise, an optional
  `arcSummary`, a streak badge, two nav buttons, and an entry count.
* A returning writer has no quick sense of what's unresolved (open plot
  threads), what they wrote recently, or why today's task targets what it
  targets — they have to go dig through `/write` and `/story` separately.
* `src/lib/storyBible.ts` and the `PlotThread`/`Entry` Prisma models already
  hold this data; it's just not surfaced on the dashboard.

## Goal

A returning writer opens `/` and immediately sees: their premise, streak,
their most recent entry (or a snippet), how many plot threads are open, and a
one-line preview of what today's task will target — before clicking into
`/write`.

## Requirements

* Extend `GET /api/stories/current` (or add a scoped follow-up call) to
  include enough data for: most recent 1-3 entries (title/snippet/date), and
  a count of open vs. resolved/dormant plot threads. Check the current route
  implementation before deciding whether to extend it or add a new endpoint —
  avoid duplicating the "current story" fetch if it can be extended cleanly.
  If `Entry` has no title field, use a truncated `rawText` snippet.
  Confirm the field exists in `prisma/schema.prisma` first.
* Add a "Recent entries" section to the dashboard listing the last few
  entries with date and a short snippet.
  * `prisma/schema.prisma` does not currently define a `title` field on
    `Entry` — confirm this before assuming one exists; use a truncated
    `rawText` snippet if not.
* Add an "Open threads" summary (count + up to 3 short descriptions) sourced
  from `PlotThread` where `status = "open"`.
* Show a one-line preview of what today's task will target
  (`gapTargeted`) without requiring the writer to open `/write` first — this
  can reuse the existing `/api/tasks/today` GET behavior (fetch, don't
  auto-create, to avoid side effects on dashboard load).
* Preserve the existing empty state (`!story` → onboarding CTA) and loading
  state.
* Keep this to one additional data fetch beyond what's already on the page,
  not a cascade of new API calls.

## Out Of Scope

* Editing plot threads or entries from the dashboard.
* Pagination or a full entry history view (that could be a future `/story`
  extension, not this slice).
* Changing `/story`'s existing `StoryStateView` component.
* Any new AI/LLM call — this is a read/display feature only, purely
  reshaping existing stored data.
* Multi-story switching.

## UX Notes

* Keep the dashboard scannable in one screen on mobile — this is a summary,
  not a new deep page. If space is tight, prefer showing counts/snippets over
  full detail, with a link to `/story` for depth.
* Use semantic headings for each new section ("Recent entries", "Open
  threads") consistent with existing section labels elsewhere in the app
  (see the uppercase tracked label style already used for "Your premise").
* Empty sub-states matter: if there are no entries yet, no open threads yet,
  or no task generated yet, each section should say so plainly rather than
  rendering blank.
* Don't duplicate the full detail already available on `/story` — link to it
  for "see all".

## Technical Notes

Likely files, confirm real shapes before writing:

* `src/app/api/stories/current/route.ts` — inspect current query/response
  shape before deciding whether to extend it or add a new route.
* `src/app/api/tasks/today/route.ts` — confirm GET-without-create behavior
  exists and is safe to call from the dashboard.
* `src/app/page.tsx` — add the new sections.
* Possibly a new small presentational component,
  `src/components/RecentEntriesList.tsx` and/or
  `src/components/OpenThreadsSummary.tsx`, only if `page.tsx` would otherwise
  grow unreasonably large — prefer inlining first given the MVP's current
  component granularity.
* `src/lib/types.ts` — add types if the dashboard needs a shape not already
  defined.

Implementation notes:

* Inspect the real `Story`/`Entry`/`PlotThread` Prisma query used today in
  `/api/stories/current` before adding fields — extend the `include`/
  `select` rather than introducing a parallel fetch if reasonable.
* Do not fetch entry `rawText` in full for the list — select only what's
  needed (id, date, truncated text) to keep the payload small.
* Follow the existing loose `useState<any>` pattern already in `page.tsx`, or
  tighten it to a typed shape if doing so doesn't balloon the diff — prefer
  typed over `any` where it's a small addition.

## Acceptance Criteria

* Dashboard shows recent entries (or an empty-state message if none exist).
* Dashboard shows an open-threads count and up to 3 short descriptions (or an
  empty-state message).
* Dashboard shows a one-line preview of today's task target, if a task
  exists yet, without creating one as a side effect of viewing the
  dashboard.
* Existing loading/empty(no story)/premise/streak/nav sections are
  unchanged.
* Mobile, tablet, and desktop layouts remain usable.
* `npm run build` passes.
* `npm run lint` passes.
* `CHANGELOG.md` updated under `## [Unreleased]`.
* `context/current-feature.md` reflects this as the active slice while in
  progress.

## Verification

Manual QA:

* Load `/` for a story with several entries and open threads — confirm all
  three new sections render with real data.
* Load `/` for a brand-new story with a task but no entries yet — confirm
  empty states read sensibly.
* Load `/` for a story with no task generated yet — confirm the task preview
  doesn't error or silently create a task.
* Confirm no additional task is created just by loading the dashboard
  (check via `/write` afterward that the task shown matches).
* Check mobile, tablet, desktop widths.
* Keyboard-navigate the new "see all" link to `/story`.

Commands to run:

* `npm run lint`
* `npm run build`

## References

* `context/project-overview.md`
* `src/app/api/stories/current/route.ts`
* `src/app/api/tasks/today/route.ts`
* `prisma/schema.prisma`

## Suggested Branch

`feature/v2-story-progress-dashboard`

## Suggested Commit

`feat: add recent entries and open threads to dashboard`
