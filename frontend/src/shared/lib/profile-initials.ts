/** Derive two-letter initials for avatar affordances (name preferred, then email). */
export function profileInitials(displayName: string, email: string): string {
  const n = displayName.trim();
  if (n.length >= 2) {
    const parts = n.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      const a = parts[0]?.[0];
      const b = parts[parts.length - 1]?.[0];
      if (a !== undefined && b !== undefined) {
        return `${a}${b}`.toUpperCase().slice(0, 2);
      }
    }
    return n.slice(0, 2).toUpperCase();
  }
  if (n.length === 1) {
    return n.toUpperCase();
  }
  const e = email.trim();
  if (e.length >= 2) {
    return e.slice(0, 2).toUpperCase();
  }
  return "?";
}
