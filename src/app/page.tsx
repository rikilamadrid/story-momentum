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
        <p className="text-sm text-neutral-500">Loading...</p>
      </main>
    );
  }

  if (!story) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-2 text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
          Story Momentum
        </h1>
        <p className="mb-8 text-sm text-neutral-500 dark:text-neutral-400">
          Turn a vague story idea into daily writing momentum.
        </p>
        <Link
          href="/onboarding"
          className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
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
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
          Story Momentum
        </h1>
        <StreakBadge entryDates={entryDates} />
      </div>

      <div className="mb-8 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-neutral-900">
        <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          Your premise
        </h2>
        <p className="text-neutral-800 dark:text-neutral-200">{story.premise}</p>
        {story.arcSummary && (
          <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
            {story.arcSummary}
          </p>
        )}
      </div>

      <div className="mb-8 flex gap-3">
        <Link
          href="/write"
          className="flex-1 rounded-xl bg-neutral-900 px-5 py-3 text-center text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
        >
          Write today&apos;s page
        </Link>
        <Link
          href="/story"
          className="flex-1 rounded-xl border border-black/10 px-5 py-3 text-center text-sm font-medium text-neutral-700 dark:border-white/10 dark:text-neutral-300"
        >
          View story state
        </Link>
      </div>

      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        {story.entries.length} {story.entries.length === 1 ? "entry" : "entries"} so far
      </p>
    </main>
  );
}
