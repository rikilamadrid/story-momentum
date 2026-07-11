import { AuthForm } from "@/components/AuthForm";
import { signup } from "@/app/actions/auth";

export default function SignupPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center px-6 py-12">
      <h1 className="mb-2 font-display text-3xl font-semibold text-ink">
        Story Momentum
      </h1>
      <p className="mb-8 text-sm text-muted">
        Create an account to start your own story, privately.
      </p>
      <AuthForm
        action={signup}
        submitLabel="Create account"
        altHref="/login"
        altLabel="Already have an account? Sign in"
      />
    </main>
  );
}
