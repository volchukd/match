import type { NextAuthConfig, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
import "./types";
import { fetchUserSessionVersion } from "./fetch-user-session-version";

function authKindFromSignInUser(user: User): "dev" | "credentials" | "oauth" {
  if (user.tokenAuthKind === "credentials") {
    return "credentials";
  }
  if (user.tokenAuthKind === "dev") {
    return "dev";
  }
  if (user.id?.startsWith("dev:")) {
    return "dev";
  }
  return "oauth";
}

function clearSessionToken(token: JWT): JWT {
  const next: JWT = { ...token };
  delete next.sub;
  delete next.sessionVersion;
  delete next.authKind;
  delete next.name;
  delete next.email;
  delete next.picture;
  return next;
}

export const authCallbacks = {
  async jwt({ token, user, trigger, session }) {
    if (trigger === "update" && session && typeof session === "object") {
      const s = session as { name?: unknown; email?: unknown };
      if (typeof s.name === "string") {
        token.name = s.name;
      }
      if (typeof s.email === "string") {
        token.email = s.email;
      }
      return token;
    }

    const u = user as User | undefined;

    if (u?.id) {
      token.sub = u.id;
      token.name = u.name ?? null;
      token.email = u.email ?? null;
      token.authKind = authKindFromSignInUser(u);
      if (token.authKind === "dev") {
        token.sessionVersion = u.sessionVersion ?? 0;
      } else if (token.authKind === "credentials") {
        token.sessionVersion = typeof u.sessionVersion === "number" ? u.sessionVersion : 0;
      } else {
        delete token.sessionVersion;
      }
      return token;
    }

    if (!token.sub || !token.authKind) {
      return token;
    }

    if (token.authKind === "dev" || token.authKind === "oauth") {
      return token;
    }

    const current = await fetchUserSessionVersion(token.sub);
    if (
      current === null ||
      typeof token.sessionVersion !== "number" ||
      current !== token.sessionVersion
    ) {
      return clearSessionToken(token);
    }

    return token;
  },

  async session({ session, token }) {
    if (!token.sub) {
      return { ...session, user: null };
    }

    /** Always attach `id` (and token-backed name/email) so client hooks can match the signed-in users to DB rows. */
    const prev = session.user;
    return {
      ...session,
      user: {
        ...prev,
        id: token.sub,
        name: typeof token.name === "string" ? token.name : (prev?.name ?? null),
        email: typeof token.email === "string" ? token.email : (prev?.email ?? null),
        image: prev?.image ?? null,
      },
    };
  },
} satisfies NextAuthConfig["callbacks"];
