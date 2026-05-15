"use client";

import { useTranslations } from "next-intl";
import AppLink from "@/shared/ui/link/AppLink";
import LeaveReviewForm from "@/features/leave-review/ui/LeaveReviewForm";
import type { ReviewsPanelGate } from "@/features/leave-review/model/types";

type LeaveReviewGateProps = {
  gate: ReviewsPanelGate;
  rateeId: string;
};

export default function LeaveReviewGate({ gate, rateeId }: LeaveReviewGateProps) {
  const t = useTranslations("userProfile");

  if (gate === "none") return null;

  if (gate === "signIn") {
    return (
      <p className="text-sm leading-relaxed text-fg-secondary">
        {t("reviewSignInHint")}{" "}
        <AppLink href="/login" className="font-medium text-fg">
          {t("reviewSignInLink")}
        </AppLink>
      </p>
    );
  }

  if (gate === "oauthOnly") {
    return (
      <p className="rounded-xl border border-border border-l-4 border-l-primary bg-surface-muted px-4 py-3 text-sm leading-relaxed text-fg-secondary">
        {t("reviewErrorNotDbUser")}
      </p>
    );
  }

  return <LeaveReviewForm rateeId={rateeId} />;
}
