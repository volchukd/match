/** Strict RFC 4122 UUID string (accept any hex variant nibble in byte 8). */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function parseUuidParam(raw: string | undefined): string | null {
  if (raw === undefined || raw.trim().length === 0) {
    return null;
  }
  const s = raw.trim().toLowerCase();
  return UUID_RE.test(s) ? s : null;
}

export function parseUuidFromBody(raw: unknown): string | null {
  if (typeof raw !== "string") {
    return null;
  }
  return parseUuidParam(raw);
}
