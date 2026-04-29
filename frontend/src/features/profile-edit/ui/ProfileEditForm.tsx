"use client";

import { useTranslations } from "next-intl";
import AppButton from "@/shared/ui/button/AppButton";
import AppInput from "@/shared/ui/input/AppInput";
import AppLink from "@/shared/ui/link/AppLink";
import {
  IdentityCardAvatar,
  IdentityCardAvatarRow,
  IdentityCardBody,
  IdentityCardFooterNav,
  IdentityCardHero,
  IdentityCardHeadline,
  IdentityCardRoot,
} from "@/shared/ui/identity-card/IdentityCard";
import { useProfileEdit } from "@/features/profile-edit/model/useProfileEdit";
import ProfileEditFormSkeleton from "@/features/profile-edit/ui/ProfileEditFormSkeleton";

export default function ProfileEditForm() {
  const t = useTranslations("profile");
  const {
    status,
    sessionUser,
    name,
    setName,
    email,
    setEmail,
    initials,
    headline,
    canPersistToApi,
    canSave,
    busy,
    onSubmit,
  } = useProfileEdit();

  if (status === "loading") {
    return <ProfileEditFormSkeleton />;
  }

  if (status !== "authenticated" || !sessionUser) {
    return null;
  }

  return (
    <IdentityCardRoot>
      <IdentityCardHero>
        <IdentityCardAvatarRow>
          <IdentityCardAvatar initials={initials} />
          <IdentityCardHeadline>{headline}</IdentityCardHeadline>
        </IdentityCardAvatarRow>
      </IdentityCardHero>

      <IdentityCardBody>
        {!canPersistToApi ? (
          <p className="mb-6 rounded-xl border border-border border-l-4 border-l-primary bg-surface-muted px-4 py-3 text-sm leading-relaxed text-fg-secondary">
            {t("errorNotEditable")}
          </p>
        ) : null}

        <form onSubmit={(e) => void onSubmit(e)} className="flex flex-col gap-6">
          <div className="space-y-2">
            <label htmlFor="profile-name" className="block text-sm font-medium text-fg">
              {t("nameLabel")}
            </label>
            <AppInput
              id="profile-name"
              type="text"
              value={name}
              autoComplete="name"
              disabled={busy || !canPersistToApi}
              className="w-full transition-shadow focus:shadow-sm"
              aria-label={t("nameLabel")}
              onChange={(event) => {
                setName(event.target.value);
              }}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="profile-email" className="block text-sm font-medium text-fg">
              {t("emailLabel")}
            </label>
            <AppInput
              id="profile-email"
              type="email"
              value={email}
              autoComplete="email"
              disabled={busy || !canPersistToApi}
              className="w-full transition-shadow focus:shadow-sm"
              aria-label={t("emailLabel")}
              onChange={(event) => {
                setEmail(event.target.value);
              }}
            />
          </div>
          <AppButton type="submit" disabled={!canSave} variant="primary" className="mt-1 w-full">
            {busy ? t("saveBusy") : t("saveIdle")}
          </AppButton>
        </form>
      </IdentityCardBody>

      <IdentityCardFooterNav>
        <AppLink href="/" className="font-medium text-fg-secondary hover:text-fg">
          {t("backHome")}
        </AppLink>
      </IdentityCardFooterNav>
    </IdentityCardRoot>
  );
}
