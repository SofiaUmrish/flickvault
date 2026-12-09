
import Link from "next/link";
import { Film } from "lucide-react";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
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
              Create account
            </h1>
            <p className="text-sm text-muted">
              Join FlickVault and build your personal watchlist.
            </p>
          </div>

          <RegisterForm />

          <div className="mt-7 border-t border-border pt-6 text-center">
            <p className="text-sm text-muted">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-accent transition-colors hover:text-accent/80"
              >
                Sign in
              </Link>
            </p>
          </div>

        </div>

        <p className="mt-6 text-center text-xs text-muted">
          Discover. Save. Enjoy your favorite movies.
        </p>

      </div>
    </section>
  );
}
