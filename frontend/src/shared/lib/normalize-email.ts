/** Trim and lowercase — must match API `normalizeEmail`. */
export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}
