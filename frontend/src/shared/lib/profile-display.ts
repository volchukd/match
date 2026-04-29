import { normalizeEmail } from "@/shared/lib/normalize-email";

/**
 * Headline-style label: prefers trimmed name, else email (trimmed or normalized).
 */
export function profileDisplayPrimary(
  rawName: string | null | undefined,
  rawEmail: string | null | undefined,
  whenEmpty: string,
  options?: { normalizeEmail?: boolean },
): string {
  const name = typeof rawName === "string" ? rawName.trim() : "";
  if (name.length > 0) return name;
  const raw = typeof rawEmail === "string" ? rawEmail : "";
  const email = options?.normalizeEmail ? normalizeEmail(raw) : raw.trim();
  if (email.length > 0) return email;
  return whenEmpty;
}
