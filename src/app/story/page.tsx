"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { StoryStateView } from "@/components/StoryStateView";

export default function StoryPage() {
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
      <main className="mx-auto max-w-2xl px-6 py-12 text-center">
        <p className="mb-4 text-neutral-600 dark:text-neutral-400">No story yet.</p>
        <Link
          href="/onboarding"
          className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
        >
          Start a story
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <Link href="/" className="mb-6 inline-block text-sm text-neutral-500 hover:underline">
        ← Dashboard
      </Link>
      <h1 className="mb-1 text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
        What the app understands about your story
      </h1>
      <p className="mb-8 text-sm text-neutral-500 dark:text-neutral-400">{story.premise}</p>
      <StoryStateView characters={story.characters} threads={story.threads} />
    </main>
  );
}
