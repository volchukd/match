"use client";

import { useTranslations } from "next-intl";
import AdminDataTable, { type AdminTableColumn } from "@/widgets/admin-data-table/AdminDataTable";
import type { AdminUser } from "@/entities/user/model/types";
import AdminUserPasswordCell from "./AdminUserPasswordCell";
import AdminUserProfileCell from "./AdminUserProfileCell";
import AdminUserRevokeSessionsCell from "./AdminUserRevokeSessionsCell";

interface AdminUsersTableProps {
  users: AdminUser.Public[];
}

export default function AdminUsersTable({ users }: AdminUsersTableProps) {
  const t = useTranslations("admin.table");

  const USER_COLUMNS: AdminTableColumn<AdminUser.Public>[] = [
    {
      id: "id",
      header: t("colId"),
      cell: (user) => user.id,
      cellClassName: "text-fg-muted",
    },
    {
      id: "created",
      header: t("colCreated"),
      cell: (user) => new Date(user.createdAt).toLocaleString(),
      cellClassName: "text-fg-muted",
    },
    {
      id: "profile",
      header: t("colProfile"),
      cell: (user) => <AdminUserProfileCell user={user} />,
      cellClassName: "align-top",
    },
    {
      id: "password",
      header: t("colPassword"),
      cell: (user) => <AdminUserPasswordCell userId={user.id} />,
      cellClassName: "align-top",
    },
    {
      id: "sessions",
      header: t("colSessions"),
      cell: (user) => <AdminUserRevokeSessionsCell userId={user.id} userEmail={user.email} />,
      cellClassName: "align-top",
    },
  ];

  return <AdminDataTable rows={users} columns={USER_COLUMNS} getRowKey={(u) => u.id} />;
}
