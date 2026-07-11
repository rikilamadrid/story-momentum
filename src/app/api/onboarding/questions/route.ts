import { NextRequest, NextResponse } from "next/server";
import { generateClarifyingQuestions } from "@/lib/llm/onboarding";
import { getUserId, getUserAnthropicApiKey } from "@/lib/auth/dal";
import { unauthorizedResponse, missingApiKeyResponse } from "@/lib/auth/apiResponses";

export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) return unauthorizedResponse();

  const apiKey = await getUserAnthropicApiKey(userId);
  if (!apiKey) return missingApiKeyResponse();

  const { premise } = await req.json();
  if (!premise || typeof premise !== "string") {
    return NextResponse.json({ error: "premise is required" }, { status: 400 });
  }

  const questions = await generateClarifyingQuestions(premise, apiKey);
  return NextResponse.json({ questions });
}
