"use client";

import { useMemo, useEffect, useState } from "react";
import { fetchPublicUserReviewsClient } from "@/entities/user/api";
import type { User } from "@/entities/user/model/types";

export const PUBLIC_MEMBER_REVIEWS_PREVIEW_LIMIT = 3 as const;

type ReviewsEntry =
  | { userId: string; reviews: User.ReviewListItem[] }
  | { userId: string; error: true };

export type PublicUserLatestReviewsResult = {
  publicUserId: string | null;
  isSkipped: boolean;
  isLoading: boolean;
  hasFetchError: boolean;
  previewReviews: User.ReviewListItem[];
};

export function usePublicUserLatestReviews(
  publicUserId: string | null,
  limit = PUBLIC_MEMBER_REVIEWS_PREVIEW_LIMIT,
): PublicUserLatestReviewsResult {
  const cap =
    Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : PUBLIC_MEMBER_REVIEWS_PREVIEW_LIMIT;

  const [entry, setEntry] = useState<ReviewsEntry | null>(null);

  useEffect(() => {
    if (!publicUserId) return;

    let cancelled = false;

    void (async () => {
      try {
        const reviews = await fetchPublicUserReviewsClient(publicUserId);
        if (!cancelled) {
          setEntry({ userId: publicUserId, reviews });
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
  const isLoading =
    Boolean(publicUserId) && !hasFetchError && (match === null || !("reviews" in match));

  const previewReviews = useMemo(() => {
    if (!match || !("reviews" in match)) {
      return [];
    }
    return match.reviews.slice(0, cap);
  }, [cap, match]);

  return {
    publicUserId,
    isSkipped: publicUserId === null,
    isLoading,
    hasFetchError,
    previewReviews,
  };
}
