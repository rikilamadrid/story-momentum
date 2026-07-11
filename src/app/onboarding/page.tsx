"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

type Step = "premise" | "questions" | "loading";

const MISSING_API_KEY = "missing_api_key";

async function errorMessageFor(res: Response, fallback: string): Promise<string> {
  const data = await res.json().catch(() => null);
  if (data?.error === MISSING_API_KEY) return MISSING_API_KEY;
  return fallback;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("premise");
  const [premise, setPremise] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loadingLabel, setLoadingLabel] = useState("");

  async function handlePremiseSubmit() {
    if (!premise.trim()) return;
    setLoadingLabel("Generating your story questions...");
    setStep("loading");
    setError(null);
    try {
      const res = await fetch("/api/onboarding/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ premise }),
      });
      if (!res.ok) {
        throw new Error(await errorMessageFor(res, "Failed to generate questions"));
      }
      const data = await res.json();
      setQuestions(data.questions);
      setAnswers(new Array(data.questions.length).fill(""));
      setStep("questions");
    } catch (e) {
      setError(
        e instanceof Error && e.message === MISSING_API_KEY
          ? MISSING_API_KEY
          : "Something went wrong generating questions. Try again."
      );
      setStep("premise");
    }
  }

  async function handleAnswersSubmit() {
    setLoadingLabel("Setting up your story...");
    setStep("loading");
    setError(null);
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ premise, questions, answers }),
      });
      if (!res.ok) {
        throw new Error(await errorMessageFor(res, "Failed to seed story"));
      }
      await res.json();
      router.push("/");
      router.refresh();
    } catch (e) {
      setError(
        e instanceof Error && e.message === MISSING_API_KEY
          ? MISSING_API_KEY
          : "Something went wrong seeding your story. Try again."
      );
      setStep("questions");
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-12">
      <h1 className="mb-2 font-display text-3xl font-semibold text-ink">
        What&apos;s your story about?
      </h1>
      <p className="mb-8 text-sm text-muted">
        Give a rough premise — a sentence or two is enough. You&apos;ll refine it as you write.
      </p>

      {error === MISSING_API_KEY ? (
        <p className="mb-4 text-sm text-red-600">
          Add your Anthropic API key in{" "}
          <Link href="/settings" className="underline">
            Settings
          </Link>{" "}
          to use this feature.
        </p>
      ) : (
        error && <p className="mb-4 text-sm text-red-600">{error}</p>
      )}

      {step === "premise" && (
        <div className="space-y-4 motion-fade-in">
          <textarea
            value={premise}
            onChange={(e) => setPremise(e.target.value)}
            rows={4}
            placeholder="A retired detective is pulled back for one last case that turns out to be personal..."
            className="w-full rounded-card border border-border bg-surface p-4 text-ink focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            onClick={handlePremiseSubmit}
            disabled={!premise.trim()}
            className="motion-submit rounded-card bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground disabled:opacity-40"
          >
            Continue
          </button>
        </div>
      )}

      {step === "questions" && (
        <div className="space-y-6 motion-fade-in">
          {questions.map((q, i) => (
            <div key={i}>
              <label className="mb-1.5 block text-sm text-ink">{q}</label>
              <input
                value={answers[i]}
                onChange={(e) => {
                  const next = [...answers];
                  next[i] = e.target.value;
                  setAnswers(next);
                }}
                className="w-full rounded-card border border-border bg-surface p-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          ))}
          <button
            onClick={handleAnswersSubmit}
            className="motion-submit rounded-card bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground"
          >
            Start writing
          </button>
        </div>
      )}

      {step === "loading" && (
        <div
          className="motion-fade-in flex items-center gap-3 text-sm text-muted"
          role="status"
          aria-live="polite"
        >
          <span className="motion-spinner" aria-hidden="true" />
          <span>{loadingLabel}</span>
        </div>
      )}
    </main>
  );
}
