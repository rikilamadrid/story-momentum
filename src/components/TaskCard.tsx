type Task = {
  id: string;
  type: "full_scene" | "micro_task";
  gapTargeted: string;
  promptText: string;
  targetWordCount: number;
};

export function TaskCard({ task }: { task: Task }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-neutral-900">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
          {task.type === "micro_task" ? "Quick task" : "Today's task"}
        </span>
        <span className="text-xs text-neutral-500 dark:text-neutral-400">
          ~{task.targetWordCount} words
        </span>
      </div>
      <p className="text-lg leading-relaxed text-neutral-900 dark:text-neutral-100">
        {task.promptText}
      </p>
      <p className="mt-3 text-xs text-neutral-400 dark:text-neutral-500">
        Targeting: {task.gapTargeted}
      </p>
    </div>
  );
}
