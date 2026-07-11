import { NextResponse } from "next/server";
import { db } from "@/lib/db";

const ENTRY_SNIPPET_LENGTH = 200;

// MVP: single-user, single-active-story app. No auth yet.
export async function GET() {
  const story = await db.story.findFirst({
    where: { status: "active" },
    orderBy: { createdAt: "desc" },
    include: {
      characters: true,
      threads: true,
      entries: {
        orderBy: { createdAt: "desc" },
        select: { id: true, dayNumber: true, createdAt: true, rawText: true },
      },
    },
  });

  if (!story) {
    return NextResponse.json({ story });
  }

  // Dashboard/streak use case only needs dates and a short snippet, not the
  // full entry text, so trim it here rather than shipping every entry in
  // full over the wire.
  const entries = story.entries.map((entry) => ({
    ...entry,
    rawText:
      entry.rawText.length > ENTRY_SNIPPET_LENGTH
        ? `${entry.rawText.slice(0, ENTRY_SNIPPET_LENGTH)}…`
        : entry.rawText,
  }));

  return NextResponse.json({ story: { ...story, entries } });
}
