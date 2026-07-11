# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial project setup.
- Warm editorial visual refresh: light/dark CSS token system (`--color-bg`,
  `--color-surface`, `--color-ink`, `--color-muted`, `--color-accent`,
  `--color-border`, `--radius-card`, `--shadow-card`), Cormorant Garamond
  display font for page headings, and reduced-motion-aware transitions for
  the task card, submit button, and feedback reveal on `/write`.

### Changed

- Replaced ad hoc `neutral-*`/`indigo-*`/`orange-*`/`amber-*`/`emerald-*`
  Tailwind utilities across `/`, `/onboarding`, `/write`, `/story` and their
  components with the new token system; plot thread status colors now route
  through dedicated `--status-*` tokens instead of raw palette classes.

### Fixed

- None yet.

### Removed

- None yet.
