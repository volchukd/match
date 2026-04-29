"use client";

import { useTranslations } from "next-intl";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";
import AdminPageHeader from "@/widgets/admin-page-header/AdminPageHeader";
import AdminUserCreateForm from "@/features/admin-users/ui/AdminUserCreateForm";
import AdminSignOutButton from "@/features/auth/login-by-pass/ui/AdminSignOutButton";
import AppLink from "@/shared/ui/link/AppLink";

export default function AdminUserCreatePage() {
  const t = useTranslations("admin");

  return (
    <main className="min-h-screen bg-surface-base px-4 py-12 text-fg">
      <div className="mx-auto max-w-2xl">
        <AdminPageHeader
          title={t("createUserTitle")}
          secondaryAction={
            <div className="flex items-center gap-3">
              <LocaleSwitcher />
              <AdminSignOutButton />
            </div>
          }
          action={<AppLink href="/admin/user">{t("backToUsers")}</AppLink>}
        />

        <AdminUserCreateForm />
      </div>
    </main>
  );
}
