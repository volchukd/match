import AdminDataTable, { type AdminTableColumn } from "@/widgets/admin-data-table/AdminDataTable";
import type { AdminUser } from "@/entities/user/model/types";
import AdminUserPasswordCell from "./AdminUserPasswordCell";
import AdminUserProfileCell from "./AdminUserProfileCell";
import AdminUserRevokeSessionsCell from "./AdminUserRevokeSessionsCell";

const USER_COLUMNS: AdminTableColumn<AdminUser.Public>[] = [
  {
    id: "id",
    header: "ID",
    cell: (user) => user.id,
    cellClassName: "text-fg-muted",
  },
  {
    id: "created",
    header: "Created",
    cell: (user) => new Date(user.createdAt).toLocaleString(),
    cellClassName: "text-fg-muted",
  },
  {
    id: "profile",
    header: "Name & email",
    cell: (user) => <AdminUserProfileCell user={user} />,
    cellClassName: "align-top",
  },
  {
    id: "password",
    header: "Password",
    cell: (user) => <AdminUserPasswordCell userId={user.id} />,
    cellClassName: "align-top",
  },
  {
    id: "sessions",
    header: "Sessions",
    cell: (user) => <AdminUserRevokeSessionsCell userId={user.id} userEmail={user.email} />,
    cellClassName: "align-top",
  },
];

interface AdminUsersTableProps {
  users: AdminUser.Public[];
}

export default function AdminUsersTable({ users }: AdminUsersTableProps) {
  return <AdminDataTable rows={users} columns={USER_COLUMNS} getRowKey={(u) => u.id} />;
}
