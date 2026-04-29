import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import LoginForm from "@/features/auth/login-by-pass/ui/LoginForm";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";
import {
  IdentityCardFormBodySkeleton,
  IdentityCardHero,
  IdentityCardHeroSkeletonRow,
  IdentityCardRoot,
} from "@/shared/ui/identity-card/IdentityCard";
import {
  SurfaceGradientLayout,
  SurfaceGradientPageHeader,
} from "@/shared/ui/surface-gradient-page/SurfaceGradientPage";

function oauthFlags() {
  const google =
    Boolean(process.env.AUTH_GOOGLE_ID?.trim()) && Boolean(process.env.AUTH_GOOGLE_SECRET?.trim());
  const github =
    Boolean(process.env.AUTH_GITHUB_ID?.trim()) && Boolean(process.env.AUTH_GITHUB_SECRET?.trim());
  return { showGoogle: google, showGitHub: github };
}

export default async function LoginPage() {
  const tLogin = await getTranslations("login");
  const { showGoogle, showGitHub } = oauthFlags();

  return (
    <SurfaceGradientLayout>
      <SurfaceGradientPageHeader
        title={tLogin("title")}
        subtitle={tLogin("subtitle")}
        actions={<LocaleSwitcher />}
      />

      <Suspense
        fallback={
          <IdentityCardRoot pulse>
            <IdentityCardHero variant="muted">
              <IdentityCardHeroSkeletonRow />
            </IdentityCardHero>
            <IdentityCardFormBodySkeleton />
          </IdentityCardRoot>
        }
      >
        <LoginForm showGoogle={showGoogle} showGitHub={showGitHub} />
      </Suspense>
    </SurfaceGradientLayout>
  );
}
