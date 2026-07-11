import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/dal";
import { logout } from "@/app/actions/auth";
import { Logo } from "@/components/Logo";

// Display-only: not a security boundary. Route access is already gated by
// src/proxy.ts (optimistic) and each route/action's own DAL check (secure).
export async function AccountNav() {
  const user = await getCurrentUser();
  if (!user) return null;

  return (
    <div className="flex items-center justify-between border-b border-border px-6 py-3 text-sm text-muted">
      <Link href="/" className="flex items-center gap-2 text-ink hover:opacity-80">
        <Logo className="h-6 w-6 rounded-md" />
        <span className="font-display text-base font-semibold">Story Momentum</span>
      </Link>
      <div className="flex items-center gap-4">
        <Link href="/settings" className="hover:underline">
          Settings
        </Link>
        <span>{user.email}</span>
        <form action={logout}>
          <button type="submit" className="hover:underline">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
