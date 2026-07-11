import type { CharacterAnswer, CharacterQuestion, CharacterState } from "./types";

const MOTIVATION_HINTS = /(want|motivat|fear|goal|need|desire)/i;

function classifyGap(gapText: string): "trait" | "motivation" {
  return MOTIVATION_HINTS.test(gapText) ? "motivation" : "trait";
}

/**
 * Local heuristic, no LLM call: templates 2-4 questions per character from
 * whatever structured data is already there (unknownsGaps first, since
 * that's the app's existing signal for "what's missing"; traits/motivations
 * as a fallback once gaps are resolved).
 */
export function generateCharacterQuestions(
  character: CharacterState | null
): CharacterQuestion[] {
  if (!character) {
    return [
      { id: "role", prompt: "What's their role in the story?", field: "role" },
      { id: "motivation", prompt: "What do they want most right now?", field: "motivation" },
      { id: "trait", prompt: "Name one defining trait.", field: "trait" },
    ];
  }

  if (character.unknownsGaps.length > 0) {
    return character.unknownsGaps.slice(0, 4).map((gap, i) => ({
      id: `gap-${i}`,
      prompt: gap,
      field: classifyGap(gap),
      gapText: gap,
    }));
  }

  const questions: CharacterQuestion[] = [];
  if (!character.motivations) {
    questions.push({
      id: "motivation",
      prompt: `What does ${character.name} want most right now?`,
      field: "motivation",
    });
  }
  if (character.traits.length < 3) {
    questions.push({
      id: "trait",
      prompt: `Name one defining trait of ${character.name} we haven't captured yet.`,
      field: "trait",
    });
  }
  if (questions.length === 0) {
    questions.push({
      id: "detail",
      prompt: `Add more detail about ${character.name}.`,
      field: "trait",
    });
  }
  return questions.slice(0, 4);
}

/**
 * Applies answers to a character's fields, preserving the writer's own
 * words verbatim (no LLM rewrite). Motivation answers are appended so an
 * earlier answer isn't silently overwritten by a later one in the same
 * character's history.
 */
export function applyCharacterAnswers(
  base: {
    role: string | null;
    traits: string[];
    motivations: string | null;
    unknownsGaps: string[];
  },
  answers: CharacterAnswer[]
): { role: string | null; traits: string[]; motivations: string | null; unknownsGaps: string[] } {
  let role = base.role;
  let motivations = base.motivations;
  const traits = [...base.traits];
  const resolvedGaps = new Set<string>();

  for (const answer of answers) {
    const value = answer.value.trim();
    if (!value) continue;

    if (answer.field === "role") {
      role = value;
    } else if (answer.field === "motivation") {
      motivations = motivations ? `${motivations}; ${value}` : value;
    } else if (answer.field === "trait" && !traits.includes(value)) {
      traits.push(value);
    }

    if (answer.gapText) resolvedGaps.add(answer.gapText);
  }

  const unknownsGaps = base.unknownsGaps.filter((gap) => !resolvedGaps.has(gap));

  return { role, traits, motivations, unknownsGaps };
}
