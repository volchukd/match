import { useTranslations } from "next-intl";
import AppLink from "@/shared/ui/link/AppLink";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";

export default function GuestPage() {
  const t = useTranslations();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface-base px-4 py-12 text-fg">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold tracking-tight">{t("guest.title")}</h1>
        <p className="mt-3 text-sm text-fg-muted">{t("guest.description")}</p>
        <p className="mt-8">
          <AppLink href="/login" className="text-base">
            {t("common.signIn")}
          </AppLink>
        </p>
        <div className="mt-8 flex justify-center">
          <LocaleSwitcher />
        </div>
      </div>
    </main>
  );
}
