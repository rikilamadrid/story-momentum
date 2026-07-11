# Feature Spec: Character Trait Builder

## Status

Not Started

## Overview

Today, characters are only populated passively — extracted from whatever the
writer happens to mention in a draft entry (`src/lib/llm/extraction.ts`).
Add a lightweight, optional guided flow on `/story` where the writer can
answer a few targeted questions about an existing character (or add a new
one) to directly fill in `traits`, `motivations`, and close `unknownsGaps` —
without turning this into a full character-sheet editor.

## Problem

* `Character.unknownsGaps` (see `prisma/schema.prisma`) is populated by
  extraction/gap-detection but there's no user-facing way to resolve a gap
  except by writing a whole scene that happens to touch on it.
* `StoryStateView.tsx` already surfaces `unknownsGaps` as italic text but
  offers no action.
* This is explicitly one of the three V2 candidates in
  `context/init-project-prompt.md` (Candidate B) — a lightweight
  question-driven flow, not a novel-planning suite.

## Goal

From `/story`, a writer can pick a character with open gaps (or start a new
character), answer a small number of targeted questions, and see
`traits`/`motivations`/`unknownsGaps` update immediately — without leaving
the story-state view or writing a scene.

## Requirements

* Add an action per character card in `StoryStateView.tsx` (e.g. "Answer a
  few questions about {name}") that opens a small focused form — inline
  expansion or a lightweight panel, matching the app's existing
  non-modal-heavy patterns (check whether any modal pattern already exists
  before introducing one; prefer inline expansion if not).
* Generate 2-4 targeted questions per character from their existing
  `unknownsGaps` (and `traits`/`motivations` if gaps are empty) — this can be
  a local heuristic mapping gap descriptions to questions, or a small scoped
  LLM call if the existing `src/lib/llm/` pattern makes that trivial and
  cheap. Prefer the local heuristic first; only reach for an LLM call if gap
  text is too unstructured to template directly — check `Gap`/
  `CharacterState` shapes in `src/lib/types.ts` before deciding.
* On submit, update the character's `traits`/`motivations` and remove
  resolved items from `unknownsGaps` via a new or extended API route (e.g.
  `PATCH /api/characters/[id]`) — confirm no such route exists yet before
  adding it.
* Support adding a brand-new character (name + 2-3 starter questions: role,
  want, one trait) from the same surface, reusing the same form.
  * "Add a new character" only needs to write the new `Character` row via the
    same endpoint used for updates (upsert), not a separate creation route.
* Keep this to one API round trip per submit.

## Out Of Scope

* A full character-sheet editor (relationships graph, arc tracking, images).
* Bulk-editing multiple characters at once.
* Deleting characters.
* Any change to how extraction (`src/lib/llm/extraction.ts`) or gap
  detection (`src/lib/llm/gapDetection.ts`) works — this feature only adds a
  second, user-driven way to fill the same data those already populate.
* Relationship graph editing (the `relationships` field mentioned in
  `context/project-overview.md`'s conceptual model does not exist in the
  current Prisma schema — do not add it here; that's its own slice if
  needed).

## UX Notes

* Keep the form short — 2-4 questions max per pass; this is meant to feel
  like a quick check-in, not homework.
* Preserve the writer's own words; store answers close to verbatim in
  `traits`/`motivations`, don't have an LLM rewrite them unless explicitly
  using structured extraction to normalize into the existing array/string
  shape.
* Show a clear success confirmation (removed-gap count, or "Saved") and
  update the character card in place without a full page reload.
* Empty state: if a character has no gaps and full traits/motivations
  already, the action can read "Add more detail" instead of implying
  something is missing.
* Accessible form: labeled inputs, keyboard-operable submit, focus moves
  sensibly when the panel opens.

## Technical Notes

Likely files, inspect before creating:

* `src/components/StoryStateView.tsx` — add the trigger action per character.
* `src/components/CharacterQuestionForm.tsx` (new, small, presentational).
* `src/app/api/characters/[id]/route.ts` (new `PATCH`, and reuse for create
  via upsert-by-absence-of-id from the client, or a separate `POST` if that
  matches the existing route conventions better — check how
  `src/app/api/entries/route.ts` and `src/app/api/tasks/today/route.ts` are
  structured first and match that convention).
* `src/lib/types.ts` — extend `CharacterState`/add a request/response type
  for the update payload.
* Possibly `src/lib/llm/onboarding.ts` or a new small file if question
  generation ends up needing more than a local heuristic — prefer not.

Implementation notes:

* Read the existing API route pattern (`src/app/api/entries/route.ts` is the
  closest analog: validates input, writes to DB, returns updated shape) and
  match it exactly for consistency.
* Validate input server-side (non-empty name, reasonable string lengths)
  before writing.
* Do not expose or require any new environment variable unless a real LLM
  call is added — prefer the local heuristic path described above.

## Acceptance Criteria

* From `/story`, a writer can open the question form for a character with
  open gaps.
* Submitting answers updates that character's traits/motivations and
  shrinks/clears `unknownsGaps` visibly without a full reload.
* A writer can add a new character via the same flow.
* Empty/loading/error/success states are handled and the form doesn't lose
  entered answers on a failed submit.
* Responsive at mobile, tablet, desktop widths.
* Keyboard accessible end to end.
* `npm run build` passes.
* `npm run lint` passes.
* `CHANGELOG.md` updated under `## [Unreleased]`.

## Verification

Manual QA:

* Open `/story` for a story with a character that has open gaps.
* Trigger the question form and confirm questions reference the actual gap
  text, not generic filler.
* Submit answers and confirm the character card updates in place.
* Add a new character end to end.
* Submit with an empty required field and confirm validation blocks it
  without losing other entered answers.
* Force a network error (e.g. offline) and confirm answers are preserved,
  not cleared.
* Tab through the form using only the keyboard.

Commands to run:

* `npm run lint`
* `npm run build`

## References

* `context/init-project-prompt.md` (Candidate B)
* `src/lib/types.ts`
* `src/lib/llm/gapDetection.ts`
* `src/lib/llm/extraction.ts`
* `prisma/schema.prisma`

## Suggested Branch

`feature/v2-character-trait-builder`

## Suggested Commit

`feat: add guided character trait builder`
