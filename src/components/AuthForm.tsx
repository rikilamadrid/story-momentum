"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { AuthFormState } from "@/lib/auth/definitions";

export function AuthForm({
  action,
  submitLabel,
  altHref,
  altLabel,
}: {
  action: (state: AuthFormState, formData: FormData) => Promise<AuthFormState>;
  submitLabel: string;
  altHref: string;
  altLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-card border border-border bg-surface p-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent"
        />
        {state?.errors?.email && (
          <p className="mt-1 text-sm text-red-600">{state.errors.email[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm text-ink">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full rounded-card border border-border bg-surface p-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent"
        />
        {state?.errors?.password && (
          <p className="mt-1 text-sm text-red-600">{state.errors.password[0]}</p>
        )}
      </div>

      {state?.message && <p className="text-sm text-red-600">{state.message}</p>}

      <button
        type="submit"
        disabled={pending}
        className="motion-submit w-full rounded-card bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground disabled:opacity-40"
      >
        {pending ? "Please wait..." : submitLabel}
      </button>

      <p className="text-center text-sm text-muted">
        <Link href={altHref} className="text-accent hover:underline">
          {altLabel}
        </Link>
      </p>
    </form>
  );
}
