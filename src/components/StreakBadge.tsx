function computeStreak(entryDates: Date[]): number {
  if (entryDates.length === 0) return 0;

  const days = new Set(
    entryDates.map((d) => new Date(d).toDateString())
  );

  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  while (days.has(cursor.toDateString())) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function StreakBadge({ entryDates }: { entryDates: Date[] }) {
  const streak = computeStreak(entryDates);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
      <span aria-hidden>🔥</span>
      <span>{streak === 0 ? "Start your streak today" : `${streak} day streak`}</span>
    </div>
  );
}
