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
        <p className="text-sm text-muted">Loading...</p>
      </main>
    );
  }

  if (!story) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-12 text-center">
        <p className="mb-4 text-muted">No story yet.</p>
        <Link
          href="/onboarding"
          className="rounded-card bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground"
        >
          Start a story
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <Link href="/" className="mb-6 inline-block text-sm text-muted hover:underline">
        ← Dashboard
      </Link>
      <h1 className="mb-1 font-display text-3xl font-semibold text-ink">
        What the app understands about your story
      </h1>
      <p className="mb-8 text-sm text-muted">{story.premise}</p>
      <StoryStateView
        characters={story.characters}
        threads={story.threads}
        storyId={story.id}
        onCharacterSaved={(character: { id: string }) => {
          setStory((prev: { characters: { id: string }[] } & Record<string, unknown>) => {
            const characters = prev.characters.some((c) => c.id === character.id)
              ? prev.characters.map((c) => (c.id === character.id ? character : c))
              : [...prev.characters, character];
            return { ...prev, characters };
          });
        }}
      />
    </main>
  );
}
