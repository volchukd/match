"use client";

import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import AppButton from "@/shared/ui/button/AppButton";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";

export default function ProfileToolbar() {
  const t = useTranslations();

  return (
    <div className="flex shrink-0 flex-wrap items-center justify-end gap-3">
      <LocaleSwitcher />
      <AppButton
        type="button"
        variant="secondary"
        className="min-h-9 text-sm sm:min-h-10"
        onClick={() => void signOut({ callbackUrl: "/login" })}
      >
        {t("common.signOut")}
      </AppButton>
    </div>
  );
}
