"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { Session } from "next-auth";
import { useTranslations } from "next-intl";
import PublicMemberRatingSummary from "@/features/leave-review/ui/PublicMemberRatingSummary";
import PublicMemberReviewsPreview from "@/features/leave-review/ui/PublicMemberReviewsPreview";
import AppNavLink from "@/shared/ui/link/AppNavLink";
import {
  IdentityCardAvatar,
  IdentityCardHero,
  IdentityCardHeadline,
  IdentityCardHeroSkeletonRow,
  IdentityCardHomeBodySkeleton,
  IdentityCardRoot,
} from "@/shared/ui/identity-card/IdentityCard";
import { parsePublicRatingUserId } from "@/entities/user/lib/parse-public-rating-user-id";
import { profileDisplayPrimary } from "@/shared/lib/profile-display";
import { profileInitials } from "@/shared/lib/profile-initials";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type HomePageSessionSectionProps = {
  status: AuthStatus;
  session: Session | null;
};

export default function HomePageSessionSection({ status, session }: HomePageSessionSectionProps) {
  const t = useTranslations();

  const publicRatingUserId =
    status === "authenticated" ? parsePublicRatingUserId(session?.user?.id) : null;

  const primaryDisplayName = profileDisplayPrimary(
    typeof session?.user?.name === "string" ? session.user.name : undefined,
    typeof session?.user?.email === "string" ? session.user.email : undefined,
    t("common.profile"),
  );

  const initials = useMemo(
    () => profileInitials(session?.user?.name ?? "", session?.user?.email ?? ""),
    [session?.user?.name, session?.user?.email],
  );

  if (status === "loading") {
    return (
      <IdentityCardRoot pulse>
        <IdentityCardHero variant="muted">
          <IdentityCardHeroSkeletonRow />
        </IdentityCardHero>
        <IdentityCardHomeBodySkeleton />
      </IdentityCardRoot>
    );
  }

  return (
    <IdentityCardRoot>
      <IdentityCardHero>
        {status === "authenticated" ? (
          <Link
            href="/profile"
            className="group flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6"
          >
            <IdentityCardAvatar
              initials={initials}
              className="transition-opacity group-hover:opacity-90"
            />
            <IdentityCardHeadline textClassName="transition-colors group-hover:text-fg-secondary">
              {primaryDisplayName}
            </IdentityCardHeadline>
          </Link>
        ) : (
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <div
              className="flex size-20 shrink-0 items-center justify-center rounded-full border border-border bg-surface-base text-xl font-semibold text-fg-muted shadow-sm ring-4 ring-surface-muted sm:size-[5.25rem] sm:text-2xl"
              aria-hidden
            >
              ?
            </div>
            <p className="max-w-md text-center text-base leading-relaxed text-fg-secondary sm:text-left">
              {t("home.guestStrip")}
            </p>
          </div>
        )}
      </IdentityCardHero>

      <div className="p-6 sm:p-8">
        <p className="text-sm leading-relaxed text-fg-secondary">
          {status === "authenticated" ? t("home.signedInHint") : t("home.guestHint")}
        </p>
        <PublicMemberRatingSummary publicUserId={publicRatingUserId} className="mt-6" />
        <PublicMemberReviewsPreview publicUserId={publicRatingUserId} className="mt-8" />
        {status === "authenticated" ? (
          <div className="mt-6">
            <AppNavLink href="/users">{t("home.browseUsers")}</AppNavLink>
          </div>
        ) : (
          <div className="mt-6">
            <AppNavLink href="/login">{t("common.signIn")}</AppNavLink>
          </div>
        )}
      </div>
    </IdentityCardRoot>
  );
}
