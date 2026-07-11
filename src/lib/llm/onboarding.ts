import { callClaudeJSON } from "./client";
import type { CharacterState, PlotThreadState } from "../types";

const QUESTIONS_SYSTEM_PROMPT = `
A writer just gave you a rough story premise. Ask 3-4 short clarifying
questions that will help seed a useful starting story state (genre, point of
view, who the protagonist is, what central conflict or tension they have in
mind). Keep questions short and concrete, not abstract writing-craft theory.

Respond with JSON matching this exact shape:
{ "questions": string[] }
`.trim();

export async function generateClarifyingQuestions(
  premise: string,
  apiKey: string
): Promise<string[]> {
  const result = await callClaudeJSON<{ questions: string[] }>({
    system: QUESTIONS_SYSTEM_PROMPT,
    prompt: `PREMISE:\n${premise}`,
    apiKey,
  });
  return result.questions;
}

const SEED_SYSTEM_PROMPT = `
A writer gave you a story premise and answered clarifying questions. Produce
a lightweight starting story state: a rough one-paragraph arc summary, an
initial character roster (protagonist at minimum, antagonist if implied), and
any plot threads/conflicts already implied by their answers.

This is a skeleton, not a plot outline you're writing for them — only include
what the writer's own answers already establish. Leave gaps as
"unknownsGaps" rather than inventing details to fill them.

Respond with JSON matching this exact shape:
{
  "arcSummary": string,
  "genre": string | null,
  "characters": [{ "name": string, "role": string | null, "traits": string[], "motivations": string | null, "unknownsGaps": string[] }],
  "threads": [{ "description": string, "status": "open" | "resolved" | "dormant" }]
}
`.trim();

export async function seedStoryBible(
  premise: string,
  questions: string[],
  answers: string[],
  apiKey: string
): Promise<{
  arcSummary: string;
  genre: string | null;
  characters: CharacterState[];
  threads: PlotThreadState[];
}> {
  const qa = questions.map((q, i) => `Q: ${q}\nA: ${answers[i] ?? ""}`).join("\n\n");
  const prompt = `PREMISE:\n${premise}\n\nCLARIFYING Q&A:\n${qa}`;

  return callClaudeJSON({ system: SEED_SYSTEM_PROMPT, prompt, apiKey });
}
