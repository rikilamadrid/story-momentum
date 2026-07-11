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
    <div className="inline-flex items-center gap-2 rounded-full border border-orange-300/50 bg-orange-50 px-4 py-1.5 text-sm font-medium text-orange-700 dark:border-orange-400/30 dark:bg-orange-950/40 dark:text-orange-300">
      <span aria-hidden>🔥</span>
      <span>{streak === 0 ? "Start your streak today" : `${streak} day streak`}</span>
    </div>
  );
}
