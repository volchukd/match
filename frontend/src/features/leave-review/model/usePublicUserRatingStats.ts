"use client";

import { useEffect, useState } from "react";
import { fetchPublicUserByIdClient } from "@/entities/user/api";
import type { User } from "@/entities/user/model/types";

type RatingStatsEntry =
  | { userId: string; ratingStats: User.RatingStats | null }
  | { userId: string; error: true };

export type PublicUserRatingStats = {
  /** Same as input when a fetch runs; otherwise `null` (idle / unsupported id). */
  publicUserId: string | null;
  isSkipped: boolean;
  ratingStats: User.RatingStats | null;
  isLoading: boolean;
  hasFetchError: boolean;
};

/** Loads `/api/users/:id` in the browser and exposes `ratingStats` for summaries. Skips when `publicUserId` is `null`. */
export function usePublicUserRatingStats(publicUserId: string | null): PublicUserRatingStats {
  const [entry, setEntry] = useState<RatingStatsEntry | null>(null);

  useEffect(() => {
    if (!publicUserId) return;

    let cancelled = false;

    void (async () => {
      try {
        const user = await fetchPublicUserByIdClient(publicUserId);
        if (!cancelled) {
          setEntry({ userId: publicUserId, ratingStats: user.ratingStats ?? null });
        }
      } catch {
        if (!cancelled) setEntry({ userId: publicUserId, error: true });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [publicUserId]);

  const match = publicUserId !== null && entry?.userId === publicUserId ? entry : null;
  const hasFetchError = match !== null && "error" in match && match.error === true;
  const ratingStats = match !== null && "ratingStats" in match ? match.ratingStats : null;
  const isLoading =
    Boolean(publicUserId) && !hasFetchError && (match === null || !("ratingStats" in match));

  return {
    publicUserId,
    isSkipped: publicUserId === null,
    ratingStats,
    isLoading,
    hasFetchError,
  };
}
