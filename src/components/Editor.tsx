"use client";

export function Editor({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const wordCount = value.trim().length === 0 ? 0 : value.trim().split(/\s+/).length;

  return (
    <div className="rounded-2xl border border-black/10 bg-white dark:border-white/10 dark:bg-neutral-900">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "Start writing..."}
        rows={16}
        className="w-full resize-none bg-transparent p-6 text-base leading-relaxed text-neutral-900 placeholder:text-neutral-400 focus:outline-none dark:text-neutral-100"
      />
      <div className="border-t border-black/5 px-6 py-2 text-right text-xs text-neutral-400 dark:border-white/5 dark:text-neutral-500">
        {wordCount} words
      </div>
    </div>
  );
}
