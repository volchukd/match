"use client";

import { useTranslations } from "next-intl";
import AppButton from "@/shared/ui/button/AppButton";
import AppLink from "@/shared/ui/link/AppLink";
import FormField from "@/shared/ui/form-field/FormField";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";
import OAuthButtons from "@/features/auth/login-by-pass/ui/OAuthButtons";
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

  return (
    <div className="w-full max-w-sm space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-fg">{t("title")}</h1>
        <p className="mt-1 text-sm text-fg-muted">{t("subtitle")}</p>
      </div>

      <OAuthButtons
        showGoogle={showGoogle}
        showGitHub={showGitHub}
        callbackUrl={callbackUrl}
        namespace="register"
      />

      <form onSubmit={(e) => void onSubmit(e)} className="space-y-4">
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
        <AppButton type="submit" className="mt-2 w-full" disabled={submitting}>
          {submitting ? t("submitBusy") : t("submitIdle")}
        </AppButton>
      </form>

      <footer className="space-y-6 border-t border-border pt-6">
        <p className="text-center text-sm text-fg-muted">
          {t("alreadyHaveAccount")}{" "}
          <AppLink href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}>
            {tc("signIn")}
          </AppLink>
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-2 text-sm text-fg-muted sm:gap-x-3">
          <AppLink href="/guest" className="shrink-0">
            {tc("guestPage")}
          </AppLink>
          <span className="select-none text-border" aria-hidden>
            ·
          </span>
          <AppLink href="/" className="shrink-0">
            {tc("home")}
          </AppLink>
          <span className="select-none text-border" aria-hidden>
            ·
          </span>
          <LocaleSwitcher />
        </nav>
      </footer>
    </div>
  );
}
