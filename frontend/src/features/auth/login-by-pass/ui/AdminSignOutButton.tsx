"use client";

import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import AppButton from "@/shared/ui/button/AppButton";

export default function AdminSignOutButton() {
  const t = useTranslations("common");

  return (
    <AppButton
      type="button"
      variant="secondary"
      onClick={() => void signOut({ callbackUrl: "/login" })}
    >
      {t("signOut")}
    </AppButton>
  );
}
