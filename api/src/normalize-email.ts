/** Trim and lowercase so logins and uniqueness behave consistently. */
export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}
