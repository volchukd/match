import type { User as PrismaUserRow } from "@prisma/client";

type BaseRecord = Omit<PrismaUserRow, "createdAt" | "updatedAt" | "passwordHash"> & {
  createdAt: string;
  updatedAt: string;
};

/** Types for `/users` — public routes (no sessionVersion). */
export namespace User {
  export type Public = Omit<BaseRecord, "sessionVersion">;

  export type CreateBody = Pick<PrismaUserRow, "name" | "email"> & {
    password: string;
  };

  export type UpdateProfileBody = {
    name?: string;
    email?: string;
  };
}

/**
 * Types for `/admin/users` — includes sessionVersion for session invalidation UI.
 */
export namespace AdminUser {
  export type Public = BaseRecord;

  export type CreateBody = User.CreateBody;

  export type UpdateProfileBody = User.UpdateProfileBody;

  export type ChangePasswordBody = {
    password: string;
  };
}
