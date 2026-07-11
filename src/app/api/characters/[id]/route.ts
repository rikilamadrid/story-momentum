import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { applyCharacterAnswers } from "@/lib/characterQuestions";
import type { CharacterAnswer } from "@/lib/types";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { answers } = (await req.json()) as { answers?: CharacterAnswer[] };

  if (!answers || answers.length === 0) {
    return NextResponse.json({ error: "answers is required" }, { status: 400 });
  }

  const existing = await db.character.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Character not found" }, { status: 404 });
  }

  const updated = applyCharacterAnswers(
    {
      role: existing.role,
      traits: (existing.traits as string[]) ?? [],
      motivations: existing.motivations,
      unknownsGaps: (existing.unknownsGaps as string[]) ?? [],
    },
    answers
  );

  const character = await db.character.update({
    where: { id },
    data: updated,
  });

  return NextResponse.json({ character });
}
