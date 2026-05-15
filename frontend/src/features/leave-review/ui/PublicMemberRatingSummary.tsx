"use client";

import type { CSSProperties } from "react";
import { usePublicUserRatingStats } from "@/features/leave-review/model/usePublicUserRatingStats";
import ReviewRatingSummary from "@/features/leave-review/ui/ReviewRatingSummary";
import ReviewRatingSummarySkeleton from "@/features/leave-review/ui/ReviewRatingSummarySkeleton";

type PublicMemberRatingSummaryProps = {
  publicUserId: string | null;
  className?: string;
  style?: CSSProperties;
};

/** Client-side rating block: same UX as profile `ReviewRatingSummary`, loads stats via `/api/users/:id`. */
export default function PublicMemberRatingSummary({
  publicUserId,
  className,
  style,
}: PublicMemberRatingSummaryProps) {
  const { isSkipped, hasFetchError, isLoading, ratingStats } =
    usePublicUserRatingStats(publicUserId);

  if (isSkipped || hasFetchError) {
    return null;
  }

  return (
    <div className={className} style={style}>
      {isLoading ? (
        <ReviewRatingSummarySkeleton />
      ) : (
        <ReviewRatingSummary ratingStats={ratingStats} />
      )}
    </div>
  );
}
