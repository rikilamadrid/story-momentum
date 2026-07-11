import { callClaudeJSON } from "./client";
import type { ExtractionResult, StoryBible } from "../types";

const SYSTEM_PROMPT = `
You extract structured story facts from a piece of prose a writer just wrote.

Given the writer's existing story state (characters, plot threads) and a new
page of prose, identify:
1. Any characters mentioned in the new prose. For each: if they match an
   existing character (by name), return an updated version of that character
   with any new traits/motivations/gaps you can infer from THIS prose only
   (merge with what's already known, don't discard existing info). If they're
   new, return a new character entry with role/traits/motivations inferred
   from the prose, plus any open questions about them as "unknownsGaps".
2. Any plot threads (conflicts, mysteries, tensions) that are introduced,
   advanced, or resolved in this prose. Update status accordingly
   ("open" | "resolved" | "dormant").
3. A one-sentence changeSummary describing what this entry added to the story.

Only extract what is actually supported by the prose. Do not invent details
that aren't there. Do not modify characters/threads that aren't touched by
this entry — omit them from your response entirely (the caller merges your
output with existing state).

Respond with JSON matching this exact shape:
{
  "characters": [{ "name": string, "role": string | null, "traits": string[], "motivations": string | null, "unknownsGaps": string[] }],
  "threads": [{ "description": string, "status": "open" | "resolved" | "dormant" }],
  "changeSummary": string
}
`.trim();

export async function extractStoryUpdates(
  storyBible: StoryBible,
  entryText: string,
  apiKey: string
): Promise<ExtractionResult> {
  const prompt = `
EXISTING STORY STATE:
${JSON.stringify(
  {
    premise: storyBible.premise,
    characters: storyBible.characters,
    threads: storyBible.threads,
  },
  null,
  2
)}

NEW PROSE TO EXTRACT FROM:
"""
${entryText}
"""
`.trim();

  return callClaudeJSON<ExtractionResult>({ system: SYSTEM_PROMPT, prompt, apiKey });
}

/**
 * Merges an extraction result into an existing StoryBible: updates matched
 * characters/threads by name/description similarity, appends new ones.
 * Kept intentionally simple (name-based matching) for week 1 — no fuzzy
 * matching or dedup heuristics yet.
 */
export function mergeExtractionIntoStoryBible(
  storyBible: StoryBible,
  extraction: ExtractionResult
): StoryBible {
  const characters = [...storyBible.characters];
  for (const updated of extraction.characters) {
    const idx = characters.findIndex(
      (c) => c.name.toLowerCase() === updated.name.toLowerCase()
    );
    if (idx >= 0) {
      const existing = characters[idx];
      characters[idx] = {
        ...existing,
        role: updated.role ?? existing.role,
        traits: [...new Set([...existing.traits, ...updated.traits])],
        motivations: updated.motivations ?? existing.motivations,
        unknownsGaps: updated.unknownsGaps,
      };
    } else {
      characters.push(updated);
    }
  }

  const threads = [...storyBible.threads];
  for (const updated of extraction.threads) {
    const idx = threads.findIndex(
      (t) => t.description.toLowerCase() === updated.description.toLowerCase()
    );
    if (idx >= 0) {
      threads[idx] = { ...threads[idx], status: updated.status };
    } else {
      threads.push(updated);
    }
  }

  return { ...storyBible, characters, threads };
}
