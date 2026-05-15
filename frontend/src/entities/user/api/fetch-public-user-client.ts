import type { User } from "@/entities/user/model/types";

/**
 * Authenticated browser fetch of the Next.js BFF `GET /api/users/:id`.
 * Throws when the response is not OK or JSON parsing fails.
 */
export async function fetchPublicUserByIdClient(userId: string): Promise<User.Public> {
  const res = await fetch(`/api/users/${encodeURIComponent(userId)}`, {
    credentials: "same-origin",
  });
  if (!res.ok) {
    throw new Error(`public_user_http_${String(res.status)}`);
  }
  return res.json() as Promise<User.Public>;
}
