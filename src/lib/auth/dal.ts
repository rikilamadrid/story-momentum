import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { decryptSession, getSessionCookie } from "./session";
import { decryptApiKey } from "./apiKeyCrypto";

// Memoized per request so multiple calls (layout + page + route) only pay
// for one cookie read + JWT verify.
export const verifySession = cache(async () => {
  const token = await getSessionCookie();
  const session = await decryptSession(token);
  return session ? { userId: session.userId } : null;
});

// For Server Components/pages: redirects to /login if unauthenticated.
export async function requireSession(): Promise<{ userId: string }> {
  const session = await verifySession();
  if (!session) {
    redirect("/login");
  }
  return session;
}

// For Route Handlers: no redirect (would be meaningless for a fetch()
// caller) — returns null so the route can respond with 401 JSON.
export async function getUserId(): Promise<string | null> {
  const session = await verifySession();
  return session?.userId ?? null;
}

export const getCurrentUser = cache(async () => {
  const session = await verifySession();
  if (!session) return null;
  return db.user.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true, anthropicApiKeyCiphertext: true, createdAt: true },
  });
});

// Confirms `storyId` is owned by `userId`. Every route that receives a
// storyId from the client (body or query string) must call this before
// touching that story's data, since Prisma's Story/Character/Task/Entry
// lookups have no ownership scoping built in at the query level.
export async function verifyStoryOwnership(
  storyId: string,
  userId: string
): Promise<boolean> {
  const story = await db.story.findUnique({
    where: { id: storyId },
    select: { userId: true },
  });
  return story?.userId === userId;
}

// Characters are addressed by their own id (no storyId in the request), so
// ownership has to be checked via the parent story's userId.
export async function verifyCharacterOwnership(
  characterId: string,
  userId: string
): Promise<boolean> {
  const character = await db.character.findUnique({
    where: { id: characterId },
    select: { story: { select: { userId: true } } },
  });
  return character?.story.userId === userId;
}

// Returns the requesting user's own Anthropic API key, decrypted, or null
// if they haven't added one yet. There is no operator-wide fallback key —
// AI features are unavailable until a user supplies their own.
export async function getUserAnthropicApiKey(userId: string): Promise<string | null> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { anthropicApiKeyCiphertext: true },
  });
  if (!user?.anthropicApiKeyCiphertext) return null;
  return decryptApiKey(user.anthropicApiKeyCiphertext);
}
