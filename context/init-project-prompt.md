# Claude Code Initial Prompt — Writer Companion MVP → V2 Audit

You are working inside an existing MVP codebase for a writer-assistance app. Do **not** start from scratch. Your first responsibility is to inspect what already exists, reconcile it against the product vision, and then propose the smallest valuable V2 improvements.

## Product Context

The app helps writers turn a vague story idea into daily writing momentum. A writer gives the app a premise, then the app guides them through focused writing tasks. After the writer submits a page or scene, the app helps them improve it by finding clarity issues, asking character and motivation questions, suggesting story directions, and surfacing inconsistencies.

The app should **not** become a generic “AI writes the story for you” tool. The writer stays in control. The app acts as a creative coach, editor, accountability partner, and story-development companion.

## Current Task

The MVP already exists. Your job is to evaluate the repo and identify what should be improved or added for V2.

Before proposing or changing anything, inspect the actual codebase:

1. Read `README.md`, `package.json`, and any available app/config files.
2. Read the files in `context/`, especially:
   - `context/project-overview.md`
   - `context/current-feature.md`
   - `context/history.md`
   - `context/coding-standards.md`
   - `context/ai-interaction.md`
3. Inspect the current route structure, key components, state management, data models, API routes, and AI-related utilities.
4. Run or inspect the available scripts in `package.json` before assuming validation commands.
5. Use `git status`, `git branch --show-current`, and `git log --oneline -8` to understand the current working state.
6. If the app runs locally, inspect the user flow manually in the browser when relevant.

## Output First: MVP Audit

Before editing files, produce a concise audit with:

- What the MVP currently does well.
- What the core user loop appears to be.
- Where the product feels generic, unclear, expensive, fragile, inaccessible, or incomplete.
- Which files/components are load-bearing.
- Which parts should not be touched yet.
- The top 3 V2 opportunities ranked by user value and implementation risk.

## V2 Direction

Prioritize improvements that make the app feel like a real writing companion:

1. **Daily Writing Session Loop**
   - A clear next task for the writer.
   - A focused writing surface.
   - A submit/review moment.
   - A useful next step after feedback.

2. **Coach Feedback, Not Ghostwriting**
   - Feedback should ask questions, highlight issues, and suggest possible directions.
   - Avoid replacing the writer’s voice.
   - Prefer “Here are 3 questions to think about” over “Here is the rewritten scene.”

3. **Story Memory / Continuity**
   - Track premise, characters, traits, unresolved questions, themes, and scene summaries.
   - Keep the model grounded in structured story data rather than dumping long raw drafts.
   - Keep this lightweight for V2 unless persistence already exists.

4. **Low API Cost**
   - Avoid multi-agent or repeated model calls unless the current architecture already supports them.
   - Use local heuristics and structured data where possible.
   - Keep model prompts short, scoped, and schema-first.

5. **Portfolio Quality**
   - Mobile-first, visually polished, accessible, and understandable in a short demo.
   - Show strong frontend architecture: typed models, small components, good state boundaries, reusable UI, clear docs.

## Guardrails

- Do not wipe or replace the MVP.
- Do not introduce auth, database, payments, or a large backend unless the repo already has them and the V2 task requires it.
- Do not add broad refactors outside the chosen V2 slice.
- Do not commit without explicit permission.
- Do not add AI co-author trailers, generated-by footers, or attribution text.
- Do not hardcode secrets or API keys.
- Do not render raw model output as trusted HTML.
- Prefer schema-validated AI responses if an AI route exists.
- Keep the implementation small enough to complete and verify.

## Suggested V2 Candidates

After the audit, choose one small feature spec unless instructed otherwise:

### Candidate A — Daily Writing Session Review

Improve the core loop so a writer can open today’s task, write or paste a scene/page, submit it, and receive structured coach feedback: clarity notes, character questions, continuity concerns, and next-step prompts.

### Candidate B — Character Trait Builder

Add a lightweight character-development flow where the app asks targeted questions and stores traits, wants, fears, contradictions, and relationships that can influence future writing tasks.

### Candidate C — Story Progress Dashboard

Add a simple dashboard showing premise, current draft streak/progress, open questions, recent writing tasks, characters, and next recommended writing move.

## Required Workflow

1. Audit the existing repo.
2. Recommend one V2 slice.
3. Update `context/current-feature.md` with the chosen V2 slice before implementation.
4. Create a scoped feature branch.
5. Implement only that slice.
6. Run the repo’s real checks.
7. Update `CHANGELOG.md` under `## [Unreleased]`.
8. Update `context/history.md` only after the work lands.
9. Ask before committing.

## Desired First Response

Start with:

- “I inspected the repo first.”
- A short MVP audit.
- The recommended V2 slice.
- The exact files you plan to touch.
- The validation commands you will run.

Then wait if the proposed scope is large or ambiguous. If the scope is clearly small, proceed with the smallest safe implementation.
