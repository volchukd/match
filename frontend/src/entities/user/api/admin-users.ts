import axios, { type AxiosResponse } from "axios";
import { ADMIN_API_KEY, API_BASE_URL_SERVER } from "@/shared/config/api";
import { AdminUser } from "@/entities/user/model/types";

const ADMIN_USERS_URL = `${API_BASE_URL_SERVER}/admin/users`;

const adminUserUrl = (userId: number) => `${API_BASE_URL_SERVER}/admin/users/${userId}`;

function adminHeaders(extra: Record<string, string> = {}): Record<string, string> {
  return { Authorization: `Bearer ${ADMIN_API_KEY}`, ...extra };
}

/** GET /admin/users — list users (admin). */
export async function fetchAdminUsers(): Promise<AdminUser.Public[]> {
  const { data } = await axios.get<AdminUser.Public[], AxiosResponse<AdminUser.Public[]>, never>(
    ADMIN_USERS_URL,
    { headers: adminHeaders({ "Cache-Control": "no-store" }) },
  );
  return data;
}

/** POST /admin/users — create users (admin). */
export async function createAdminUser(body: AdminUser.CreateBody): Promise<AdminUser.Public> {
  const { data } = await axios.post<
    AdminUser.Public,
    AxiosResponse<AdminUser.Public>,
    AdminUser.CreateBody
  >(ADMIN_USERS_URL, body, {
    headers: adminHeaders({ "Content-Type": "application/json" }),
  });
  return data;
}

/** PATCH /admin/users/:id — update profile (admin). */
export async function patchAdminUserProfile(
  userId: number,
  body: AdminUser.UpdateProfileBody,
): Promise<AdminUser.Public> {
  const { data } = await axios.patch<
    AdminUser.Public,
    AxiosResponse<AdminUser.Public>,
    AdminUser.UpdateProfileBody
  >(adminUserUrl(userId), body, {
    headers: adminHeaders({ "Content-Type": "application/json" }),
  });
  return data;
}

/** PATCH /admin/users/:id/password — change password (admin). */
export async function patchAdminUserPassword(
  userId: number,
  body: AdminUser.ChangePasswordBody,
): Promise<AdminUser.Public> {
  const { data } = await axios.patch<
    AdminUser.Public,
    AxiosResponse<AdminUser.Public>,
    AdminUser.ChangePasswordBody
  >(`${adminUserUrl(userId)}/password`, body, {
    headers: adminHeaders({ "Content-Type": "application/json" }),
  });
  return data;
}

/** POST /admin/users/:id/revoke-sessions — revoke sessions (admin). */
export async function revokeAdminUserSessions(userId: number): Promise<AdminUser.Public> {
  const { data } = await axios.post<AdminUser.Public, AxiosResponse<AdminUser.Public>, never>(
    `${adminUserUrl(userId)}/revoke-sessions`,
    undefined,
    { headers: adminHeaders() },
  );
  return data;
}
