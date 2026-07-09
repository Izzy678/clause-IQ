"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

export function DashboardHeader() {
  const { auth, signOut } = useAuth();

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link href="/dashboard" className="font-serif text-xl tracking-tight">
          ClauseIQ
        </Link>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-secondary-text sm:inline">
            {auth?.user.name}
          </span>
          <button
            type="button"
            onClick={() => signOut().then(() => (window.location.href = "/login"))}
            className="text-sm text-secondary-text transition-colors hover:text-primary-text"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
