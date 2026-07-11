import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// MVP: single-user, single-active-story app. No auth yet.
export async function GET() {
  const story = await db.story.findFirst({
    where: { status: "active" },
    orderBy: { createdAt: "desc" },
    include: {
      characters: true,
      threads: true,
      entries: { orderBy: { createdAt: "desc" } },
    },
  });

  return NextResponse.json({ story });
}
