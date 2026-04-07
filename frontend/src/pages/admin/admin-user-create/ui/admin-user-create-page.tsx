"use client";

import AdminPageHeader from "@/widgets/admin-page-header/AdminPageHeader";
import AdminUserCreateForm from "@/features/admin-users/ui/AdminUserCreateForm";
import AdminSignOutButton from "@/features/auth/login-by-pass/ui/AdminSignOutButton";
import AppLink from "@/shared/ui/link/AppLink";

export default function AdminUserCreatePage() {
  return (
    <main className="min-h-screen bg-surface-base px-4 py-12 text-fg">
      <div className="mx-auto max-w-2xl">
        <AdminPageHeader
          title="Create User"
          secondaryAction={<AdminSignOutButton />}
          action={<AppLink href="/admin/user">Back to users</AppLink>}
        />

        <AdminUserCreateForm />
      </div>
    </main>
  );
}
