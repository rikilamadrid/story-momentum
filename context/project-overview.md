# Writer Companion — Project Overview

> Writer Companion is a focused writing-coach app that turns a vague story idea into daily writing momentum. It should feel calm, creative, and motivating: less like a chatbot that writes for you, more like a thoughtful editor, accountability partner, and story-development desk.

---

## Table of Contents

- [Vision](#vision)
- [Target Audience](#target-audience)
- [Core Product Idea](#core-product-idea)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Core Content Or Data Models](#core-content-or-data-models)
- [Design System](#design-system)
- [UX Principles](#ux-principles)
- [Routing](#routing)
- [Accessibility](#accessibility)
- [Performance](#performance)
- [SEO And Metadata](#seo-and-metadata)
- [Build Phases](#build-phases)
- [Conventions And Rules](#conventions-and-rules)
- [Things To Avoid](#things-to-avoid)

---

## Vision

The app exists to help writers keep going. The main emotional goal is momentum: a writer should leave each session knowing what to write next, what to improve, and which story questions are worth exploring.

| Goal | Description |
| --- | --- |
| Memorable | A cozy, focused writing-room experience built around daily creative progress, not generic AI chat. |
| Useful | The app reduces blank-page friction by giving clear writing tasks, feedback, and next questions. |
| Cohesive | Every feature should support the loop: premise → task → draft → review → next step. |
| Fast | The app should feel instant for navigation and drafting; AI review should be scoped and purposeful. |

The product should avoid feeling like a content factory, a complicated novel-planning suite, or a chatbot wrapper with a prettier input box.

---

## Target Audience

| Persona | What they should feel or accomplish |
| --- | --- |
| Primary users | Hobby writers, aspiring novelists, comic/story creators, and creative people with ideas who struggle to keep writing consistently. |
| Secondary users | Frontend/AI workflow reviewers evaluating the app as a portfolio project. |
| Stakeholders | The developer building a polished, maintainable, AI-assisted product demo. |

Primary measure of success: a writer can complete a short session and leave with a useful next step in under 10 minutes.

---

## Core Product Idea

The product is a guided writing companion. A writer starts with a premise or project idea. The app turns that idea into a small writing task. The writer writes a page, scene, or fragment. The app reviews the submission with coach-style feedback and asks questions that help the writer develop the story further.

The main user loop:

1. Create or select a story project.
2. Review the current premise, characters, and open questions.
3. Start today’s writing task.
4. Write or paste a draft page/scene.
5. Submit for structured review.
6. Receive clarity notes, character questions, continuity checks, and next-step prompts.
7. Save the useful insights back into the story plan.

The app should keep the writer in control. AI output should support decision-making, not replace the writing.

---

## Tech Stack

Use the real repo as the source of truth. If the repo already has a stack, preserve it unless there is a strong reason to change it.

Recommended default when bootstrapping or extending a small MVP:

| Layer | Technology |
| --- | --- |
| Framework | Next.js App Router |
| UI Runtime | React |
| Language | TypeScript strict mode |
| Styling | Tailwind CSS + CSS custom properties/tokens |
| Components | Existing shared components first; shadcn/ui/Radix only if already installed or clearly justified |
| State | Existing store pattern first; Zustand is acceptable for small client state |
| AI | A thin server/API boundary with structured, schema-validated responses |
| Persistence | Start local or lightweight; do not add a database unless V2 explicitly requires it |

Notes:

- Inspect `package.json` before installing or assuming versions.
- Prefer the repo’s current architecture over adding new frameworks.
- Keep AI calls small, scoped, and cheap.

---

## Project Structure

Adjust this to the actual repo after inspection.

```text
src/
├── app/                # routes, layouts, metadata, API routes if present
├── components/         # feature and shared UI components
├── data/               # typed seed data, sample projects, prompt examples
├── lib/                # utilities, stores, AI helpers, validation schemas
├── styles/             # tokens and global styles
└── types/              # shared TypeScript contracts if the repo uses this folder
```

Agents must inspect the real tree before adding files. Do not invent parallel folders when an established convention already exists.

---

## Core Content Or Data Models

These are conceptual contracts. Match or adapt to the actual implementation.

```ts
export interface StoryProject {
  id: string;
  title: string;
  premise: string;
  genre?: string;
  tone?: string;
  themes: string[];
  status: "idea" | "drafting" | "revising";
  createdAt: string;
  updatedAt: string;
}

export interface CharacterProfile {
  id: string;
  projectId: string;
  name: string;
  role: "protagonist" | "antagonist" | "supporting" | "unknown";
  want?: string;
  fear?: string;
  contradiction?: string;
  traits: string[];
  relationships: string[];
}

export interface WritingTask {
  id: string;
  projectId: string;
  title: string;
  prompt: string;
  taskType: "scene" | "character" | "dialogue" | "worldbuilding" | "revision";
  status: "not-started" | "in-progress" | "submitted" | "reviewed";
  createdAt: string;
}

export interface DraftEntry {
  id: string;
  projectId: string;
  taskId?: string;
  title?: string;
  body: string;
  wordCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CoachReview {
  id: string;
  draftEntryId: string;
  summary: string;
  clarityNotes: string[];
  characterQuestions: string[];
  continuityConcerns: string[];
  nextPrompts: string[];
  suggestedStoryMemoryUpdates: string[];
}
```

User-facing data: premise, tasks, characters, draft text, review notes, open questions. Internal-only data: IDs, timestamps, model/schema metadata, request status.

---

## Design System

Visual direction: a warm, focused writing desk. Think paper, ink, index cards, margin notes, subtle progress, and gentle creative energy. It can be visually rich, but it should never distract from writing.

Suggested token categories:

- Color: background, surface, ink, muted text, accent, warning, success.
- Typography: readable body text for drafting; slightly editorial display for headings.
- Radius: soft cards, not overly bubbly.
- Shadow: subtle paper/card depth.
- Spacing: generous breathing room around writing surfaces.
- Motion: small confirmations, page/card transitions, reduced-motion safe.

Example token block:

```css
:root {
  --color-bg: #f7f1e8;
  --color-surface: #fffaf2;
  --color-ink: #241a14;
  --color-muted: #7c6f64;
  --color-accent: #8f5d3f;
  --radius-md: 16px;
  --shadow-card: 0 18px 45px rgba(36, 26, 20, 0.12);
}
```

Use the real token system if it already exists. Avoid raw one-off colors once tokens are established.

---

## UX Principles

- Mobile-first: a writer should be able to complete a session from a phone.
- Reduce blank-page anxiety with one clear task at a time.
- The primary action should always be obvious: write, review, save insight, or continue.
- Feedback should be structured and scannable.
- The app should ask strong questions instead of dumping generic advice.
- Preserve the writer’s voice. Do not make rewriting the default behavior.
- Use micro-interactions for encouragement, not gamification clutter.
- Keep empty states useful with examples and starter prompts.

---

## Routing

Adapt to the actual repo. Recommended product routes:

| Route | Purpose |
| --- | --- |
| `/` | Landing or main dashboard, depending on MVP shape. |
| `/projects` | List of story projects. |
| `/projects/[projectId]` | Story dashboard with premise, characters, open questions, and next task. |
| `/projects/[projectId]/write` | Daily writing session surface. |
| `/projects/[projectId]/review/[draftId]` | Structured coach review for a submitted draft. |
| `/settings` | Optional API/model/preferences surface if already needed. |

If the MVP is single-page, do not force all routes in V2. Add only the route needed for the chosen slice.

---

## Accessibility

- Drafting and review flows must be keyboard usable.
- Textareas need labels, helpful descriptions, and clear focus states.
- Feedback groups should use semantic headings and lists.
- Buttons must be real buttons with disabled/loading states.
- Do not rely on color alone for review severity or task status.
- Respect `prefers-reduced-motion` for transitions or celebratory feedback.
- Maintain readable contrast for long writing sessions.

---

## Performance

- Keep the first screen fast and lightweight.
- Avoid sending full manuscript history to the AI on every request.
- Summarize story memory into structured context.
- Lazy-load heavy editor, animation, or AI surfaces if needed.
- Avoid unnecessary re-renders in the writing editor.
- Keep API responses compact and schema-shaped.

Suggested budget: one AI call for a review action unless the feature explicitly requires otherwise.

---

## SEO And Metadata

SEO is secondary for the app surface, but the public landing page should have clear metadata:

- Product name and concise description.
- OG title/description/image if the app is portfolio-facing.
- No SEO over-engineering for private writing project pages.

---

## Build Phases

| Phase | Deliverable |
| --- | --- |
| 1 | MVP foundation: project/premise input, basic task generation, writing surface, basic review. |
| 2 | V2 core loop: stronger daily session, structured coach feedback, next-step prompts, lightweight story memory. |
| 3 | Character and continuity tools: traits, motivations, unresolved questions, relationship notes. |
| 4 | Polish: mobile-first UX, empty/loading/error states, accessibility pass, portfolio demo data. |
| 5 | Launch readiness: persistence decision, API cost guardrails, deployment, docs, changelog, demo script. |

Stay within the current phase. Do not jump to auth, payments, collaboration, or complex manuscript management early.

---

## Conventions And Rules

- Production quality by default.
- Inspect the existing MVP before planning V2.
- Data-driven over hardcoded when appropriate.
- Tokens over magic numbers.
- Typed models over anonymous object soup.
- Schema-first AI output when model calls are used.
- Small, verifiable feature slices.
- Preserve the writer-as-author principle.
- Keep architecture decisions explicit in `context/current-feature.md` or the feature spec.

---

## Things To Avoid

- Turning the app into a generic ChatGPT clone.
- Letting AI rewrite the writer’s prose by default.
- Adding auth, database, payments, collaboration, or publishing before the core loop is excellent.
- Sending huge draft histories to the model.
- Rendering raw model output as HTML.
- Unscoped refactors.
- Inconsistent visual language.
- Features that bypass the documented workflow.
