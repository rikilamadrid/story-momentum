import { NextRequest, NextResponse } from "next/server";
import { generateClarifyingQuestions } from "@/lib/llm/onboarding";

export async function POST(req: NextRequest) {
  const { premise } = await req.json();
  if (!premise || typeof premise !== "string") {
    return NextResponse.json({ error: "premise is required" }, { status: 400 });
  }

  const questions = await generateClarifyingQuestions(premise);
  return NextResponse.json({ questions });
}
