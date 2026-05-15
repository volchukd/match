"use client";

import { useTranslations } from "next-intl";
import AppButton from "@/shared/ui/button/AppButton";
import RatingStars1To10 from "@/features/leave-review/ui/RatingStars1To10";
import { useLeaveReviewForm } from "@/features/leave-review/model/useLeaveReviewForm";

type LeaveReviewFormProps = {
  rateeId: string;
};

export default function LeaveReviewForm({ rateeId }: LeaveReviewFormProps) {
  const t = useTranslations("userProfile");
  const labelId = `review-rating-label-${rateeId}`;
  const scoreId = `review-rating-live-${rateeId}`;
  const { rating, setRating, body, setBody, busy, onSubmit } = useLeaveReviewForm(rateeId);

  return (
    <form onSubmit={(e) => void onSubmit(e)} className="space-y-5">
      <div className="space-y-2">
        <p id={labelId} className="block text-sm font-medium text-fg">
          {t("ratingLabel")}
        </p>
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="min-h-[2.75rem] min-w-0 flex-1 overflow-x-auto overscroll-x-contain py-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <RatingStars1To10
              value={rating}
              onChange={setRating}
              disabled={busy}
              labelledBy={labelId}
            />
          </div>
          <span
            id={scoreId}
            className="min-w-[2rem] shrink-0 self-center text-center text-sm font-medium tabular-nums text-fg sm:min-w-[2.5rem]"
            aria-live="polite"
          >
            {rating}
          </span>
        </div>
        <p className="text-xs text-fg-secondary">{t("ratingHint")}</p>
      </div>

      <div className="space-y-2">
        <label htmlFor={`review-body-${rateeId}`} className="block text-sm font-medium text-fg">
          {t("reviewBodyLabel")}
        </label>
        <textarea
          id={`review-body-${rateeId}`}
          value={body}
          disabled={busy}
          rows={4}
          placeholder={t("reviewBodyPlaceholder")}
          className="w-full resize-y rounded-lg border border-border-input bg-surface-base px-3 py-2 text-fg outline-none focus:border-border-focus disabled:cursor-not-allowed"
          onChange={(e) => setBody(e.target.value)}
        />
      </div>

      <AppButton type="submit" disabled={busy} className="w-full sm:w-auto">
        {busy ? t("reviewSubmitBusy") : t("reviewSubmitIdle")}
      </AppButton>
    </form>
  );
}
