import { parseUuidParam } from "@/shared/lib/uuid-param";

/** Normalized DB users id when `raw` matches a UUID (public BFF `/api/users/:id`). */
export function parsePublicRatingUserId(raw: string | null | undefined): string | null {
  return parseUuidParam(raw ?? undefined);
}
