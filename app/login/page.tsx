
import Link from "next/link";
import { Film } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-4 py-6">

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" />

      <div className="relative w-full max-w-md">

        <Link
          href="/"
          className="mb-6 flex items-center justify-center gap-2"
        >
          <Film size={30} className="text-accent" />
          <span className="text-2xl font-bold tracking-tight text-foreground">
            FLICKVAULT
          </span>
        </Link>

        <div className="rounded-2xl border border-border bg-surface p-7 shadow-2xl shadow-black/10 sm:p-9">

          <div className="mb-8 text-center">
            <h1 className="mb-2 text-3xl font-bold tracking-tight text-foreground">
              Welcome back
            </h1>
            <p className="text-sm text-muted">
              Sign in to continue your movie journey.
            </p>
          </div>

          <LoginForm />

          <div className="mt-7 border-t border-border pt-6 text-center">
            <p className="text-sm text-muted">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-accent transition-colors hover:text-accent/80"
              >
                Create account
              </Link>
            </p>
          </div>

        </div>

        <p className="mt-6 text-center text-xs text-muted">
          Your personal space for movies and TV shows.
        </p>

      </div>
    </section>
  );
}