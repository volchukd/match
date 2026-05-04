import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import UsersPage from "@/pages/users/ui/users-page";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "users" });
  return { title: t("title") };
}

export default UsersPage;
