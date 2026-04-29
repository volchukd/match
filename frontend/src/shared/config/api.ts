/** Next.js route handlers / SSR — prefer `API_URL` (e.g. http://api:4000 in Docker). */
export const API_BASE_URL_SERVER =
  process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

/** Browser and public env — prefer `NEXT_PUBLIC_API_URL` so the host is reachable from the client. */
export const API_BASE_URL_PUBLIC =
  process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL ?? "http://localhost:4000";

/** Shared secret sent by the BFF to the Express API for admin routes. */
export const ADMIN_API_KEY = process.env.ADMIN_API_KEY ?? "";
