import { callClaudeJSON } from "./client";
import { NO_CONCRETE_SUGGESTIONS_RULE } from "./guardrails";
import type { Gap, GeneratedTask, StoryBible, TaskType } from "../types";

const SYSTEM_PROMPT = `
You write a single daily writing task for a fiction writer, targeting one
specific gap in their story.

${NO_CONCRETE_SUGGESTIONS_RULE}

Task types:
- "full_scene": a normal day's task, targeting 300-600 words, asking the
  writer to write a scene or passage that addresses the gap.
- "micro_task": a low-friction fallback for a day the writer can't do a full
  page. Target 50-150 words, and can be a focused character/world question
  answered in prose rather than a full scene (e.g. "write a paragraph about
  what X wants that they haven't admitted yet").

Respond with JSON matching this exact shape:
{
  "promptText": string,
  "targetWordCount": number
}
`.trim();

export async function generateTask(
  storyBible: StoryBible,
  gap: Gap,
  type: TaskType,
  apiKey: string
): Promise<GeneratedTask> {
  const prompt = `
STORY STATE:
${JSON.stringify(
  { premise: storyBible.premise, characters: storyBible.characters, threads: storyBible.threads },
  null,
  2
)}

GAP TO TARGET:
${gap.description}

TASK TYPE: ${type}
`.trim();

  const result = await callClaudeJSON<{ promptText: string; targetWordCount: number }>({
    system: SYSTEM_PROMPT,
    prompt,
    apiKey,
  });

  return {
    type,
    gapTargeted: gap.description,
    promptText: result.promptText,
    targetWordCount: result.targetWordCount,
  };
}
