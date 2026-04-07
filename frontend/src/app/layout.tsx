import type { Metadata } from "next";
import AuthSessionProvider from "@/features/auth/login-by-pass/model/AuthSessionProvider";
import AppToaster from "@/shared/ui/toaster/AppToaster";
import StoreProvider from "@/app/providers/StoreProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Match App",
  description: "Next.js + Redux + Prisma",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-surface-base text-fg antialiased">
        <AuthSessionProvider>
          <StoreProvider>
            {children}
            <AppToaster />
          </StoreProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
