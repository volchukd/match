"use client";

import { useEffect } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { fetchItems } from "@/store/slices/exampleSlice";
import AppButton from "@/shared/ui/button/AppButton";

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { data: session, status } = useSession();
  const { items, loading, error } = useAppSelector((state) => state.example);

  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  const displayName = session?.user?.name ?? session?.user?.email;

  return (
    <main className="min-h-screen bg-surface-base text-fg px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {status === "authenticated" && displayName ? (
          <p className="mb-6 text-sm text-fg-secondary">
            Signed in as <span className="font-medium text-fg">{displayName}</span>
          </p>
        ) : null}

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Users</h1>
          <div className="flex flex-wrap items-center justify-end gap-3">
            {status === "authenticated" ? (
              <AppButton
                type="button"
                variant="secondary"
                className="min-h-9 text-sm sm:min-h-10"
                onClick={() => void signOut({ callbackUrl: "/login" })}
              >
                Sign out
              </AppButton>
            ) : null}
            <Link
              href="/admin"
              className="text-sm text-fg-secondary hover:text-fg transition-colors"
            >
              Open Admin
            </Link>
          </div>
        </div>

        {loading && <p className="text-fg-muted text-sm">Loading...</p>}

        {error && <p className="text-danger text-sm">Error: {error}</p>}

        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="bg-surface-muted border border-border rounded-xl px-5 py-4 flex items-center justify-between"
            >
              <span className="font-medium">{item.name}</span>
              <span className="text-fg-secondary text-sm">{item.email}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
