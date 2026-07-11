import { callClaudeJSON } from "./client";
import { NO_CONCRETE_SUGGESTIONS_RULE } from "./guardrails";
import type { ExtractionResult, GeneratedFeedback, StoryBible } from "../types";

const SYSTEM_PROMPT = `
You are a writing coach giving feedback on a page a writer just submitted.

${NO_CONCRETE_SUGGESTIONS_RULE}

Give:
1. clarityNotes: 0-3 short, concrete notes on grammar/clarity issues only
   (not craft/story feedback). Empty array if the prose is clean.
2. craftQuestions: 1-2 questions that probe character motivation,
   consistency, or unresolved tension raised by this entry. Ask, don't tell.
3. forwardPrompt: one question (not a suggestion) that points the writer
   toward what their next entry might need to address, based on what this
   entry left open.

Respond with JSON matching this exact shape:
{
  "clarityNotes": string[],
  "craftQuestions": string[],
  "forwardPrompt": string
}
`.trim();

export async function generateFeedback(
  storyBible: StoryBible,
  entryText: string,
  extraction: ExtractionResult,
  apiKey: string
): Promise<GeneratedFeedback> {
  const prompt = `
STORY STATE (after this entry):
${JSON.stringify(
  { premise: storyBible.premise, characters: storyBible.characters, threads: storyBible.threads },
  null,
  2
)}

WHAT THIS ENTRY CHANGED:
${extraction.changeSummary}

THE ENTRY:
"""
${entryText}
"""
`.trim();

  return callClaudeJSON<GeneratedFeedback>({ system: SYSTEM_PROMPT, prompt, apiKey });
}
