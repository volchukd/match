import type { NextAuthConfig } from "next-auth";
import { buildCredentialsProvider } from "./credentials";
import { collectOAuthProviders } from "./oauth";

/** Provider list: OAuth blocks first (easy to add more under `oauth/`), then credentials. */
export function buildAuthProviders(): NextAuthConfig["providers"] {
  return [...collectOAuthProviders(), buildCredentialsProvider()];
}
