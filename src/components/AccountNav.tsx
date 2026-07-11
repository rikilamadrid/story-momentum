import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/dal";
import { logout } from "@/app/actions/auth";

// Display-only: not a security boundary. Route access is already gated by
// src/proxy.ts (optimistic) and each route/action's own DAL check (secure).
export async function AccountNav() {
  const user = await getCurrentUser();
  if (!user) return null;

  return (
    <div className="flex items-center justify-end gap-4 border-b border-border px-6 py-3 text-sm text-muted">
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
  );
}
