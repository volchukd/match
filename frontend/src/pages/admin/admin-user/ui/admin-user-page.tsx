"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { fetchAdminUsers } from "@/features/admin-users/model/adminSlice";
import AppLink from "@/shared/ui/link/AppLink";
import AppButton from "@/shared/ui/button/AppButton";
import AdminPageHeader from "@/widgets/admin-page-header/AdminPageHeader";
import AdminUsersTable from "@/features/admin-users/ui/AdminUsersTable";
import AdminSignOutButton from "@/features/auth/login-by-pass/ui/AdminSignOutButton";

export default function AdminUsersPage() {
  const dispatch = useAppDispatch();
  const { users, loading, error } = useAppSelector((state) => state.admin);
  const lastFetchErrorRef = useRef<string | null>(null);
  const t = useTranslations("admin");

  useEffect(() => {
    dispatch(fetchAdminUsers());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      if (error !== lastFetchErrorRef.current) {
        toast.error(error);
        lastFetchErrorRef.current = error;
      }
    } else {
      lastFetchErrorRef.current = null;
    }
  }, [error]);

  return (
    <main className="min-h-screen bg-surface-base text-fg px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <AdminPageHeader
          title={t("usersTitle")}
          secondaryAction={
            <div className="flex items-center gap-3">
              <LocaleSwitcher />
              <AdminSignOutButton />
            </div>
          }
          action={
            <AppLink href="/admin/user/create">
              <AppButton type="button">{t("createUser")}</AppButton>
            </AppLink>
          }
        />

        {loading && <p className="mb-4 text-sm text-fg-muted">{t("loadingUsers")}</p>}

        <AdminUsersTable users={users} />
      </div>
    </main>
  );
}
