"use client";

import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { formatReviewCreatedAtLabel } from "@/features/leave-review/lib/format-review-created-at";

type PublicReviewTimestampProps = {
  createdAt: string;
};

export default function PublicReviewTimestamp({ createdAt }: PublicReviewTimestampProps) {
  const t = useTranslations("userProfile");
  const locale = useLocale();

  const label = useMemo(
    () => formatReviewCreatedAtLabel(createdAt, locale, t("dateUnavailable")),
    [createdAt, locale, t],
  );

  return (
    <time dateTime={createdAt} className="text-xs text-fg-muted">
      {label}
    </time>
  );
}
