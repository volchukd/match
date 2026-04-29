/** Fields returned by admin-only routes (includes sessionVersion for session invalidation). */
export const USER_PUBLIC_SELECT = {
  id: true,
  name: true,
  email: true,
  sessionVersion: true,
  createdAt: true,
  updatedAt: true,
} as const;

/** Fields returned by public user routes (sessionVersion omitted — it is an internal detail). */
export const USER_PUBLIC_OPEN_SELECT = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
  updatedAt: true,
} as const;
