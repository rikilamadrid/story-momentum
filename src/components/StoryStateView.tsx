"use client";

import { useState } from "react";
import { CharacterQuestionForm } from "./CharacterQuestionForm";

type Character = {
  id: string;
  name: string;
  role: string | null;
  traits: unknown;
  motivations: string | null;
  unknownsGaps: unknown;
};

type Thread = {
  id: string;
  description: string;
  status: "open" | "resolved" | "dormant";
};

const STATUS_COLORS: Record<Thread["status"], string> = {
  open: "bg-status-open-bg text-status-open-fg",
  resolved: "bg-status-resolved-bg text-status-resolved-fg",
  dormant: "bg-status-dormant-bg text-status-dormant-fg",
};

function toCharacterState(c: Character) {
  return {
    id: c.id,
    name: c.name,
    role: c.role,
    traits: Array.isArray(c.traits) ? (c.traits as string[]) : [],
    motivations: c.motivations,
    unknownsGaps: Array.isArray(c.unknownsGaps) ? (c.unknownsGaps as string[]) : [],
  };
}

// Deliberately minimal/functional, not a polished character-sheet editor:
// this is what the app understands about the story, surfaced for trust and
// as the demo centerpiece, not a hand-authored story bible.
export function StoryStateView({
  characters,
  threads,
  storyId,
  onCharacterSaved,
}: {
  characters: Character[];
  threads: Thread[];
  storyId: string;
  onCharacterSaved: (character: Character) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<{ id: string; text: string } | null>(
    null
  );

  function handleSaved(before: Character | null, updated: Character) {
    onCharacterSaved(updated);
    setOpenId(null);
    const beforeGaps = Array.isArray(before?.unknownsGaps)
      ? (before!.unknownsGaps as unknown[]).length
      : 0;
    const afterGaps = Array.isArray(updated.unknownsGaps)
      ? (updated.unknownsGaps as unknown[]).length
      : 0;
    const resolved = beforeGaps - afterGaps;
    const text = resolved > 0 ? `Saved — ${resolved} gap${resolved === 1 ? "" : "s"} resolved` : "Saved";
    setSavedMessage({ id: updated.id, text });
    setTimeout(() => {
      setSavedMessage((m) => (m?.id === updated.id ? null : m));
    }, 4000);
  }

  return (
    <div className="space-y-8">
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
          Characters
        </h2>
        {characters.length === 0 && (
          <p className="text-sm text-muted">No characters extracted yet.</p>
        )}
        <div className="space-y-3">
          {characters.map((c) => {
            const traits = Array.isArray(c.traits) ? (c.traits as string[]) : [];
            const gaps = Array.isArray(c.unknownsGaps) ? (c.unknownsGaps as string[]) : [];
            return (
              <div
                key={c.id}
                className="rounded-card border border-border bg-surface p-4"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="font-medium text-ink">{c.name}</h3>
                  {c.role && <span className="text-xs text-muted">{c.role}</span>}
                </div>
                {traits.length > 0 && (
                  <p className="mt-1 text-sm text-muted">{traits.join(" · ")}</p>
                )}
                {c.motivations && (
                  <p className="mt-1 text-sm text-muted">Wants: {c.motivations}</p>
                )}
                {gaps.length > 0 && (
                  <p className="mt-2 text-xs text-muted italic">
                    Unknown: {gaps.join("; ")}
                  </p>
                )}

                {openId === c.id ? (
                  <CharacterQuestionForm
                    storyId={storyId}
                    character={toCharacterState(c)}
                    onSuccess={(updated) => handleSaved(c, updated)}
                    onCancel={() => setOpenId(null)}
                  />
                ) : (
                  <button
                    onClick={() => setOpenId(c.id)}
                    className="mt-2 text-sm text-accent hover:underline"
                  >
                    {gaps.length > 0
                      ? `Answer a few questions about ${c.name}`
                      : "Add more detail"}
                  </button>
                )}
                {savedMessage?.id === c.id && (
                  <p className="mt-2 text-xs text-status-resolved-fg">{savedMessage.text}</p>
                )}
              </div>
            );
          })}
        </div>

        {openId === "new" ? (
          <CharacterQuestionForm
            storyId={storyId}
            character={null}
            onSuccess={(created) => handleSaved(null, created)}
            onCancel={() => setOpenId(null)}
          />
        ) : (
          <button
            onClick={() => setOpenId("new")}
            className="mt-3 text-sm text-accent hover:underline"
          >
            + Add a new character
          </button>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
          Plot threads
        </h2>
        {threads.length === 0 && (
          <p className="text-sm text-muted">No plot threads extracted yet.</p>
        )}
        <div className="space-y-2">
          {threads.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between rounded-card border border-border bg-surface p-4"
            >
              <p className="text-sm text-ink">{t.description}</p>
              <span
                className={`ml-3 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[t.status]}`}
              >
                {t.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
