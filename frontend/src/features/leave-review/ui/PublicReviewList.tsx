"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { User } from "@/entities/user/model/types";

/** Preview length (Unicode code points) before "show full" toggles. */
export const REVIEW_TEXT_PREVIEW_LENGTH = 100;

function sliceGraphemes(text: string, max: number): { head: string; isLong: boolean } {
  const chars = [...text];
  if (chars.length <= max) {
    return { head: text, isLong: false };
  }
  return { head: chars.slice(0, max).join(""), isLong: true };
}

function ReviewEntry({ review }: { review: User.ReviewListItem }) {
  const t = useTranslations("userProfile");
  const locale = useLocale();
  const [showFull, setShowFull] = useState(false);

  const createdLabel = useMemo(() => {
    const d = new Date(review.createdAt);
    return Number.isFinite(d.getTime())
      ? new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(d)
      : t("dateUnavailable");
  }, [locale, review.createdAt, t]);

  const rawBody = review.body?.trim() ?? "";
  const { head, isLong } =
    rawBody.length > 0
      ? sliceGraphemes(rawBody, REVIEW_TEXT_PREVIEW_LENGTH)
      : { head: "", isLong: false };

  const paragraphText = rawBody.length === 0 ? null : !isLong || showFull ? rawBody : `${head}…`;

  return (
    <li className="rounded-xl border border-border bg-surface-base px-4 py-3 shadow-sm ring-1 ring-border/60">
      <div className="flex flex-wrap items-baseline justify-between gap-2 gap-y-1">
        <div className="flex items-baseline gap-1">
          <span className="tabular-nums text-sm font-semibold text-fg">{review.rating}</span>
          <span className="text-sm font-medium text-fg-secondary">
            {t("reviewRatingOutOfTenSuffix")}
          </span>
        </div>
        <time dateTime={review.createdAt} className="text-xs text-fg-muted">
          {createdLabel}
        </time>
      </div>
      <p className="mt-1 text-sm text-fg-secondary">
        {t("reviewByAuthor", { name: review.rater.name })}
      </p>

      {rawBody.length === 0 ? (
        <p className="mt-2 text-sm italic text-fg-muted">{t("reviewNoWrittenText")}</p>
      ) : (
        <div className="mt-3">
          <p className="text-sm whitespace-pre-wrap break-words text-fg">{paragraphText}</p>
          {isLong ? (
            <button
              type="button"
              aria-expanded={showFull}
              className="mt-2 text-sm font-medium text-fg underline decoration-border underline-offset-2 transition-colors hover:text-fg-secondary hover:decoration-fg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded"
              onClick={() => {
                setShowFull((v) => !v);
              }}
            >
              {showFull ? t("reviewShowLess") : t("reviewShowMore")}
            </button>
          ) : null}
        </div>
      )}
    </li>
  );
}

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
          <ReviewEntry key={r.id} review={r} />
        ))}
      </ul>
    </div>
  );
}
