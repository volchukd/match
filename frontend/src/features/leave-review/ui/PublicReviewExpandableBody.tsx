"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  REVIEW_TEXT_PREVIEW_LENGTH,
  sliceGraphemesHead,
} from "@/features/leave-review/lib/review-preview-text";

type PublicReviewExpandableBodyProps = {
  body: string | null | undefined;
  /** Overrides default grapheme preview cap (e.g. denser previews on home). */
  previewLength?: number;
};

export default function PublicReviewExpandableBody({
  body,
  previewLength = REVIEW_TEXT_PREVIEW_LENGTH,
}: PublicReviewExpandableBodyProps) {
  const t = useTranslations("userProfile");
  const [showFull, setShowFull] = useState(false);

  const rawBody = typeof body === "string" ? body.trim() : "";
  const expanded = useMemo(() => {
    if (rawBody.length === 0) {
      return { paragraphText: null as string | null, isLong: false };
    }
    const { head, isLong } = sliceGraphemesHead(rawBody, previewLength);
    const paragraphText = !isLong || showFull ? rawBody : `${head}…`;
    return { paragraphText, isLong };
  }, [previewLength, rawBody, showFull]);

  if (rawBody.length === 0) {
    return <p className="mt-2 text-sm italic text-fg-muted">{t("reviewNoWrittenText")}</p>;
  }

  return (
    <div className="mt-3">
      <p className="text-sm whitespace-pre-wrap break-words text-fg">{expanded.paragraphText}</p>
      {expanded.isLong ? (
        <button
          type="button"
          aria-expanded={showFull}
          className="mt-2 text-sm font-medium text-fg underline decoration-border underline-offset-2 transition-colors hover:text-fg-secondary hover:decoration-fg-secondary focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
          onClick={() => {
            setShowFull((v) => !v);
          }}
        >
          {showFull ? t("reviewShowLess") : t("reviewShowMore")}
        </button>
      ) : null}
    </div>
  );
}
