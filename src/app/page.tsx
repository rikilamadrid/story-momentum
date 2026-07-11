"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { StreakBadge } from "@/components/StreakBadge";

type RecentEntry = {
  id: string;
  dayNumber: number;
  createdAt: string;
  rawText: string;
};

type TaskPreview = {
  id: string;
  gapTargeted: string;
} | null;

type DashboardStory = {
  id: string;
  premise: string;
  arcSummary?: string | null;
  entries: RecentEntry[];
  threads: { id: string; description: string; status: string }[];
};

export default function DashboardPage() {
  const [story, setStory] = useState<DashboardStory | null>(null);
  const [loading, setLoading] = useState(true);
  const [taskPreview, setTaskPreview] = useState<TaskPreview>(null);

  useEffect(() => {
    fetch("/api/stories/current")
      .then((r) => r.json())
      .then((data) => {
        setStory(data.story);
        setLoading(false);
        if (data.story) {
          fetch(`/api/tasks/today?storyId=${data.story.id}`)
            .then((r) => r.json())
            .then((taskData) => setTaskPreview(taskData.task));
        }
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

  const entryDates = story.entries.map((e) => new Date(e.createdAt));
  const recentEntries = story.entries.slice(0, 3);
  const openThreads = story.threads.filter((t) => t.status === "open");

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

      {taskPreview && (
        <div className="mb-8 rounded-card border border-border bg-surface p-6 shadow-card">
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
            Today&apos;s task targets
          </h2>
          <p className="text-sm text-ink">{taskPreview.gapTargeted}</p>
        </div>
      )}

      <div className="mb-8 rounded-card border border-border bg-surface p-6 shadow-card">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
            Recent entries
          </h2>
          <Link href="/story" className="text-xs text-muted hover:underline">
            See all
          </Link>
        </div>
        {recentEntries.length === 0 ? (
          <p className="text-sm text-muted">No entries yet.</p>
        ) : (
          <ul className="space-y-3">
            {recentEntries.map((entry) => (
              <li key={entry.id}>
                <p className="text-xs text-muted">
                  {new Date(entry.createdAt).toLocaleDateString()}
                </p>
                <p className="text-sm text-ink">{entry.rawText}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mb-8 rounded-card border border-border bg-surface p-6 shadow-card">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
            Open threads
          </h2>
          <Link href="/story" className="text-xs text-muted hover:underline">
            See all
          </Link>
        </div>
        {openThreads.length === 0 ? (
          <p className="text-sm text-muted">No open threads.</p>
        ) : (
          <>
            <p className="mb-2 text-sm text-ink">
              {openThreads.length} open{" "}
              {openThreads.length === 1 ? "thread" : "threads"}
            </p>
            <ul className="list-inside list-disc space-y-1 text-sm text-muted">
              {openThreads.slice(0, 3).map((thread) => (
                <li key={thread.id}>{thread.description}</li>
              ))}
            </ul>
          </>
        )}
      </div>

      <p className="text-sm text-muted">
        {story.entries.length} {story.entries.length === 1 ? "entry" : "entries"} so far
      </p>
    </main>
  );
}
