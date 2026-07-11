# Feature Spec: Micro-Motion & Feedback States Polish

## Status

Not Started

## Overview

A focused pass on the loading/success/error moments across onboarding and
the write/review loop — the points where the app is doing something (calling
the LLM, saving) and currently just shows plain "Loading..."/"Thinking..."
text with no motion or state differentiation. This is a small follow-on to
the V2 Visual Refresh; split out so it can land independently if the refresh
is scoped to tokens only.

## Problem

* `onboarding/page.tsx` step `"loading"` renders the literal text
  "Thinking..." for both question-generation and story-seeding calls, with
  no visual distinction between the two different waits.
* `write/page.tsx` shows "Reviewing..." as button text during submit but the
  task/editor UI doesn't otherwise indicate anything is happening.
* Feedback appears abruptly after submit with no transition, and there's no
  visual acknowledgment of success beyond the content itself appearing.
* Per `context/project-overview.md`, loading states should "communicate that
  the draft is being reviewed, not that the story is being generated" — this
  distinction currently doesn't exist in the copy or visuals.

## Goal

Every async moment in onboarding and the write/review loop clearly
communicates what's happening (generating questions vs. seeding a story;
reviewing a draft vs. idle), and success/error transitions feel intentional
rather than abrupt — using only CSS transitions/animations, no new
dependency.

## Requirements

* Differentiate onboarding's two loading moments with distinct copy: one for
  "generating questions from your premise," one for "setting up your story."
* Add a subtle loading indicator (CSS-only spinner or pulsing dot, no new
  icon library) alongside loading copy in onboarding and on the write
  submit button.
* Animate the feedback panel's entrance on `/write` (fade/slide, 150-300ms,
  `transform`/`opacity` only) instead of an instant pop-in.
* Add a brief success acknowledgment when an entry is submitted successfully
  (e.g. a momentary confirmation state before/around the feedback panel
  render) — subtle, not celebratory/gamified per
  `context/project-overview.md`'s "no gamification clutter" guidance.
* All motion must respect `prefers-reduced-motion: reduce`.
* Error states must remain immediate (no animated delay before showing an
  error) and must continue to preserve the writer's draft text exactly as
  today.

## Out Of Scope

* Any change to the actual submit/error logic in `write/page.tsx` or
  `onboarding/page.tsx` beyond adding transition classes and refined copy.
* Toast/notification system.
* Skeleton loaders for content that isn't actually slow (dashboard entry
  count, etc.) — scope this to the two flows named above.
* Confetti, sound, or other celebratory gamification.
* New dependencies (no animation library, no icon library).

## UX Notes

* Keep copy honest and specific — "Generating your story questions..." /
  "Setting up your story..." / "Reviewing your draft..." rather than generic
  "Loading...".
* Loading indicators should appear within ~100ms of the action starting so
  the app never feels unresponsive.
* Exit animations should be faster than entrance animations (roughly 60-70%
  duration) per standard motion guidance.
* Screen reader users should get an equivalent signal — use `aria-live`
  polite regions or accessible loading text, not motion-only feedback.

## Technical Notes

Files to touch:

* `src/app/onboarding/page.tsx` — loading copy differentiation, indicator.
* `src/app/write/page.tsx` — submit button state, feedback panel transition.
* `src/app/globals.css` — shared transition/animation utility classes (spinner
  keyframes, fade/slide keyframes), consistent with tokens from the V2
  Visual Refresh if that has landed first.

Do not touch: `src/lib/llm/*`, API routes, Prisma schema — this is purely
client-side presentation of existing async states.

Implementation notes:

* If the V2 Visual Refresh (`context/features/v2-01-visual-refresh.md`) has
  already landed, reuse its transition tokens/utilities rather than defining
  a second parallel set.
* Build the spinner/indicator as a tiny CSS-only construct (border-radius +
  border + `@keyframes spin`), not an SVG icon library import.

## Acceptance Criteria

* Onboarding shows distinct copy for question-generation vs. story-seeding
  loading states.
* Write submit shows a loading indicator, not just button text change.
* Feedback panel animates in rather than appearing instantly.
* All animations respect `prefers-reduced-motion`.
* Error states still appear immediately and preserve draft text.
* Screen reader users get equivalent state announcements (verify via
  `aria-live` or manual VoiceOver/NVDA spot check if available).
* `npm run build` passes.
* `npm run lint` passes.
* `CHANGELOG.md` updated under `## [Unreleased]`.

## Verification

Manual QA:

* Walk onboarding fully, observing both loading states' copy and indicator.
* Submit a draft on `/write` and observe the button state and feedback
  panel entrance.
* Force a submit error (e.g. kill network mid-request) and confirm the
  error appears immediately with draft text intact, no animation delay.
* Enable OS reduced-motion and repeat both flows — confirm no motion, but
  state is still communicated via text/indicator.
* Spot-check with a screen reader if available.

Commands to run:

* `npm run lint`
* `npm run build`

## References

* `context/project-overview.md` (UX Principles, Accessibility)
* `context/features/v2-01-visual-refresh.md`
* `src/app/onboarding/page.tsx`
* `src/app/write/page.tsx`

## Suggested Branch

`feature/v2-micro-motion-feedback-states`

## Suggested Commit

`feat: polish loading and feedback states across onboarding and write flow`
