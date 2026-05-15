import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: (DefaultSession["user"] & { id: string }) | null;
  }

  interface User {
    sessionVersion?: number;
    /** Set only by credentials authorize — avoids inferring auth kind from user id shape (UUID vs OAuth subject). */
    tokenAuthKind?: "credentials" | "dev";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    sessionVersion?: number;
    authKind?: "credentials" | "oauth" | "dev";
  }
}

export {};
