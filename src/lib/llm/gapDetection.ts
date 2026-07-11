import type { Gap, StoryBible } from "../types";

/**
 * Deterministic gap ranking over the current StoryBible. Deliberately not an
 * LLM call: the inputs are already structured, so a rule-based ranking is
 * cheaper, faster, and easier to reason about/test than asking a model to
 * "figure out what's missing" from scratch every time.
 */
export function detectGaps(storyBible: StoryBible): Gap[] {
  const gaps: Gap[] = [];

  for (const character of storyBible.characters) {
    if (!character.motivations) {
      gaps.push({
        kind: "character",
        targetName: character.name,
        description: `${character.name}'s motivation hasn't been established yet.`,
        priority: character.role === "protagonist" ? 90 : 60,
      });
    }
    if (character.traits.length < 2) {
      gaps.push({
        kind: "character",
        targetName: character.name,
        description: `${character.name} is thinly characterized (few established traits).`,
        priority: character.role === "protagonist" ? 70 : 40,
      });
    }
    for (const unknown of character.unknownsGaps) {
      gaps.push({
        kind: "character",
        targetName: character.name,
        description: `${character.name}: ${unknown}`,
        priority: 50,
      });
    }
  }

  const protagonist = storyBible.characters.find((c) => c.role === "protagonist");
  const antagonist = storyBible.characters.find((c) => c.role === "antagonist");
  if (protagonist && !antagonist) {
    gaps.push({
      kind: "character",
      targetName: "antagonist",
      description: "No opposing character/force has appeared in the story yet.",
      priority: 95,
    });
  }

  const openThreads = storyBible.threads.filter((t) => t.status === "open");
  if (openThreads.length === 0) {
    gaps.push({
      kind: "thread",
      targetName: "conflict",
      description: "There is no active plot thread or conflict driving the story right now.",
      priority: 100,
    });
  }

  if (storyBible.characters.length === 0) {
    gaps.push({
      kind: "character",
      targetName: "protagonist",
      description: "No characters have been established yet.",
      priority: 110,
    });
  }

  return gaps.sort((a, b) => b.priority - a.priority);
}

export function topGap(storyBible: StoryBible): Gap {
  const gaps = detectGaps(storyBible);
  return (
    gaps[0] ?? {
      kind: "world",
      targetName: "world",
      description: "Expand the world the story takes place in.",
      priority: 30,
    }
  );
}
