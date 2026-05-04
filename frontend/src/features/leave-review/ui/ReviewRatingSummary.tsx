"use client";

import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { User } from "@/entities/user/model/types";

type ReviewRatingSummaryProps = {
  ratingStats: User.RatingStats | null | undefined;
};

export default function ReviewRatingSummary({ ratingStats }: ReviewRatingSummaryProps) {
  const t = useTranslations("userProfile");
  const locale = useLocale();

  const numberFmt = useMemo(
    () => new Intl.NumberFormat(locale, { minimumFractionDigits: 0, maximumFractionDigits: 1 }),
    [locale],
  );

  const stats = ratingStats ?? null;
  const count = stats?.ratingCount ?? 0;
  const hasRatings = count > 0 && stats !== null;
  const average = hasRatings && stats ? stats.ratingSum / stats.ratingCount : null;

  if (hasRatings && average !== null) {
    return (
      <div className="rounded-xl border border-border bg-surface-muted/40 px-4 py-3 text-sm">
        <p className="text-fg-secondary">{t("averageRatingLabel")}</p>
        <p className="mt-1 text-lg font-medium tabular-nums text-fg">
          {t("averageRatingOutOfTen", { value: numberFmt.format(average) })}
        </p>
        <p className="mt-1 text-fg-secondary">{t("reviewCountLabel", { count })}</p>
      </div>
    );
  }

  return <p className="text-sm text-fg-secondary">{t("ratingSummaryEmpty")}</p>;
}
