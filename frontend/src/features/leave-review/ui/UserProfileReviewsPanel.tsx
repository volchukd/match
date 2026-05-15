"use client";

import { useTranslations } from "next-intl";
import type { User } from "@/entities/user/model/types";
import type { ReviewsPanelGate } from "@/features/leave-review/model/types";
import LeaveReviewGate from "@/features/leave-review/ui/LeaveReviewGate";
import PublicReviewList from "@/features/leave-review/ui/PublicReviewList";
import ReviewRatingSummary from "@/features/leave-review/ui/ReviewRatingSummary";

type UserProfileReviewsPanelProps = {
  rateeId: string;
  ratingStats: User.RatingStats | null | undefined;
  reviews: User.ReviewListItem[];
  gate: ReviewsPanelGate;
};

export default function UserProfileReviewsPanel({
  rateeId,
  ratingStats,
  reviews,
  gate,
}: UserProfileReviewsPanelProps) {
  const t = useTranslations("userProfile");

  return (
    <div className="mt-8 space-y-6 border-t border-border pt-8">
      <h2 className="text-base font-semibold text-fg">{t("reviewSectionTitle")}</h2>
      <ReviewRatingSummary ratingStats={ratingStats} />
      <PublicReviewList reviews={reviews} />
      <LeaveReviewGate gate={gate} rateeId={rateeId} />
    </div>
  );
}
