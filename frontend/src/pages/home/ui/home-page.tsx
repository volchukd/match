"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import AppButton from "@/shared/ui/button/AppButton";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";

export default function HomePage() {
  const { data: session, status } = useSession();
  const t = useTranslations();
  const displayName = session?.user?.name ?? session?.user?.email;

  return (
    <main className="min-h-screen bg-surface-base text-fg px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {status === "authenticated" && displayName ? (
          <p className="mb-6 text-sm text-fg-secondary">
            {t("home.signedInAs")} <span className="font-medium text-fg">{displayName}</span>
          </p>
        ) : null}

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-tight">{t("home.title")}</h1>
          <div className="flex flex-wrap items-center justify-end gap-3">
            <LocaleSwitcher />
            {status === "authenticated" ? (
              <AppButton
                type="button"
                variant="secondary"
                className="min-h-9 text-sm sm:min-h-10"
                onClick={() => void signOut({ callbackUrl: "/login" })}
              >
                {t("common.signOut")}
              </AppButton>
            ) : null}
            <Link
              href="/admin"
              className="text-sm text-fg-secondary hover:text-fg transition-colors"
            >
              {t("common.openAdmin")}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
