"use client";

import { useTranslations } from "next-intl";

type PublicReviewAuthorLineProps = {
  authorName: string;
};

export default function PublicReviewAuthorLine({ authorName }: PublicReviewAuthorLineProps) {
  const t = useTranslations("userProfile");

  return (
    <p className="mt-1 text-sm text-fg-secondary">{t("reviewByAuthor", { name: authorName })}</p>
  );
}
