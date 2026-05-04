/** Fields returned by admin-only routes (includes sessionVersion for session invalidation). */
export const USER_PUBLIC_SELECT = {
  id: true,
  name: true,
  email: true,
  sessionVersion: true,
  createdAt: true,
  updatedAt: true,
} as const;

/** Fields returned by public users routes (sessionVersion omitted — it is an internal detail). */
export const USER_PUBLIC_OPEN_SELECT = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
  updatedAt: true,
} as const;

/** Posted with public user payloads for displaying aggregate ratings. */
export const USER_PUBLIC_RATING_STATS_SELECT = {
  ratingCount: true,
  ratingSum: true,
} as const;
