"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/shared/lib/i18n/config";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  ru: "RU",
};

export default function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(next: Locale) {
    if (next === locale) return;
    // pathname already includes the locale prefix, swap it
    const withoutLocale = pathname.replace(new RegExp(`^/${locale}`), "") || "/";
    router.push(`/${next}${withoutLocale}`);
  }

  return (
    <div className="flex shrink-0 items-center rounded-xl border border-border bg-surface-base px-3 py-2 shadow-sm">
      <div className="flex items-center gap-1 text-sm">
        {locales.map((l, i) => (
          <span key={l} className="flex items-center gap-1">
            {i > 0 && (
              <span className="text-border" aria-hidden>
                ·
              </span>
            )}
            <button
              type="button"
              onClick={() => switchLocale(l)}
              className={
                l === locale
                  ? "font-semibold text-fg"
                  : "text-fg-muted hover:text-fg transition-colors"
              }
            >
              {LOCALE_LABELS[l]}
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
