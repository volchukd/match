"use client";

import { useTranslations } from "next-intl";
import AppButton from "@/shared/ui/button/AppButton";
import AppLink from "@/shared/ui/link/AppLink";
import FormField from "@/shared/ui/form-field/FormField";
import OAuthButtons from "@/features/auth/login-by-pass/ui/OAuthButtons";
import {
  IdentityCardBody,
  IdentityCardFooterNav,
  IdentityCardHero,
  IdentityCardRoot,
} from "@/shared/ui/identity-card/IdentityCard";
import { useRegister } from "@/features/auth/register/model/useRegister";

export interface RegisterFormProps {
  showGoogle: boolean;
  showGitHub: boolean;
}

export default function RegisterForm({ showGoogle, showGitHub }: RegisterFormProps) {
  const t = useTranslations("register");
  const tc = useTranslations("common");
  const { fields, setField, submitting, callbackUrl, onSubmit, MIN_PASSWORD_LENGTH } =
    useRegister();

  const showOAuth = showGoogle || showGitHub;

  return (
    <IdentityCardRoot>
      {showOAuth ? (
        <IdentityCardHero>
          <OAuthButtons
            showGoogle={showGoogle}
            showGitHub={showGitHub}
            callbackUrl={callbackUrl}
            namespace="register"
            orEmailBackdropClassName="bg-surface-muted"
          />
        </IdentityCardHero>
      ) : null}

      <IdentityCardBody>
        <form onSubmit={(e) => void onSubmit(e)} className="flex flex-col gap-6">
          <FormField
            id="register-name"
            label={t("nameLabel")}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={fields.name}
            onChange={(ev) => setField("name", ev.target.value)}
          />
          <FormField
            id="register-email"
            label={t("emailLabel")}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={fields.email}
            onChange={(ev) => setField("email", ev.target.value)}
          />
          <FormField
            id="register-password"
            label={t("passwordLabel")}
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={MIN_PASSWORD_LENGTH}
            value={fields.password}
            onChange={(ev) => setField("password", ev.target.value)}
            hint={t("passwordHint", { min: MIN_PASSWORD_LENGTH })}
          />
          <FormField
            id="register-confirm-password"
            label={t("confirmPasswordLabel")}
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            value={fields.confirmPassword}
            onChange={(ev) => setField("confirmPassword", ev.target.value)}
          />
          <AppButton type="submit" variant="primary" className="mt-1 w-full" disabled={submitting}>
            {submitting ? t("submitBusy") : t("submitIdle")}
          </AppButton>
        </form>
      </IdentityCardBody>

      <IdentityCardFooterNav>
        <div className="flex max-w-xs flex-col items-center gap-6 text-center text-sm text-fg-secondary">
          <p>
            {t("alreadyHaveAccount")}{" "}
            <AppLink
              href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
              className="font-medium"
            >
              {tc("signIn")}
            </AppLink>
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3">
            <AppLink href="/guest" className="shrink-0">
              {tc("guestPage")}
            </AppLink>
            <span className="select-none text-border" aria-hidden>
              ·
            </span>
            <AppLink href="/" className="shrink-0">
              {tc("home")}
            </AppLink>
          </nav>
        </div>
      </IdentityCardFooterNav>
    </IdentityCardRoot>
  );
}
