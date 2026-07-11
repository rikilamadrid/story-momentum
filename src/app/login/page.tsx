import { AuthForm } from "@/components/AuthForm";
import { Logo } from "@/components/Logo";
import { login } from "@/app/actions/auth";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6 py-12">
      <Logo className="mb-4 h-10 w-10 rounded-lg" />
      <h1 className="mb-2 font-display text-3xl font-semibold text-ink">
        Welcome back
      </h1>
      <p className="mb-8 text-sm text-muted">Sign in to keep your writing streak going.</p>
      <AuthForm
        action={login}
        submitLabel="Sign in"
        altHref="/signup"
        altLabel="Don't have an account? Sign up"
      />
    </main>
  );
}
