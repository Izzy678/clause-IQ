import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { GuestGuard } from "@/components/auth/guest-guard";

export const metadata = {
  title: "Sign in — ClauseIQ",
};

export default function LoginPage() {
  return (
    <Suspense>
      <GuestGuard>
        <div className="min-h-screen grid lg:grid-cols-2">
          <div className="relative hidden flex-col justify-between border-r border-border bg-background-secondary p-10 lg:flex">
            <Link href="/" className="font-serif text-xl tracking-tight">
              ClauseIQ
            </Link>

            <div>
              <h2 className="display text-3xl text-primary-text">
                Understand any legal
                <br />
                document in minutes.
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-secondary-text">
                Upload contracts and agreements to get summaries, clause
                extraction, and risk flags in plain English.
              </p>
            </div>

            <p className="text-xs text-muted-text">
              &copy; {new Date().getFullYear()} ClauseIQ
            </p>
          </div>

          <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
            <div className="mx-auto w-full max-w-sm">
              <div className="mb-8 lg:hidden">
                <Link
                  href="/"
                  className="mb-8 inline-block font-serif text-xl tracking-tight"
                >
                  ClauseIQ
                </Link>
              </div>

              <div className="mb-8">
                <h1 className="display text-2xl text-primary-text">
                  Welcome back
                </h1>
                <p className="mt-2 text-sm text-secondary-text">
                  Sign in to your workspace
                </p>
              </div>

              <LoginForm />
            </div>
          </div>
        </div>
      </GuestGuard>
    </Suspense>
  );
}
