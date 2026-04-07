import type { NextAuthConfig } from "next-auth";
import { getGitHubProvider } from "./github";
import { getGoogleProvider } from "./google";

/**
 * OAuth entry point: add a file per provider (e.g. `apple.ts`) exporting `getAppleProvider()`,
 * import it here, and append to the array so each integration stays isolated.
 */
export function collectOAuthProviders(): NextAuthConfig["providers"] {
  return [getGoogleProvider(), getGitHubProvider()].filter(
    (provider): provider is NonNullable<typeof provider> => provider != null,
  );
}
