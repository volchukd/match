"use client";

import type { User } from "@/entities/user/model/types";
import PublicReviewAuthorLine from "@/features/leave-review/ui/PublicReviewAuthorLine";
import PublicReviewExpandableBody from "@/features/leave-review/ui/PublicReviewExpandableBody";
import PublicReviewRatingLine from "@/features/leave-review/ui/PublicReviewRatingLine";
import PublicReviewTimestamp from "@/features/leave-review/ui/PublicReviewTimestamp";

type PublicReviewEntryProps = {
  review: User.ReviewListItem;
  previewLength?: number;
};

/**
 * One public review: rating, time, rater, optional body. No list semantics — wrap in `<li>` for lists.
 * Used on the members profile page (full list) and home preview; pair with `LeaveReviewGate` on profiles where visitors may post.
 */
export default function PublicReviewEntry({ review, previewLength }: PublicReviewEntryProps) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-2 gap-y-1">
        <PublicReviewRatingLine rating={review.rating} />
        <PublicReviewTimestamp createdAt={review.createdAt} />
      </div>
      <PublicReviewAuthorLine authorName={review.rater.name} />
      <PublicReviewExpandableBody body={review.body} previewLength={previewLength} />
    </>
  );
}
