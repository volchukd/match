import { useTranslations } from "next-intl";
import ProfileEditForm from "@/features/profile-edit/ui/ProfileEditForm";
import ProfileToolbar from "@/features/profile-edit/ui/ProfileToolbar";
import {
  SurfaceGradientLayout,
  SurfaceGradientPageHeader,
} from "@/shared/ui/surface-gradient-page/SurfaceGradientPage";

export default function ProfilePage() {
  const t = useTranslations("profile");

  return (
    <SurfaceGradientLayout>
      <SurfaceGradientPageHeader
        title={t("title")}
        subtitle={t("subtitle")}
        actions={<ProfileToolbar />}
      />

      <ProfileEditForm />
    </SurfaceGradientLayout>
  );
}
