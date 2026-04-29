import { Suspense } from "react";
import { useTranslations } from "next-intl";
import AppLink from "@/shared/ui/link/AppLink";
import RegisterForm from "@/features/auth/register/ui/RegisterForm";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";

function oauthFlags() {
  const google =
    Boolean(process.env.AUTH_GOOGLE_ID?.trim()) && Boolean(process.env.AUTH_GOOGLE_SECRET?.trim());
  const github =
    Boolean(process.env.AUTH_GITHUB_ID?.trim()) && Boolean(process.env.AUTH_GITHUB_SECRET?.trim());
  return { showGoogle: google, showGitHub: github };
}

export default function RegisterPage() {
  const { showGoogle, showGitHub } = oauthFlags();
  const t = useTranslations();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface-base px-4 py-12 text-fg">
      <Suspense
        fallback={
          <div className="w-full max-w-sm animate-pulse space-y-4 rounded-xl border border-border bg-surface-muted p-8">
            <div className="h-8 w-48 rounded bg-border" />
            <div className="h-10 w-full rounded bg-border" />
            <div className="h-10 w-full rounded bg-border" />
            <div className="h-10 w-full rounded bg-border" />
          </div>
        }
      >
        <RegisterForm showGoogle={showGoogle} showGitHub={showGitHub} />
      </Suspense>
      <div className="mt-6">
        <LocaleSwitcher />
      </div>
      <p className="mt-4 text-center text-sm text-fg-muted">
        <AppLink href="/guest">{t("common.guestPage")}</AppLink>
        <span className="mx-2 text-border" aria-hidden>
          ·
        </span>
        <AppLink href="/">{t("common.home")}</AppLink>
      </p>
    </main>
  );
}
