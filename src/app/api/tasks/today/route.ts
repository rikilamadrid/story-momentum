import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { loadStoryBible } from "@/lib/storyBible";
import { topGap } from "@/lib/llm/gapDetection";
import { generateTask } from "@/lib/llm/taskGeneration";
import type { TaskType } from "@/lib/types";
import { getUserId, getUserAnthropicApiKey, verifyStoryOwnership } from "@/lib/auth/dal";
import {
  unauthorizedResponse,
  forbiddenResponse,
  missingApiKeyResponse,
} from "@/lib/auth/apiResponses";

export async function GET(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) return unauthorizedResponse();

  const storyId = req.nextUrl.searchParams.get("storyId");
  if (!storyId) {
    return NextResponse.json({ error: "storyId is required" }, { status: 400 });
  }

  if (!(await verifyStoryOwnership(storyId, userId))) {
    return forbiddenResponse();
  }

  const existing = await db.task.findFirst({
    where: { storyId, status: "assigned" },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ task: existing });
}

export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) return unauthorizedResponse();

  const { storyId, type } = (await req.json()) as { storyId?: string; type?: TaskType };
  if (!storyId) {
    return NextResponse.json({ error: "storyId is required" }, { status: 400 });
  }

  if (!(await verifyStoryOwnership(storyId, userId))) {
    return forbiddenResponse();
  }

  const existing = await db.task.findFirst({
    where: { storyId, status: "assigned" },
    orderBy: { createdAt: "desc" },
  });
  if (existing) {
    return NextResponse.json({ task: existing });
  }

  const apiKey = await getUserAnthropicApiKey(userId);
  if (!apiKey) return missingApiKeyResponse();

  const bible = await loadStoryBible(storyId);
  const gap = topGap(bible);
  const generated = await generateTask(bible, gap, type ?? "full_scene", apiKey);

  const task = await db.task.create({
    data: {
      storyId,
      type: generated.type,
      gapTargeted: generated.gapTargeted,
      promptText: generated.promptText,
      targetWordCount: generated.targetWordCount,
      status: "assigned",
    },
  });

  return NextResponse.json({ task });
}
