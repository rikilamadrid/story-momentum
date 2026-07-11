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

const MISSING_API_KEY = "missing_api_key";

export default function WritePage() {
  const [storyId, setStoryId] = useState<string | null>(null);
  const [task, setTask] = useState<Task | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [blockedOnApiKey, setBlockedOnApiKey] = useState(false);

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
        if (created.status === 402) {
          setBlockedOnApiKey(true);
        } else {
          const { task: newTask } = await created.json();
          setTask(newTask);
        }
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
    if (res.status === 402) {
      setBlockedOnApiKey(true);
    } else {
      const { task: newTask } = await res.json();
      setTask(newTask);
    }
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
      if (res.status === 402) {
        throw new Error(MISSING_API_KEY);
      }
      if (!res.ok) throw new Error("Submit failed");
      const data = await res.json();
      setFeedback(data.entry.feedback);
      setJustSubmitted(true);
      setTimeout(() => setJustSubmitted(false), 1400);
    } catch (e) {
      setError(
        e instanceof Error && e.message === MISSING_API_KEY
          ? MISSING_API_KEY
          : "Something went wrong submitting your entry. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-12">
        <p className="text-sm text-muted">Loading...</p>
      </main>
    );
  }

  if (blockedOnApiKey) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-12 text-center">
        <p className="mb-4 text-muted">
          Add your Anthropic API key to generate today&apos;s task.
        </p>
        <Link
          href="/settings"
          className="rounded-card bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground"
        >
          Go to Settings
        </Link>
      </main>
    );
  }

  if (!storyId) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-12 text-center">
        <p className="mb-4 text-muted">You don&apos;t have a story yet.</p>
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
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" className="text-sm text-muted hover:underline">
          ← Dashboard
        </Link>
        {!feedback && task?.type === "full_scene" && (
          <button onClick={requestMicroTask} className="text-sm text-muted hover:underline">
            Too much today? Give me a quick task instead
          </button>
        )}
      </div>

      {task && !feedback && (
        <div className="space-y-6">
          <div className="motion-card-in">
            <TaskCard task={task} />
          </div>
          <Editor value={text} onChange={setText} placeholder="Write here..." />
          {error === MISSING_API_KEY ? (
            <p className="text-sm text-red-600">
              Add your Anthropic API key in{" "}
              <Link href="/settings" className="underline">
                Settings
              </Link>{" "}
              to submit this entry.
            </p>
          ) : (
            error && <p className="text-sm text-red-600">{error}</p>
          )}
          <button
            onClick={handleSubmit}
            disabled={submitting || !text.trim()}
            className="motion-submit flex items-center gap-2 rounded-card bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground disabled:opacity-40"
          >
            {submitting && <span className="motion-spinner" aria-hidden="true" />}
            <span role="status" aria-live="polite">
              {submitting ? "Reviewing your draft..." : "Submit"}
            </span>
          </button>
        </div>
      )}

      {feedback && (
        <div className="motion-fade-in space-y-6">
          {justSubmitted && (
            <p
              className="motion-success text-sm font-medium text-accent"
              role="status"
              aria-live="polite"
            >
              Entry saved — here&apos;s your feedback.
            </p>
          )}
          <div className="rounded-card border border-border bg-surface p-6 shadow-card">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
              Feedback
            </h2>

            {feedback.clarityNotes.length > 0 && (
              <div className="mb-4">
                <h3 className="mb-1 text-xs font-medium text-muted">Clarity</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-ink">
                  {feedback.clarityNotes.map((note, i) => (
                    <li key={i}>{note}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mb-4">
              <h3 className="mb-1 text-xs font-medium text-muted">Craft questions</h3>
              <ul className="list-inside list-disc space-y-1 text-sm text-ink">
                {feedback.craftQuestions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-1 text-xs font-medium text-muted">For next time</h3>
              <p className="text-sm text-ink">{feedback.forwardPrompt}</p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-block rounded-card bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground"
          >
            Back to dashboard
          </Link>
        </div>
      )}
    </main>
  );
}
