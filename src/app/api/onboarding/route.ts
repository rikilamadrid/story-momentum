import { NextRequest, NextResponse } from "next/server";
import { seedStoryBible } from "@/lib/llm/onboarding";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const { premise, questions, answers } = await req.json();
  if (!premise || !Array.isArray(questions) || !Array.isArray(answers)) {
    return NextResponse.json(
      { error: "premise, questions, and answers are required" },
      { status: 400 }
    );
  }

  const seed = await seedStoryBible(premise, questions, answers);

  const story = await db.story.create({
    data: {
      premise,
      genre: seed.genre,
      arcSummary: seed.arcSummary,
      characters: {
        create: seed.characters.map((c) => ({
          name: c.name,
          role: c.role,
          traits: c.traits,
          motivations: c.motivations,
          unknownsGaps: c.unknownsGaps,
        })),
      },
      threads: {
        create: seed.threads.map((t) => ({
          description: t.description,
          status: t.status,
        })),
      },
    },
    include: { characters: true, threads: true },
  });

  return NextResponse.json({ story });
}
