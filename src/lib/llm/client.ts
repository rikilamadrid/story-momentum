import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Sonnet for reasoning-heavy steps (extraction, gap detection); callers pass
// a cheaper model id for lighter steps if they want to save on API cost.
export const DEFAULT_MODEL = "claude-sonnet-5";

export async function callClaudeJSON<T>(params: {
  system: string;
  prompt: string;
  model?: string;
  maxTokens?: number;
}): Promise<T> {
  const { system, prompt, model = DEFAULT_MODEL, maxTokens = 2048 } = params;

  const response = await anthropic.messages.create({
    model,
    max_tokens: maxTokens,
    system: `${system}\n\nRespond with ONLY valid JSON. No markdown fences, no commentary before or after.`,
    messages: [{ role: "user", content: prompt }],
  });

  // Some responses include a leading "thinking" block before the text block,
  // so find the first text block rather than assuming content[0].
  const block = response.content.find((b) => b.type === "text");
  if (!block || block.type !== "text") {
    throw new Error("Expected a text content block from Claude response");
  }

  return JSON.parse(stripMarkdownFences(block.text)) as T;
}

function stripMarkdownFences(text: string): string {
  const trimmed = text.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/);
  return fenceMatch ? fenceMatch[1] : trimmed;
}
