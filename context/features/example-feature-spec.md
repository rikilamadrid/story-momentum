# Example Feature Spec: Daily Writing Session Review

## Status

Not Started

## Overview

Improve the MVP’s core writing loop by giving the writer a focused daily task, a clean writing surface, and a structured review after submission. This feature should make the app feel like a writing coach that helps the user keep moving, not like a chatbot that takes over the story.

## Problem

* The MVP may prove the idea, but V2 needs a clearer repeatable user loop.
* Writers need help deciding what to write next, understanding what is working, and finding useful questions to explore.
* Generic AI feedback can feel vague, too long, or too willing to rewrite the user’s voice.
* The app needs a portfolio-worthy interaction that demonstrates frontend architecture, AI workflow design, accessibility, and product taste.

## Goal

A writer can open a story project, complete one focused writing session, submit a draft page or scene, and receive structured coach feedback that helps them improve and continue the story.

## Requirements

* Show one active writing task with a clear title, short prompt, and task type.
* Provide a mobile-first writing area where the user can draft or paste a page/scene.
* Show useful drafting metadata, such as word count and unsaved/submitted state, if supported by the existing app.
* Add a submit/review action with clear loading, success, and error states.
* Return or display structured feedback in these groups:
  * Summary of what the scene appears to be doing.
  * Clarity or pacing notes.
  * Character motivation questions.
  * Continuity or consistency concerns.
  * Next writing prompts or possible directions.
* Feedback must coach the writer rather than rewrite the whole scene.
* If AI is used, keep the request scoped and schema-shaped.
* If AI is not wired yet, use a typed local/mock review adapter that can later be replaced by the real API.
* Preserve the existing MVP architecture and styling conventions.
* Update docs and changelog for the V2 slice.

## Out Of Scope

* Full manuscript editor.
* Multi-project persistence unless the MVP already supports it and the feature only reuses it.
* Authentication, accounts, payments, publishing, sharing, or collaboration.
* Multi-agent AI workflows.
* Large redesign of the whole app.
* Rewriting the user’s submitted page as the default output.
* Adding new dependencies unless clearly justified by the existing codebase.

## UX Notes

* Mobile-first: the session should work comfortably on a phone.
* Keep the writing surface calm and distraction-free.
* The review should be scannable with semantic sections/cards.
* Ask strong story questions; avoid generic encouragement only.
* Use encouraging microcopy, but keep it honest and practical.
* Preserve the writer’s authorship with labels like “Questions to explore” and “Possible next moves.”
* Include accessible focus states, labels, and keyboard-operable controls.
* Loading should communicate that the draft is being reviewed, not that the story is being generated.
* Error states should preserve the user’s draft text.

## Technical Notes

Likely files depend on the existing repo. Inspect before creating new paths.

Possible files if they match the project structure:

* `src/app/projects/[projectId]/write/page.tsx`
* `src/components/writing/WritingSession.tsx`
* `src/components/writing/WritingTaskCard.tsx`
* `src/components/writing/DraftEditor.tsx`
* `src/components/review/CoachReviewPanel.tsx`
* `src/lib/writing/reviewDraft.ts`
* `src/lib/writing/reviewSchema.ts`
* `src/types/writing.ts`
* `src/data/sample-story-projects.ts`

Implementation notes:

* First inspect the MVP’s real route, component, state, and API patterns.
* Follow `context/project-overview.md` and `context/coding-standards.md`.
* Keep the implementation scoped to the session/review loop.
* Prefer existing components and tokens.
* Use typed data contracts for tasks, drafts, and reviews.
* If adding an API route, validate input and never expose secrets.
* Do not render raw model output as HTML.
* If the repo has no test runner, do not invent a test framework during this feature; note the coverage gap instead.

## Acceptance Criteria

* The writing session route or surface is reachable from the current MVP flow.
* A user can see a focused writing task.
* A user can type or paste draft text.
* A user can submit the draft for review.
* The review appears in structured sections, not as one vague paragraph.
* The review preserves writer agency and does not default to ghostwriting.
* Empty, loading, error, and success states are handled.
* The draft is not lost on review failure.
* Responsive behavior works at mobile, tablet, and desktop widths.
* Interactive behavior is keyboard accessible.
* Relevant tests are added or updated if the repo already has a test setup.
* `npm run build` passes.
* `npm run lint` passes if available.
* `CHANGELOG.md` is updated under `## [Unreleased]`.
* `context/current-feature.md` reflects the active V2 work.

## Verification

Manual QA:

* Open the main app route and navigate to the writing session.
* Confirm the active task is visible and understandable.
* Type a short scene into the editor.
* Submit the draft.
* Confirm loading state appears.
* Confirm structured review appears.
* Confirm the review includes story questions and next prompts.
* Confirm the user’s draft text remains visible or recoverable.
* Try an empty draft and confirm validation works.
* Simulate or force a review error and confirm the draft is not lost.
* Check mobile, tablet, and desktop viewport widths.
* Navigate by keyboard through the writing and review actions.

Commands to run, adjusted to the repo’s actual scripts:

* `npm run lint`
* `npm run typecheck`
* `npm run test`
* `npm run build`

Only run commands that exist in `package.json`.

## References

* `context/project-overview.md`
* `context/coding-standards.md`
* `context/ai-interaction.md`
* `context/current-feature.md`
* `CHANGELOG.md`

## Suggested Branch

`feature/v2-daily-writing-session-review`

## Suggested Commit

`feat: improve daily writing session review`
