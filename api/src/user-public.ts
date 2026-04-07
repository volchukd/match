/** Fields safe to return from the API (excludes passwordHash). */
export const USER_PUBLIC_SELECT = {
  id: true,
  name: true,
  email: true,
  sessionVersion: true,
  createdAt: true,
  updatedAt: true,
} as const;
