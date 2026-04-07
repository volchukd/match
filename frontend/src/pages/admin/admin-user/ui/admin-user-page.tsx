"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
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
          title="Admin Users"
          secondaryAction={<AdminSignOutButton />}
          action={
            <AppLink href="/admin/user/create">
              <AppButton type="button">Create user</AppButton>
            </AppLink>
          }
        />

        {loading && <p className="mb-4 text-sm text-fg-muted">Loading users...</p>}

        <AdminUsersTable users={users} />
      </div>
    </main>
  );
}
