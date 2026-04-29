import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import AuthSessionProvider from "@/features/auth/login-by-pass/model/AuthSessionProvider";
import AppToaster from "@/shared/ui/toaster/AppToaster";
import StoreProvider from "@/app/providers/StoreProvider";
import { routing } from "@/shared/lib/i18n/routing";
import type { Locale } from "@/shared/lib/i18n/config";
import "../globals.css";

export const metadata: Metadata = {
  title: "Match App",
  description: "Next.js + Redux + Prisma",
};

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="min-h-screen bg-surface-base text-fg antialiased">
        <NextIntlClientProvider messages={messages}>
          <AuthSessionProvider>
            <StoreProvider>
              {children}
              <AppToaster />
            </StoreProvider>
          </AuthSessionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
