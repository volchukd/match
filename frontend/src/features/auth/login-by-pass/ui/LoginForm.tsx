"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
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
import { normalizeEmail } from "@/shared/lib/normalize-email";
import { safeCallbackUrl } from "@/shared/lib/safe-callback-url";

export interface LoginFormProps {
  showGoogle: boolean;
  showGitHub: boolean;
}

export default function LoginForm({ showGoogle, showGitHub }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = safeCallbackUrl(searchParams.get("callbackUrl"));
  const t = useTranslations("login");
  const tCommon = useTranslations("common");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await signIn("credentials", {
        email: normalizeEmail(email),
        password,
        redirect: false,
        callbackUrl,
      });
      if (result?.error) {
        toast.error(t("errorInvalidCredentials"));
        return;
      }
      if (result?.ok) {
        router.push(callbackUrl);
        router.refresh();
        return;
      }
      toast.error(t("errorGeneric"));
    } finally {
      setSubmitting(false);
    }
  }

  const showOAuth = showGoogle || showGitHub;

  return (
    <IdentityCardRoot>
      {showOAuth ? (
        <IdentityCardHero>
          <OAuthButtons
            showGoogle={showGoogle}
            showGitHub={showGitHub}
            callbackUrl={callbackUrl}
            namespace="login"
            orEmailBackdropClassName="bg-surface-muted"
          />
        </IdentityCardHero>
      ) : null}

      <IdentityCardBody>
        <form onSubmit={(e) => void onSubmit(e)} className="flex flex-col gap-6">
          <FormField
            id="login-email"
            label={t("emailLabel")}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
          />
          <FormField
            id="login-password"
            label={t("passwordLabel")}
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(ev) => setPassword(ev.target.value)}
          />
          <AppButton type="submit" variant="primary" className="mt-1 w-full" disabled={submitting}>
            {submitting ? t("submitBusy") : t("submitIdle")}
          </AppButton>
        </form>
      </IdentityCardBody>

      <IdentityCardFooterNav>
        <div className="flex max-w-xs flex-col items-center gap-6 text-center text-sm text-fg-secondary">
          <p>
            {t("noAccount")}{" "}
            <AppLink
              href={`/register?callbackUrl=${encodeURIComponent(callbackUrl)}`}
              className="font-medium"
            >
              {t("createOne")}
            </AppLink>
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3">
            <AppLink href="/guest" className="shrink-0">
              {tCommon("guestPage")}
            </AppLink>
            <span className="select-none text-border" aria-hidden>
              ·
            </span>
            <AppLink href="/" className="shrink-0">
              {tCommon("home")}
            </AppLink>
          </nav>
        </div>
      </IdentityCardFooterNav>
    </IdentityCardRoot>
  );
}
