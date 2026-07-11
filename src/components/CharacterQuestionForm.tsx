"use client";

import { useId, useRef, useState } from "react";
import { generateCharacterQuestions } from "@/lib/characterQuestions";
import type { CharacterAnswer, CharacterState } from "@/lib/types";

type CharacterRecord = {
  id: string;
  name: string;
  role: string | null;
  traits: unknown;
  motivations: string | null;
  unknownsGaps: unknown;
};

export function CharacterQuestionForm({
  storyId,
  character,
  onSuccess,
  onCancel,
}: {
  storyId: string;
  character: CharacterState | null;
  onSuccess: (character: CharacterRecord) => void;
  onCancel: () => void;
}) {
  const formId = useId();
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const questions = generateCharacterQuestions(character);

  const [name, setName] = useState("");
  const [values, setValues] = useState<string[]>(() => questions.map(() => ""));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!character && !name.trim()) {
      setError("Name is required.");
      return;
    }

    const answers: CharacterAnswer[] = questions
      .map((q, i) => ({ field: q.field, value: values[i], gapText: q.gapText }))
      .filter((a) => a.value.trim().length > 0);

    if (answers.length === 0) {
      setError("Answer at least one question.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(
        character ? `/api/characters/${character.id}` : "/api/characters",
        {
          method: character ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            character ? { answers } : { storyId, name, answers }
          ),
        }
      );
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      onSuccess(data.character);
    } catch {
      setError("Something went wrong saving that. Your answers are still here — try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-3 space-y-4 rounded-card border border-border bg-bg p-4 motion-fade-in"
    >
      {error && <p className="text-sm text-red-600">{error}</p>}

      {!character && (
        <div>
          <label htmlFor={`${formId}-name`} className="mb-1.5 block text-sm text-ink">
            Character name
          </label>
          <input
            id={`${formId}-name`}
            ref={firstFieldRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-card border border-border bg-surface p-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      )}

      {questions.map((q, i) => (
        <div key={q.id}>
          <label htmlFor={`${formId}-${q.id}`} className="mb-1.5 block text-sm text-ink">
            {q.prompt}
          </label>
          <input
            id={`${formId}-${q.id}`}
            ref={character && i === 0 ? firstFieldRef : undefined}
            value={values[i]}
            onChange={(e) => {
              const next = [...values];
              next[i] = e.target.value;
              setValues(next);
            }}
            className="w-full rounded-card border border-border bg-surface p-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      ))}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="motion-submit rounded-card bg-accent px-4 py-2 text-sm font-medium text-accent-foreground disabled:opacity-40"
        >
          {submitting ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="text-sm text-muted hover:underline"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
