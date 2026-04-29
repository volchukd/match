"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { normalizeEmail } from "@/shared/lib/normalize-email";
import { safeCallbackUrl } from "@/shared/lib/safe-callback-url";
import type { User } from "@/entities/user/model/types";

const MIN_PASSWORD_LENGTH = 8;

function apiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<{ error?: string }>(error)) {
    return error.response?.data?.error ?? fallback;
  }
  return fallback;
}

export interface RegisterFields {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function useRegister() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = safeCallbackUrl(searchParams.get("callbackUrl"));
  const t = useTranslations("register");

  const [fields, setFields] = useState<RegisterFields>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [submitting, setSubmitting] = useState(false);

  function setField<K extends keyof RegisterFields>(key: K, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();

    if (fields.password !== fields.confirmPassword) {
      toast.error(t("errorPasswordMismatch"));
      return;
    }
    if (fields.password.length < MIN_PASSWORD_LENGTH) {
      toast.error(t("errorPasswordTooShort", { min: MIN_PASSWORD_LENGTH }));
      return;
    }

    const payload: User.CreateBody = {
      name: fields.name.trim(),
      email: normalizeEmail(fields.email),
      password: fields.password,
    };

    setSubmitting(true);
    try {
      try {
        await axios.post<User.Public>("/api/users", payload, {
          headers: { "Content-Type": "application/json" },
        });
      } catch (error: unknown) {
        toast.error(apiErrorMessage(error, t("errorGeneric")));
        return;
      }

      const result = await signIn("credentials", {
        email: payload.email,
        password: payload.password,
        redirect: false,
        callbackUrl,
      });

      if (result?.error) {
        toast.error(t("accountCreatedSignIn"));
        router.push(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
        return;
      }
      if (result?.ok) {
        router.push(callbackUrl);
        router.refresh();
        return;
      }
      toast.error(t("accountCreatedSignInFailed"));
      router.push(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
    } finally {
      setSubmitting(false);
    }
  }

  return { fields, setField, submitting, callbackUrl, onSubmit, MIN_PASSWORD_LENGTH };
}
