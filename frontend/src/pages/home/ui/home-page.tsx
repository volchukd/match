"use client";

import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import ProfileToolbar from "@/features/profile-edit/ui/ProfileToolbar";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";
import {
  SurfaceGradientLayout,
  SurfaceGradientPageHeader,
} from "@/shared/ui/surface-gradient-page/SurfaceGradientPage";
import HomePageSessionSection from "@/pages/home/ui/HomePageSessionSection";

export default function HomePage() {
  const { data: session, status } = useSession();
  const t = useTranslations();

  return (
    <SurfaceGradientLayout>
      <SurfaceGradientPageHeader
        title={t("home.title")}
        subtitle={t("home.subtitle")}
        actions={
          status === "loading" ? (
            <div className="h-10 min-w-[11rem] animate-pulse rounded-xl bg-border" aria-hidden />
          ) : status === "authenticated" ? (
            <ProfileToolbar />
          ) : (
            <LocaleSwitcher />
          )
        }
      />

      <HomePageSessionSection status={status} session={session} />
    </SurfaceGradientLayout>
  );
}
