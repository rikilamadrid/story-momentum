"use client";

import { useActionState } from "react";
import { updateApiKey, removeApiKey } from "@/app/actions/settings";

export function ApiKeyForm({ maskedKey }: { maskedKey: string | null }) {
  const [state, formAction, pending] = useActionState(updateApiKey, undefined);

  return (
    <div className="space-y-4">
      {maskedKey && (
        <p className="text-sm text-ink">
          Current key: <span className="font-mono">{maskedKey}</span>
        </p>
      )}

      <form action={formAction} className="space-y-3">
        <label htmlFor="apiKey" className="block text-sm text-ink">
          {maskedKey ? "Replace key" : "Add your Anthropic API key"}
        </label>
        <input
          id="apiKey"
          name="apiKey"
          type="password"
          placeholder="sk-ant-..."
          autoComplete="off"
          className="w-full rounded-card border border-border bg-bg p-3 font-mono text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
        />
        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
        <button
          type="submit"
          disabled={pending}
          className="motion-submit rounded-card bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground disabled:opacity-40"
        >
          {pending ? "Saving..." : maskedKey ? "Update key" : "Save key"}
        </button>
      </form>

      {maskedKey && (
        <form action={removeApiKey}>
          <button type="submit" className="text-sm text-red-600 hover:underline">
            Remove key
          </button>
        </form>
      )}
    </div>
  );
}
