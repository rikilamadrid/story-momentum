"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TaskCard } from "@/components/TaskCard";
import { Editor } from "@/components/Editor";

type Task = {
  id: string;
  type: "full_scene" | "micro_task";
  gapTargeted: string;
  promptText: string;
  targetWordCount: number;
};

type Feedback = {
  clarityNotes: string[];
  craftQuestions: string[];
  forwardPrompt: string;
};

export default function WritePage() {
  const [storyId, setStoryId] = useState<string | null>(null);
  const [task, setTask] = useState<Task | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      const storyRes = await fetch("/api/stories/current");
      const { story } = await storyRes.json();
      if (!story) {
        setLoading(false);
        return;
      }
      setStoryId(story.id);

      const taskRes = await fetch(
        `/api/tasks/today?storyId=${story.id}`
      );
      const { task: existing } = await taskRes.json();

      if (existing) {
        setTask(existing);
      } else {
        const created = await fetch("/api/tasks/today", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ storyId: story.id, type: "full_scene" }),
        });
        const { task: newTask } = await created.json();
        setTask(newTask);
      }
      setLoading(false);
    }
    init();
  }, []);

  async function requestMicroTask() {
    if (!storyId) return;
    setLoading(true);
    const res = await fetch("/api/tasks/today", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ storyId, type: "micro_task" }),
    });
    const { task: newTask } = await res.json();
    setTask(newTask);
    setLoading(false);
  }

  async function handleSubmit() {
    if (!storyId || !task || !text.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storyId, taskId: task.id, rawText: text }),
      });
      if (!res.ok) throw new Error("Submit failed");
      const data = await res.json();
      setFeedback(data.entry.feedback);
    } catch {
      setError("Something went wrong submitting your entry. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-12">
        <p className="text-sm text-neutral-500">Loading...</p>
      </main>
    );
  }

  if (!storyId) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-12 text-center">
        <p className="mb-4 text-neutral-600 dark:text-neutral-400">
          You don&apos;t have a story yet.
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

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" className="text-sm text-neutral-500 hover:underline">
          ← Dashboard
        </Link>
        {!feedback && task?.type === "full_scene" && (
          <button
            onClick={requestMicroTask}
            className="text-sm text-neutral-500 hover:underline"
          >
            Too much today? Give me a quick task instead
          </button>
        )}
      </div>

      {task && !feedback && (
        <div className="space-y-6">
          <TaskCard task={task} />
          <Editor value={text} onChange={setText} placeholder="Write here..." />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            onClick={handleSubmit}
            disabled={submitting || !text.trim()}
            className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
          >
            {submitting ? "Reviewing..." : "Submit"}
          </button>
        </div>
      )}

      {feedback && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-neutral-900">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
              Feedback
            </h2>

            {feedback.clarityNotes.length > 0 && (
              <div className="mb-4">
                <h3 className="mb-1 text-xs font-medium text-neutral-400">Clarity</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                  {feedback.clarityNotes.map((note, i) => (
                    <li key={i}>{note}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mb-4">
              <h3 className="mb-1 text-xs font-medium text-neutral-400">Craft questions</h3>
              <ul className="list-inside list-disc space-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                {feedback.craftQuestions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-1 text-xs font-medium text-neutral-400">For next time</h3>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                {feedback.forwardPrompt}
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-block rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
          >
            Back to dashboard
          </Link>
        </div>
      )}
    </main>
  );
}
