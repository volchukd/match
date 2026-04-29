"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import AppButton from "@/shared/ui/button/AppButton";
import AppLink from "@/shared/ui/link/AppLink";
import FormField from "@/shared/ui/form-field/FormField";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";
import OAuthButtons from "@/features/auth/login-by-pass/ui/OAuthButtons";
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
        namespace="login"
      />

      <form onSubmit={(e) => void onSubmit(e)} className="space-y-4">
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
        <AppButton type="submit" className="mt-2 w-full" disabled={submitting}>
          {submitting ? t("submitBusy") : t("submitIdle")}
        </AppButton>
      </form>

      <footer className="space-y-6 border-t border-border pt-6">
        <p className="text-center text-sm text-fg-muted">
          {t("noAccount")}{" "}
          <AppLink href={`/register?callbackUrl=${encodeURIComponent(callbackUrl)}`}>
            {t("createOne")}
          </AppLink>
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-2 text-sm text-fg-muted sm:gap-x-3">
          <AppLink href="/guest" className="shrink-0">
            {tCommon("guestPage")}
          </AppLink>
          <span className="select-none text-border" aria-hidden>
            ·
          </span>
          <AppLink href="/" className="shrink-0">
            {tCommon("home")}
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
