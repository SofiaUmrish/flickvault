
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import {Mail, CalendarDays, Heart, UserRound, LockKeyhole, ChevronRight} from "lucide-react";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function AccountPage() {

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  const response = await fetch(`${process.env.BACKEND_URL}/api/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    redirect("/login");
  }

  const user = await response.json();

  const joinedAt = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });


  return (
    <section className="relative min-h-screen overflow-hidden px-4 py-6 sm:py-12">

      <div className="pointer-events-none absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[130px]" />

      <div className="relative mx-auto max-w-5xl">

        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Personal space
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            My Account
          </h1>

          <p className="mt-2 text-muted">
            Manage your profile and keep track of your movie collection.
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-border bg-surface p-6 shadow-lg sm:p-8">

          <div className="flex flex-col items-center gap-5 sm:flex-row">

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-accent/15 text-3xl font-bold text-accent ring-2 ring-accent/30">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold text-foreground">
                {user.name}
              </h2>

              <div className="mt-2 flex flex-col items-center gap-2 text-sm text-muted sm:items-start">

                <span className="flex items-center gap-2">
                  <Mail size={16} />
                  {user.email}
                </span>

                <span className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  Member since {joinedAt}
                </span>

              </div>
            </div>

          </div>
        </div>


        <div className="mb-8">
          <h2 className="mb-5 text-xl font-bold text-foreground">
            Account Settings
          </h2>

          <div className="overflow-hidden rounded-2xl border border-border bg-surface">

            <button
              type="button"
              className="group flex w-full items-center justify-between border-b border-border p-5 text-left transition-colors hover:bg-surface-hover"
            >
              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-accent/10 p-3 text-accent">
                  <UserRound size={20} />
                </div>

                <div>
                  <p className="font-semibold text-foreground">
                    Edit Profile
                  </p>

                  <p className="mt-1 text-sm text-muted">
                    Update your personal information
                  </p>
                </div>

              </div>

              <ChevronRight
                size={20}
                className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
              />
            </button>

            <button
              type="button"
              className="group flex w-full items-center justify-between border-b border-border p-5 text-left transition-colors hover:bg-surface-hover"
            >
              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-accent/10 p-3 text-accent">
                  <LockKeyhole size={20} />
                </div>

                <div>
                  <p className="font-semibold text-foreground">
                    Change Password
                  </p>

                  <p className="mt-1 text-sm text-muted">
                    Update your account password
                  </p>
                </div>

              </div>

              <ChevronRight
                size={20}
                className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
              />
            </button>

            <Link
              href="/watchlist"
              className="group flex items-center justify-between p-5 transition-colors hover:bg-surface-hover"
            >
              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-accent/10 p-3 text-accent">
                  <Heart size={20} />
                </div>

                <div>
                  <p className="font-semibold text-foreground">
                    My Watchlist
                  </p>

                  <p className="mt-1 text-sm text-muted">
                    View your saved movies and shows
                  </p>
                </div>

              </div>

              <ChevronRight
                size={20}
                className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
              />
            </Link>

          </div>
        </div>

        <div className="flex justify-center border-t border-border pt-8">
            <LogoutButton />
        </div>

      </div>
    </section>
  );
}
