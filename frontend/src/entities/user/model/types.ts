import type { User as PrismaUserRow } from "@prisma/client";

/**
 * User as returned by the HTTP API: ISO date strings, no `passwordHash`.
 * Single source shape; admin and public routes reuse it.
 */
type PublicRecord = Omit<PrismaUserRow, "createdAt" | "updatedAt" | "passwordHash"> & {
  createdAt: string;
  updatedAt: string;
};

/** Types for `/users` and other non-admin user flows. */
export namespace User {
  export type Public = PublicRecord;

  export type CreateBody = Pick<PrismaUserRow, "name" | "email"> & {
    password: string;
  };

  export type UpdateProfileBody = {
    name?: string;
    email?: string;
  };
}

/**
 * Types for `/admin/users` and admin UI.
 * `Public` / shared bodies alias `User` where the payload is the same.
 */
export namespace AdminUser {
  export type Public = User.Public;

  export type CreateBody = User.CreateBody;

  export type UpdateProfileBody = User.UpdateProfileBody;

  export type ChangePasswordBody = {
    password: string;
  };
}
