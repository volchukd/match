"use client";

import { signIn } from "next-auth/react";
import { useTranslations } from "next-intl";
import AppButton from "@/shared/ui/button/AppButton";

interface OAuthButtonsProps {
  showGoogle: boolean;
  showGitHub: boolean;
  callbackUrl: string;
  namespace: "login" | "register";
}

export default function OAuthButtons({
  showGoogle,
  showGitHub,
  callbackUrl,
  namespace,
}: OAuthButtonsProps) {
  const t = useTranslations(namespace);
  const tc = useTranslations("common");

  if (!showGoogle && !showGitHub) return null;

  return (
    <div className="flex flex-col gap-3">
      {showGoogle && (
        <AppButton
          type="button"
          variant="secondary"
          className="w-full"
          onClick={() => void signIn("google", { callbackUrl })}
        >
          {t("continueWithGoogle")}
        </AppButton>
      )}
      {showGitHub && (
        <AppButton
          type="button"
          variant="secondary"
          className="w-full"
          onClick={() => void signIn("github", { callbackUrl })}
        >
          {t("continueWithGitHub")}
        </AppButton>
      )}
      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center" aria-hidden>
          <span className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-surface-base px-2 text-fg-muted">{tc("orEmail")}</span>
        </div>
      </div>
    </div>
  );
}
