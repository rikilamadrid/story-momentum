type Task = {
  id: string;
  type: "full_scene" | "micro_task";
  gapTargeted: string;
  promptText: string;
  targetWordCount: number;
};

export function TaskCard({ task }: { task: Task }) {
  return (
    <div className="rounded-card border border-border bg-surface p-6 shadow-card">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-accent">
          {task.type === "micro_task" ? "Quick task" : "Today's task"}
        </span>
        <span className="text-xs text-muted">~{task.targetWordCount} words</span>
      </div>
      <p className="text-lg leading-relaxed text-ink">{task.promptText}</p>
      <p className="mt-3 text-xs text-muted">Targeting: {task.gapTargeted}</p>
    </div>
  );
}
