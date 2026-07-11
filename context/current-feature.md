# Current Feature: Story Progress Dashboard

Use this file as the live tracker for what is active now. Keep it lean. When a
feature lands, summarize the completed work in `context/history.md` and move
this file forward to the next task.

Branch: `main` until implementation starts, then `feature/v2-story-progress-dashboard`.

## Status

In Progress

### Active scope

- Extend `GET /api/stories/current` (or add a scoped follow-up call) with
  recent entries (id/date/truncated `rawText` snippet — no `title` field
  exists on `Entry`) and open-vs-resolved/dormant plot-thread counts. Prefer
  extending the existing route/query over a parallel fetch.
- Add a "Recent entries" section to `/` (`src/app/page.tsx`) listing the
  last few entries with date + short snippet.
- Add an "Open threads" summary (count + up to 3 short descriptions) from
  `PlotThread` where `status = "open"`.
- Show a one-line preview of today's task target (`gapTargeted`), reusing
  `/api/tasks/today` GET (fetch-only, must not auto-create a task as a
  dashboard-load side effect).
- Keep this to one additional data fetch beyond what's already on the page.

### Definition of done

- Recent entries render (or an empty-state message if none exist).
- Open-threads count + up to 3 descriptions render (or empty-state).
- Today's task-target preview renders if a task exists, without creating one
  just by loading the dashboard (verify via `/write` afterward).
- Existing loading/empty(no story)/premise/streak/nav sections unchanged.
- Mobile/tablet/desktop layouts remain usable; "see all" link to `/story` is
  keyboard-navigable.
- `npm run lint` and `npm run build` pass.
- `CHANGELOG.md` updated under `## [Unreleased]`.

### Out of scope

- Editing plot threads or entries from the dashboard.
- Pagination or a full entry history view.
- Changing `/story`'s `StoryStateView` component.
- Any new AI/LLM call — read/display only.
- Multi-story switching.

## Notes

Spec: `context/features/v2-02-story-progress-dashboard.md`.

Likely files (confirm real shapes before writing):

- `src/app/api/stories/current/route.ts` — inspect current query/response
  shape before extending vs. adding a new route.
- `src/app/api/tasks/today/route.ts` — confirm GET-without-create is safe to
  call from the dashboard.
- `src/app/page.tsx` — add the new sections; prefer inlining over new
  components unless the file would grow unreasonably large.
- `src/lib/types.ts` — add types only if needed.

Suggested commit: `feat: add recent entries and open threads to dashboard`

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
