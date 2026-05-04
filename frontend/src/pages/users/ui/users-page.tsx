import { getTranslations } from "next-intl/server";
import { fetchPublicUsers } from "@/entities/user/api";
import ProfileToolbar from "@/features/profile-edit/ui/ProfileToolbar";
import AppHomeLink from "@/shared/ui/link/AppHomeLink";
import AppNavLink from "@/shared/ui/link/AppNavLink";
import { profileDisplayPrimary } from "@/shared/lib/profile-display";
import { IdentityCardBody, IdentityCardRoot } from "@/shared/ui/identity-card/IdentityCard";
import {
  SurfaceGradientLayout,
  SurfaceGradientPageHeader,
} from "@/shared/ui/surface-gradient-page/SurfaceGradientPage";

export default async function UsersPage() {
  const t = await getTranslations("users");
  const users = await fetchPublicUsers();
  const displayFallback = t("memberFallback");

  return (
    <SurfaceGradientLayout>
      <SurfaceGradientPageHeader
        title={t("title")}
        subtitle={t("subtitle")}
        actions={<ProfileToolbar />}
      />

      <IdentityCardRoot>
        <IdentityCardBody>
          {users.length === 0 ? (
            <p className="text-sm text-fg-secondary">{t("empty")}</p>
          ) : (
            <ul className="space-y-3">
              {users.map((user) => {
                const label = profileDisplayPrimary(user.name, user.email, displayFallback, {
                  normalizeEmail: true,
                });
                const nameTrim = typeof user.name === "string" ? user.name.trim() : "";
                const description = nameTrim.length > 0 ? user.email : undefined;
                return (
                  <li key={user.id}>
                    <AppNavLink href={`/users/${user.id}`} description={description}>
                      {label}
                    </AppNavLink>
                  </li>
                );
              })}
            </ul>
          )}

          <AppHomeLink className="mt-8">{t("backHome")}</AppHomeLink>
        </IdentityCardBody>
      </IdentityCardRoot>
    </SurfaceGradientLayout>
  );
}
