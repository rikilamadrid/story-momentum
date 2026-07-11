"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { StreakBadge } from "@/components/StreakBadge";

export default function DashboardPage() {
  const [story, setStory] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/stories/current")
      .then((r) => r.json())
      .then((data) => {
        setStory(data.story);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-12">
        <p className="text-sm text-muted">Loading...</p>
      </main>
    );
  }

  if (!story) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-2 font-display text-3xl font-semibold text-ink">
          Story Momentum
        </h1>
        <p className="mb-8 text-sm text-muted">
          Turn a vague story idea into daily writing momentum.
        </p>
        <Link
          href="/onboarding"
          className="rounded-card bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground"
        >
          Start a story
        </Link>
      </main>
    );
  }

  const entryDates = story.entries.map((e: { createdAt: string }) => new Date(e.createdAt));

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold text-ink">
          Story Momentum
        </h1>
        <StreakBadge entryDates={entryDates} />
      </div>

      <div className="mb-8 rounded-card border border-border bg-surface p-6 shadow-card">
        <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
          Your premise
        </h2>
        <p className="text-ink">{story.premise}</p>
        {story.arcSummary && (
          <p className="mt-3 text-sm text-muted">{story.arcSummary}</p>
        )}
      </div>

      <div className="mb-8 flex gap-3">
        <Link
          href="/write"
          className="flex-1 rounded-card bg-accent px-5 py-3 text-center text-sm font-medium text-accent-foreground"
        >
          Write today&apos;s page
        </Link>
        <Link
          href="/story"
          className="flex-1 rounded-card border border-border px-5 py-3 text-center text-sm font-medium text-ink"
        >
          View story state
        </Link>
      </div>

      <p className="text-sm text-muted">
        {story.entries.length} {story.entries.length === 1 ? "entry" : "entries"} so far
      </p>
    </main>
  );
}
