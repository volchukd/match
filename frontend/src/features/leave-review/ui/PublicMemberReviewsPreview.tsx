"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { usePublicUserLatestReviews } from "@/features/leave-review/model/usePublicUserLatestReviews";
import PublicReviewListItem from "@/features/leave-review/ui/PublicReviewListItem";

type PublicMemberReviewsPreviewProps = {
  publicUserId: string | null;
  className?: string;
  style?: CSSProperties;
};

function LatestReviewsSkeleton() {
  return (
    <ul className="space-y-3" aria-hidden>
      {[0, 1, 2].map((slot) => (
        <li
          key={`home-latest-review-skel-${slot}`}
          className="rounded-xl border border-border bg-surface-muted/40 px-4 py-3 shadow-sm ring-1 ring-border/40"
        >
          <div className="flex justify-between gap-2">
            <div className="h-4 w-16 animate-pulse rounded bg-border" />
            <div className="h-4 w-28 animate-pulse rounded bg-border" />
          </div>
          <div className="mt-2 h-4 w-40 animate-pulse rounded bg-border" />
          <div className="mt-3 h-10 w-full animate-pulse rounded bg-border" />
        </li>
      ))}
    </ul>
  );
}

/** Up to three most recent ratings + comments for members (client fetch). */
export default function PublicMemberReviewsPreview({
  publicUserId,
  className,
  style,
}: PublicMemberReviewsPreviewProps) {
  const t = useTranslations();
  const tHome = useTranslations("home");
  const { isSkipped, hasFetchError, isLoading, previewReviews } =
    usePublicUserLatestReviews(publicUserId);

  if (isSkipped || hasFetchError) {
    return null;
  }

  if (isLoading) {
    return (
      <div className={className} style={style}>
        <h3 className="text-sm font-semibold text-fg">{tHome("latestReviewsHeading")}</h3>
        <div className="mt-3">
          <LatestReviewsSkeleton />
        </div>
      </div>
    );
  }

  if (previewReviews.length === 0) {
    return null;
  }

  return (
    <div className={className} style={style}>
      <h3 className="text-sm font-semibold text-fg">{tHome("latestReviewsHeading")}</h3>
      <ul className="mt-3 space-y-3">
        {previewReviews.map((r) => (
          <PublicReviewListItem key={r.id} review={r} />
        ))}
      </ul>
      <div className="mt-4">
        <Link
          href="/"
          className="text-sm font-semibold text-fg underline decoration-border underline-offset-2 transition-colors hover:text-fg-secondary hover:decoration-fg-secondary focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          {t("common.home")}
        </Link>
      </div>
    </div>
  );
}
