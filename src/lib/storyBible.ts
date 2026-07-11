import { db } from "./db";
import type { StoryBible } from "./types";

export async function loadStoryBible(storyId: string): Promise<StoryBible> {
  const story = await db.story.findUniqueOrThrow({
    where: { id: storyId },
    include: { characters: true, threads: true },
  });

  return {
    storyId: story.id,
    premise: story.premise,
    genre: story.genre,
    characters: story.characters.map((c) => ({
      id: c.id,
      name: c.name,
      role: c.role,
      traits: (c.traits as string[]) ?? [],
      motivations: c.motivations,
      unknownsGaps: (c.unknownsGaps as string[]) ?? [],
    })),
    threads: story.threads.map((t) => ({
      id: t.id,
      description: t.description,
      status: t.status,
    })),
  };
}

/**
 * Persists a merged StoryBible back to the DB: upserts characters/threads by
 * id when present, creates new rows otherwise. Simple upsert, no deletion —
 * the extraction pipeline only ever adds/updates in week 1.
 */
export async function saveStoryBible(bible: StoryBible): Promise<void> {
  for (const character of bible.characters) {
    if (character.id) {
      await db.character.update({
        where: { id: character.id },
        data: {
          role: character.role,
          traits: character.traits,
          motivations: character.motivations,
          unknownsGaps: character.unknownsGaps,
        },
      });
    } else {
      await db.character.create({
        data: {
          storyId: bible.storyId,
          name: character.name,
          role: character.role,
          traits: character.traits,
          motivations: character.motivations,
          unknownsGaps: character.unknownsGaps,
        },
      });
    }
  }

  for (const thread of bible.threads) {
    if (thread.id) {
      await db.plotThread.update({
        where: { id: thread.id },
        data: { status: thread.status },
      });
    } else {
      await db.plotThread.create({
        data: {
          storyId: bible.storyId,
          description: thread.description,
          status: thread.status,
        },
      });
    }
  }
}
