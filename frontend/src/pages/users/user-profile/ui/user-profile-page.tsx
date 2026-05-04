import { getLocale, getTranslations } from "next-intl/server";
import type { User } from "@/entities/user/model/types";
import ProfileToolbar from "@/features/profile-edit/ui/ProfileToolbar";
import { profileDisplayPrimary } from "@/shared/lib/profile-display";
import { profileInitials as initialsFromNameEmail } from "@/shared/lib/profile-initials";
import {
  IdentityCardAvatar,
  IdentityCardAvatarRow,
  IdentityCardBody,
  IdentityCardFooterNav,
  IdentityCardHero,
  IdentityCardHeadline,
  IdentityCardRoot,
} from "@/shared/ui/identity-card/IdentityCard";
import UserProfileReviewsPanel from "@/features/leave-review/ui/UserProfileReviewsPanel";
import type { ReviewsPanelGate } from "@/features/leave-review/model/types";
import AppHomeLink from "@/shared/ui/link/AppHomeLink";
import AppNavLink from "@/shared/ui/link/AppNavLink";
import {
  SurfaceGradientLayout,
  SurfaceGradientPageHeader,
} from "@/shared/ui/surface-gradient-page/SurfaceGradientPage";

type UserProfilePageProps = {
  user: User.Public;
  reviews: User.ReviewListItem[];
  isOwnProfile: boolean;
  reviewGate: ReviewsPanelGate;
};

export default async function UserProfilePage({
  user,
  reviews,
  isOwnProfile,
  reviewGate,
}: UserProfilePageProps) {
  const t = await getTranslations("userProfile");
  const locale = await getLocale();
  const dateFmt = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });
  const dateTimeFmt = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });

  const headline = profileDisplayPrimary(user.name, user.email, t("displayFallback"), {
    normalizeEmail: true,
  });
  const initials = initialsFromNameEmail(
    typeof user.name === "string" ? user.name : "",
    typeof user.email === "string" ? user.email : "",
  );

  const createdAt = new Date(user.createdAt);
  const updatedAt = new Date(user.updatedAt);
  const dateUnavailable = t("dateUnavailable");
  const createdLabel = Number.isFinite(createdAt.getTime())
    ? dateFmt.format(createdAt)
    : dateUnavailable;
  const updatedLabel = Number.isFinite(updatedAt.getTime())
    ? dateTimeFmt.format(updatedAt)
    : dateUnavailable;

  return (
    <SurfaceGradientLayout>
      <SurfaceGradientPageHeader
        title={t("title")}
        subtitle={t("subtitle")}
        actions={<ProfileToolbar />}
      />

      <IdentityCardRoot>
        <IdentityCardHero>
          <IdentityCardAvatarRow>
            <IdentityCardAvatar initials={initials} />
            <IdentityCardHeadline>{headline}</IdentityCardHeadline>
          </IdentityCardAvatarRow>
        </IdentityCardHero>

        <IdentityCardBody>
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="font-medium text-fg-secondary">{t("emailLabel")}</dt>
              <dd className="mt-1 break-all text-fg">{user.email}</dd>
            </div>
            <div>
              <dt className="font-medium text-fg-secondary">{t("memberSinceLabel")}</dt>
              <dd className="mt-1 text-fg">{createdLabel}</dd>
            </div>
            <div>
              <dt className="font-medium text-fg-secondary">{t("updatedLabel")}</dt>
              <dd className="mt-1 text-fg">{updatedLabel}</dd>
            </div>
          </dl>

          {isOwnProfile ? (
            <div className="mt-8">
              <AppNavLink href="/profile">{t("editYourProfile")}</AppNavLink>
            </div>
          ) : null}

          <UserProfileReviewsPanel
            rateeId={user.id}
            ratingStats={user.ratingStats ?? null}
            reviews={reviews}
            gate={reviewGate}
          />
        </IdentityCardBody>

        <IdentityCardFooterNav>
          <AppHomeLink>{t("backHome")}</AppHomeLink>
        </IdentityCardFooterNav>
      </IdentityCardRoot>
    </SurfaceGradientLayout>
  );
}
