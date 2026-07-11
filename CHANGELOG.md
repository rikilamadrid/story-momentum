# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial project setup.
- Story Progress Dashboard: `/` now shows a "Recent entries" list (last 3,
  date + truncated snippet), an "Open threads" summary (count + up to 3
  descriptions), and a one-line preview of today's task target
  (`gapTargeted`), each with an empty-state message and a "See all" link to
  `/story`. `GET /api/stories/current` now selects only the entry fields the
  dashboard needs and truncates `rawText` server-side instead of shipping
  full entry text.
- Guided character trait builder on `/story`: each character card gets an
  "Answer a few questions" (or "Add more detail") action that opens an inline
  form with 2-4 questions templated from the character's `unknownsGaps`
  (falling back to `traits`/`motivations`), backed by a new
  `PATCH /api/characters/[id]` and `POST /api/characters` (for adding a new
  character from the same form). Answers update traits/motivations and clear
  resolved gaps in place, with a "Saved" confirmation, no page reload.
- Warm editorial visual refresh: light/dark CSS token system (`--color-bg`,
  `--color-surface`, `--color-ink`, `--color-muted`, `--color-accent`,
  `--color-border`, `--radius-card`, `--shadow-card`), Cormorant Garamond
  display font for page headings, and reduced-motion-aware transitions for
  the task card, submit button, and feedback reveal on `/write`.
- Micro-motion and feedback polish: `/onboarding` now shows distinct,
  specific loading copy for question-generation vs. story-seeding, each with
  a CSS-only spinner; the `/write` submit button shows a spinner alongside
  "Reviewing your draft..."; and a brief success acknowledgment now fades in
  (and back out) alongside the feedback panel after a successful submit. All
  new motion respects `prefers-reduced-motion`; error states remain
  immediate with the draft text preserved.

### Changed

- Replaced ad hoc `neutral-*`/`indigo-*`/`orange-*`/`amber-*`/`emerald-*`
  Tailwind utilities across `/`, `/onboarding`, `/write`, `/story` and their
  components with the new token system; plot thread status colors now route
  through dedicated `--status-*` tokens instead of raw palette classes.

### Fixed

- None yet.

### Removed

- None yet.
