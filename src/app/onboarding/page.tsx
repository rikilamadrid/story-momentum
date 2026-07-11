"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Step = "premise" | "questions" | "loading";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("premise");
  const [premise, setPremise] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function handlePremiseSubmit() {
    if (!premise.trim()) return;
    setStep("loading");
    setError(null);
    try {
      const res = await fetch("/api/onboarding/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ premise }),
      });
      if (!res.ok) throw new Error("Failed to generate questions");
      const data = await res.json();
      setQuestions(data.questions);
      setAnswers(new Array(data.questions.length).fill(""));
      setStep("questions");
    } catch {
      setError("Something went wrong generating questions. Try again.");
      setStep("premise");
    }
  }

  async function handleAnswersSubmit() {
    setStep("loading");
    setError(null);
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ premise, questions, answers }),
      });
      if (!res.ok) throw new Error("Failed to seed story");
      await res.json();
      router.push("/");
      router.refresh();
    } catch {
      setError("Something went wrong seeding your story. Try again.");
      setStep("questions");
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-12">
      <h1 className="mb-2 text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
        What&apos;s your story about?
      </h1>
      <p className="mb-8 text-sm text-neutral-500 dark:text-neutral-400">
        Give a rough premise — a sentence or two is enough. You&apos;ll refine it as you write.
      </p>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      {step === "premise" && (
        <div className="space-y-4">
          <textarea
            value={premise}
            onChange={(e) => setPremise(e.target.value)}
            rows={4}
            placeholder="A retired detective is pulled back for one last case that turns out to be personal..."
            className="w-full rounded-xl border border-black/10 bg-white p-4 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-100"
          />
          <button
            onClick={handlePremiseSubmit}
            disabled={!premise.trim()}
            className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-40 dark:bg-white dark:text-neutral-900"
          >
            Continue
          </button>
        </div>
      )}

      {step === "questions" && (
        <div className="space-y-6">
          {questions.map((q, i) => (
            <div key={i}>
              <label className="mb-1.5 block text-sm text-neutral-700 dark:text-neutral-300">
                {q}
              </label>
              <input
                value={answers[i]}
                onChange={(e) => {
                  const next = [...answers];
                  next[i] = e.target.value;
                  setAnswers(next);
                }}
                className="w-full rounded-xl border border-black/10 bg-white p-3 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-100"
              />
            </div>
          ))}
          <button
            onClick={handleAnswersSubmit}
            className="rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
          >
            Start writing
          </button>
        </div>
      )}

      {step === "loading" && (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Thinking...</p>
      )}
    </main>
  );
}
