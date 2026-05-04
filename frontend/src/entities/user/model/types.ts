import type { User as PrismaUserRow } from "@prisma/client";

type BaseRecord = Omit<PrismaUserRow, "createdAt" | "updatedAt" | "passwordHash"> & {
  createdAt: string;
  updatedAt: string;
};

/** Types for `/users` — public routes (no sessionVersion). */
export namespace User {
  export type RatingStats = {
    ratingCount: number;
    ratingSum: number;
  };

  export type Public = Omit<BaseRecord, "sessionVersion"> & {
    ratingStats: RatingStats | null;
  };

  export type Review = {
    id: number;
    raterId: number;
    rateeId: number;
    rating: number;
    body: string | null;
    createdAt: string;
    updatedAt: string;
  };

  export type PostReviewResponse = {
    review: Review;
    ratingStats: RatingStats;
  };

  /** Row from GET /users/:id/reviews — public list on a member profile. */
  export type ReviewListItem = {
    id: number;
    rating: number;
    body: string | null;
    createdAt: string;
    updatedAt: string;
    rater: { id: number; name: string };
  };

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
