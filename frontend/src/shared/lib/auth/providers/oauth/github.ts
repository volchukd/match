import type { NextAuthConfig } from "next-auth";
import GitHub from "next-auth/providers/github";

/** Enabled when `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET` are set. */
export function getGitHubProvider(): NextAuthConfig["providers"][number] | null {
  const clientId = process.env.AUTH_GITHUB_ID?.trim();
  const clientSecret = process.env.AUTH_GITHUB_SECRET?.trim();
  if (!clientId || !clientSecret) {
    return null;
  }
  return GitHub({ clientId, clientSecret });
}
