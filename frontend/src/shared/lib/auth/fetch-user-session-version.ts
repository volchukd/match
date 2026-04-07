import { API_BASE_URL_SERVER } from "@/shared/config/api";

/** Loads current `sessionVersion` from public `GET /users/:id` (server-side only). */
export async function fetchUserSessionVersion(userId: string): Promise<number | null> {
  const base = API_BASE_URL_SERVER.replace(/\/$/, "");
  try {
    const res = await fetch(`${base}/users/${userId}`, {
      cache: "no-store",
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
