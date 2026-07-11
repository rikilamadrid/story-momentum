"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth/dal";
import { encryptApiKey } from "@/lib/auth/apiKeyCrypto";

export type ApiKeyFormState = { error?: string } | undefined;

export async function updateApiKey(
  _state: ApiKeyFormState,
  formData: FormData
): Promise<ApiKeyFormState> {
  const { userId } = await requireSession();
  const apiKey = String(formData.get("apiKey") ?? "").trim();

  if (!apiKey) {
    return { error: "API key is required." };
  }
  if (!apiKey.startsWith("sk-ant-")) {
    return { error: "That doesn't look like an Anthropic API key (expected it to start with sk-ant-)." };
  }

  await db.user.update({
    where: { id: userId },
    data: { anthropicApiKeyCiphertext: encryptApiKey(apiKey) },
  });

  revalidatePath("/settings");
}

export async function removeApiKey(): Promise<void> {
  const { userId } = await requireSession();
  await db.user.update({
    where: { id: userId },
    data: { anthropicApiKeyCiphertext: null },
  });
  revalidatePath("/settings");
}
