import { ADMIN_API_KEY, API_BASE_URL_SERVER } from "@/shared/config/api";

/** Loads current `sessionVersion` via the admin endpoint (server-side only). */
export async function fetchUserSessionVersion(userId: string): Promise<number | null> {
  const base = API_BASE_URL_SERVER.replace(/\/$/, "");
  try {
    const res = await fetch(`${base}/admin/users/${userId}`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${ADMIN_API_KEY}` },
    });
    if (!res.ok) {
      return null;
    }
    const data: unknown = await res.json();
    if (data === null || typeof data !== "object") {
      return null;
    }
    const v = (data as { sessionVersion?: unknown }).sessionVersion;
    return typeof v === "number" ? v : null;
  } catch {
    return null;
  }
}
