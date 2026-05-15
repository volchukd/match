import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { auth } from "@/shared/lib/auth";
import UserProfilePage from "@/pages/users/user-profile/ui/user-profile-page";
import { fetchPublicUserById, fetchPublicUserReviews } from "@/entities/user/api";
import type { User } from "@/entities/user/model/types";
import type { ReviewsPanelGate } from "@/features/leave-review/model/types";
import { parseUuidParam } from "@/shared/lib/uuid-param";

type Props = {
  params: Promise<{ locale: string; id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "userProfile" });
  const userId = parseUuidParam(id);
  if (!userId) {
    return { title: t("metadataTitleFallback") };
  }
  try {
    const user = await fetchPublicUserById(userId);
    return { title: user.name };
  } catch {
    return { title: t("metadataTitleFallback") };
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const userId = parseUuidParam(id);
  if (!userId) {
    notFound();
  }

  let user: User.Public;
  let reviews: User.ReviewListItem[] = [];

  try {
    user = await fetchPublicUserById(userId);
  } catch {
    notFound();
  }

  try {
    reviews = await fetchPublicUserReviews(userId);
  } catch {
    reviews = [];
  }

  const session = await auth();
  const viewerId = session?.user?.id;
  const isOwnProfile = viewerId !== undefined && viewerId === user.id;
  const isDbViewer = typeof viewerId === "string" && parseUuidParam(viewerId) !== null;

  let reviewGate: ReviewsPanelGate = "signIn";
  if (isOwnProfile) {
    reviewGate = "none";
  } else if (!session?.user) {
    reviewGate = "signIn";
  } else if (!isDbViewer) {
    reviewGate = "oauthOnly";
  } else {
    reviewGate = "form";
  }

  return (
    <UserProfilePage
      user={user}
      reviews={reviews}
      isOwnProfile={isOwnProfile}
      reviewGate={reviewGate}
    />
  );
}
