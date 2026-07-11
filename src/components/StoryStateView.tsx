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

// Deliberately minimal/functional, not a polished character-sheet editor:
// this is what the app understands about the story, surfaced for trust and
// as the demo centerpiece, not a hand-authored story bible.
export function StoryStateView({
  characters,
  threads,
}: {
  characters: Character[];
  threads: Thread[];
}) {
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
              </div>
            );
          })}
        </div>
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
