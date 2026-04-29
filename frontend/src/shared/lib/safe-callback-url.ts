/** Returns `raw` if it is a safe same-origin path, otherwise returns `"/"`. */
export function safeCallbackUrl(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/";
  }
  return raw;
}
