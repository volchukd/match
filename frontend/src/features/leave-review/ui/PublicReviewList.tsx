"use client";

import { useTranslations } from "next-intl";
import type { User } from "@/entities/user/model/types";
import PublicReviewListItem from "@/features/leave-review/ui/PublicReviewListItem";

export { REVIEW_TEXT_PREVIEW_LENGTH } from "@/features/leave-review/lib/review-preview-text";

type PublicReviewListProps = {
  reviews: User.ReviewListItem[];
};

export default function PublicReviewList({ reviews }: PublicReviewListProps) {
  const t = useTranslations("userProfile");

  if (reviews.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-fg">{t("reviewsListHeading")}</h3>
      <ul className="space-y-3">
        {reviews.map((r) => (
          <PublicReviewListItem key={r.id} review={r} />
        ))}
      </ul>
    </div>
  );
}
