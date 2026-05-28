"use client";

import type { User } from "@/entities/user/model/types";
import PublicReviewEntry from "@/features/leave-review/ui/PublicReviewEntry";

const listItemSurfaceClassName =
  "rounded-xl border border-border bg-surface-base px-4 py-3 shadow-sm ring-1 ring-border/60";

type PublicReviewListItemProps = {
  review: User.ReviewListItem;
  previewLength?: number;
};

export default function PublicReviewListItem({ review, previewLength }: PublicReviewListItemProps) {
  return (
    <li className={listItemSurfaceClassName}>
      <PublicReviewEntry review={review} previewLength={previewLength} />
    </li>
  );
}
