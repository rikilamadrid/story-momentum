import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { loadStoryBible, saveStoryBible } from "@/lib/storyBible";
import { extractStoryUpdates, mergeExtractionIntoStoryBible } from "@/lib/llm/extraction";
import { generateFeedback } from "@/lib/llm/feedback";
import { getUserId, getUserAnthropicApiKey, verifyStoryOwnership } from "@/lib/auth/dal";
import {
  unauthorizedResponse,
  forbiddenResponse,
  missingApiKeyResponse,
} from "@/lib/auth/apiResponses";

export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) return unauthorizedResponse();

  const apiKey = await getUserAnthropicApiKey(userId);
  if (!apiKey) return missingApiKeyResponse();

  const { storyId, taskId, rawText } = (await req.json()) as {
    storyId?: string;
    taskId?: string;
    rawText?: string;
  };

  if (!storyId || !taskId || !rawText) {
    return NextResponse.json(
      { error: "storyId, taskId, and rawText are required" },
      { status: 400 }
    );
  }

  if (!(await verifyStoryOwnership(storyId, userId))) {
    return forbiddenResponse();
  }

  const dayNumber = (await db.entry.count({ where: { storyId } })) + 1;

  const bible = await loadStoryBible(storyId);
  const extraction = await extractStoryUpdates(bible, rawText, apiKey);
  const mergedBible = mergeExtractionIntoStoryBible(bible, extraction);
  await saveStoryBible(mergedBible);

  const feedback = await generateFeedback(mergedBible, rawText, extraction, apiKey);

  const entry = await db.entry.create({
    data: {
      storyId,
      taskId,
      dayNumber,
      rawText,
      feedback: {
        create: {
          clarityNotes: feedback.clarityNotes,
          craftQuestions: feedback.craftQuestions,
          forwardPrompt: feedback.forwardPrompt,
        },
      },
    },
    include: { feedback: true },
  });

  await db.task.update({ where: { id: taskId }, data: { status: "reviewed" } });

  return NextResponse.json({ entry, changeSummary: extraction.changeSummary });
}
