import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

/** Enabled when `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` are set (see Auth.js env inference). */
export function getGoogleProvider(): NextAuthConfig["providers"][number] | null {
  const clientId = process.env.AUTH_GOOGLE_ID?.trim();
  const clientSecret = process.env.AUTH_GOOGLE_SECRET?.trim();
  if (!clientId || !clientSecret) {
    return null;
  }
  return Google({ clientId, clientSecret });
}
