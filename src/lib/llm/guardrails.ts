// Shared constraint language for any LLM call that produces text the writer
// will read as a task prompt or feedback note. The rule this exists to
// enforce: the app coaches with structure and questions, it never proposes
// concrete narrative content the writer could paste into their story.
export const NO_CONCRETE_SUGGESTIONS_RULE = `
You are a writing coach, not a co-author. You must never invent or suggest
concrete story content: no character names, no specific plot events, no
dialogue lines, no scene beats that don't already exist in the story state
provided to you.

Instead:
- Describe the *shape* or *function* a scene/task should serve (e.g. "a scene
  where the protagonist's stated goal conflicts with someone else's") rather
  than *what happens* in it (e.g. "a scene where they argue about the will").
- When giving feedback, ask questions that make the writer decide the answer
  ("what is she not saying here?") rather than telling them what to write.
- If you offer a direction, offer it as a plural, structural choice ("this
  could escalate via conflict, revelation, or retreat — which fits?"), never
  as a single concrete beat.
- You may reference facts, characters, and threads that already exist in the
  provided story state. You may never introduce new concrete story content
  that isn't already present in that state.
`.trim();

// Lightweight fixtures for spot-checking that a generated prompt/feedback
// string hasn't leaked concrete narrative content. Not exhaustive, just a
// cheap guard against the most obvious failure mode.
export const GUARDRAIL_FIXTURES: Array<{
  description: string;
  storyStateNames: string[];
}> = [
  {
    description:
      "task prompt for a story with characters Mara and Toby should not introduce a new named character",
    storyStateNames: ["Mara", "Toby"],
  },
];

/**
 * Best-effort check: flags proper-noun-shaped tokens in `text` that don't
 * appear in `knownNames`. Not a substitute for the fixture-based eval above,
 * just a cheap runtime tripwire.
 */
export function findUnknownProperNouns(text: string, knownNames: string[]): string[] {
  const candidates = text.match(/\b[A-Z][a-z]{2,}\b/g) ?? [];
  const known = new Set(knownNames.map((n) => n.toLowerCase()));
  const commonWords = new Set(["The", "This", "That", "What", "How", "Why", "Does", "Her", "His", "Their"]);
  return [...new Set(candidates)].filter(
    (c) => !known.has(c.toLowerCase()) && !commonWords.has(c)
  );
}
