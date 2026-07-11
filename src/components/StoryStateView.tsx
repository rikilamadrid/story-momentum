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
  open: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  resolved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
  dormant: "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400",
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
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          Characters
        </h2>
        {characters.length === 0 && (
          <p className="text-sm text-neutral-400">No characters extracted yet.</p>
        )}
        <div className="space-y-3">
          {characters.map((c) => {
            const traits = Array.isArray(c.traits) ? (c.traits as string[]) : [];
            const gaps = Array.isArray(c.unknownsGaps) ? (c.unknownsGaps as string[]) : [];
            return (
              <div
                key={c.id}
                className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-neutral-900"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="font-medium text-neutral-900 dark:text-neutral-100">{c.name}</h3>
                  {c.role && (
                    <span className="text-xs text-neutral-400">{c.role}</span>
                  )}
                </div>
                {traits.length > 0 && (
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    {traits.join(" · ")}
                  </p>
                )}
                {c.motivations && (
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    Wants: {c.motivations}
                  </p>
                )}
                {gaps.length > 0 && (
                  <p className="mt-2 text-xs text-neutral-400 italic">
                    Unknown: {gaps.join("; ")}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          Plot threads
        </h2>
        {threads.length === 0 && (
          <p className="text-sm text-neutral-400">No plot threads extracted yet.</p>
        )}
        <div className="space-y-2">
          {threads.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between rounded-xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-neutral-900"
            >
              <p className="text-sm text-neutral-700 dark:text-neutral-300">{t.description}</p>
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
