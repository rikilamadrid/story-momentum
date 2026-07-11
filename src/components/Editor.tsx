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
    <div className="rounded-card border border-border bg-surface">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "Start writing..."}
        rows={16}
        className="w-full resize-none bg-transparent p-6 text-base leading-relaxed text-ink placeholder:text-muted focus:outline-none"
      />
      <div className="border-t border-border px-6 py-2 text-right text-xs text-muted">
        {wordCount} words
      </div>
    </div>
  );
}
