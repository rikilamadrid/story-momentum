import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { applyCharacterAnswers } from "@/lib/characterQuestions";
import type { CharacterAnswer } from "@/lib/types";
import { getUserId, verifyStoryOwnership } from "@/lib/auth/dal";
import { unauthorizedResponse, forbiddenResponse } from "@/lib/auth/apiResponses";

export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) return unauthorizedResponse();

  const { storyId, name, answers } = (await req.json()) as {
    storyId?: string;
    name?: string;
    answers?: CharacterAnswer[];
  };

  if (!storyId || !name?.trim()) {
    return NextResponse.json(
      { error: "storyId and name are required" },
      { status: 400 }
    );
  }

  if (!(await verifyStoryOwnership(storyId, userId))) {
    return forbiddenResponse();
  }

  const seeded = applyCharacterAnswers(
    { role: null, traits: [], motivations: null, unknownsGaps: [] },
    answers ?? []
  );

  const character = await db.character.create({
    data: { storyId, name: name.trim(), ...seeded },
  });

  return NextResponse.json({ character });
}
