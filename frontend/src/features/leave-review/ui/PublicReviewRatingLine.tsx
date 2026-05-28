"use client";

import { useTranslations } from "next-intl";

type PublicReviewRatingLineProps = {
  rating: number;
};

export default function PublicReviewRatingLine({ rating }: PublicReviewRatingLineProps) {
  const t = useTranslations("userProfile");

  return (
    <div className="flex items-baseline gap-1">
      <span className="tabular-nums text-sm font-semibold text-fg">{rating}</span>
      <span className="text-sm font-medium text-fg-secondary">
        {t("reviewRatingOutOfTenSuffix")}
      </span>
    </div>
  );
}
