import type { User } from "next-auth";
import { API_BASE_URL_SERVER } from "@/shared/config/api";
import { normalizeEmail } from "@/shared/lib/normalize-email";

type LoginOk = {
  id: string;
  email: string;
  name: string;
  sessionVersion: number;
};

function isLoginOk(data: unknown): data is LoginOk {
  if (data === null || typeof data !== "object") {
    return false;
  }
  const o = data as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.email === "string" &&
    typeof o.name === "string" &&
    typeof o.sessionVersion === "number"
  );
}

/**
 * Validates email/password via Express `POST /auth/login` (Argon2 hash in DB).
 * Optional dev bypass: `AUTH_DEV_EMAIL` + `AUTH_DEV_PASSWORD`.
 */
export async function authorizeCredentials(
  credentials: Partial<Record<"email" | "password", unknown>> | undefined,
): Promise<User | null> {
  const rawEmail = credentials?.email;
  const email = typeof rawEmail === "string" ? normalizeEmail(rawEmail) : "";
  const rawPassword = credentials?.password;
  const password = typeof rawPassword === "string" ? rawPassword : "";

  if (!email || password.length === 0) {
    return null;
  }

  const devEmail = process.env.AUTH_DEV_EMAIL ? normalizeEmail(process.env.AUTH_DEV_EMAIL) : "";
  const devPassword = process.env.AUTH_DEV_PASSWORD;
  if (
    process.env.NODE_ENV === "development" &&
    devEmail.length > 0 &&
    devPassword !== undefined &&
    email === devEmail &&
    password === devPassword
  ) {
    return {
      id: `dev:${email}`,
      email,
      name: "Dev user",
      sessionVersion: 0,
      tokenAuthKind: "dev",
    };
  }

  const base = API_BASE_URL_SERVER.replace(/\/$/, "");
  let res: Response;
  try {
    res = await fetch(`${base}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    return null;
  }

  if (!res.ok) {
    return null;
  }

  const data: unknown = await res.json();
  if (!isLoginOk(data)) {
    return null;
  }

  return {
    id: data.id,
    email: data.email,
    name: data.name,
    sessionVersion: data.sessionVersion,
    tokenAuthKind: "credentials",
  };
}
