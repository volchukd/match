import { useTranslations } from "next-intl";
import AppLink from "@/shared/ui/link/AppLink";
import LocaleSwitcher from "@/shared/ui/locale-switcher/LocaleSwitcher";
import { IdentityCardBody, IdentityCardRoot } from "@/shared/ui/identity-card/IdentityCard";
import {
  SurfaceGradientLayout,
  SurfaceGradientPageHeader,
} from "@/shared/ui/surface-gradient-page/SurfaceGradientPage";

export default function GuestPage() {
  const t = useTranslations();

  return (
    <SurfaceGradientLayout>
      <SurfaceGradientPageHeader
        title={t("guest.title")}
        subtitle={t("guest.description")}
        actions={<LocaleSwitcher />}
      />

      <IdentityCardRoot>
        <IdentityCardBody>
          <div className="flex justify-center">
            <AppLink
              href="/login"
              className="text-base font-medium text-fg-secondary hover:text-fg"
            >
              {t("common.signIn")}
            </AppLink>
          </div>
        </IdentityCardBody>
      </IdentityCardRoot>
    </SurfaceGradientLayout>
  );
}
