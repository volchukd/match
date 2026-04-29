import type { NextAuthConfig } from "next-auth";
import "./types";
import { authCallbacks } from "./callbacks";
import { buildAuthProviders } from "./providers";

function getAuthSecret(): string | undefined {
  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  return secret && secret.length > 0 ? secret : undefined;
}

/**
 * Single composition root for Auth.js. Add adapters, `pages`, or `events` here as the app grows.
 * For route protection later, add `callbacks.authorized` and use `auth` as middleware.
 */
export function createAuthConfig(): NextAuthConfig {
  const secret = getAuthSecret();
  if (process.env.NODE_ENV === "production" && !secret) {
    throw new Error(
      "AUTH_SECRET is required in production (e.g. openssl rand -base64 32). NEXTAUTH_SECRET is also accepted.",
    );
  }

  const base = {
    providers: buildAuthProviders(),
    pages: { signIn: "/login" },
    callbacks: authCallbacks,
    trustHost: true,
    session: { strategy: "jwt" as const },
  };

  return secret ? { ...base, secret } : base;
}
