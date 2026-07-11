import Link from "next/link";
import { requireSession, getCurrentUser } from "@/lib/auth/dal";
import { decryptApiKey, maskApiKey } from "@/lib/auth/apiKeyCrypto";
import { ApiKeyForm } from "@/components/ApiKeyForm";

export default async function SettingsPage() {
  await requireSession();
  const user = await getCurrentUser();
  const maskedKey = user?.anthropicApiKeyCiphertext
    ? maskApiKey(decryptApiKey(user.anthropicApiKeyCiphertext))
    : null;

  return (
    <main className="mx-auto max-w-xl px-6 py-12">
      <Link href="/" className="mb-6 inline-block text-sm text-muted hover:underline">
        ← Dashboard
      </Link>
      <h1 className="mb-2 font-display text-3xl font-semibold text-ink">Settings</h1>
      <p className="mb-8 text-sm text-muted">{user?.email}</p>

      <div className="rounded-card border border-border bg-surface p-6 shadow-card">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">
          Anthropic API key
        </h2>
        <p className="mb-4 text-sm text-muted">
          Story Momentum uses your own Anthropic API key for all AI features
          (onboarding questions, task generation, and feedback) — usage and
          billing run against your Anthropic account, not ours. Your key is
          encrypted at rest and never shown again once saved.
        </p>
        <ApiKeyForm maskedKey={maskedKey} />
      </div>
    </main>
  );
}
