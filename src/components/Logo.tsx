export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" rx="16" fill="var(--accent)" />
      <path
        d="M32 10
           C 22 22, 18 30, 20 39
           C 21.5 47, 27.5 52, 32 52
           C 36.5 52, 42.5 47, 44 39
           C 46 29, 39 23, 38 19
           C 38.5 24, 35.5 26, 34.5 24.5
           C 36.5 18, 34.5 13.5, 32 10 Z"
        fill="var(--accent-foreground)"
      />
    </svg>
  );
}
