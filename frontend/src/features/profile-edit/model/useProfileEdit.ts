"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import type { User } from "@/entities/user/model/types";
import { normalizeEmail } from "@/shared/lib/normalize-email";
import { profileDisplayPrimary } from "@/shared/lib/profile-display";
import { profileInitials } from "@/shared/lib/profile-initials";
import { thunkErrorMessage } from "@/shared/lib/thunk-error";
import { isUuidString } from "@/shared/lib/uuid-param";

export function canPersistProfile(userId: string): boolean {
  return isUuidString(userId);
}

export function useProfileEdit() {
  const { data: session, status, update } = useSession();
  const t = useTranslations("profile");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [baseline, setBaseline] = useState<{ name: string; email: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (status !== "authenticated" || !session?.user) return;
    const n = typeof session.user.name === "string" ? session.user.name : "";
    const e = typeof session.user.email === "string" ? session.user.email : "";
    setName(n);
    setEmail(e);
    setBaseline({ name: n, email: e });
  }, [status, session?.user]);

  const nameTrim = name.trim();
  const emailNorm = normalizeEmail(email);

  const initials = useMemo(() => profileInitials(name, email), [name, email]);

  const headline = useMemo(
    () =>
      profileDisplayPrimary(nameTrim, email, t("displayFallback"), {
        normalizeEmail: true,
      }),
    [email, nameTrim, t],
  );

  const userId = session?.user?.id ?? "";
  const canPersistToApi =
    status === "authenticated" && Boolean(session?.user) && canPersistProfile(userId);

  const dirty = baseline !== null && (nameTrim !== baseline.name || emailNorm !== baseline.email);
  const canSave = canPersistToApi && nameTrim.length > 0 && emailNorm.length > 0 && dirty && !busy;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSave) return;

    setBusy(true);
    try {
      const { data } = await axios.patch<User.Public>("/api/profile", {
        name: nameTrim,
        email: emailNorm,
      });
      await update({
        name: data.name,
        email: data.email,
      });
      setBaseline({ name: data.name, email: data.email });
      setName(data.name);
      setEmail(data.email);
      toast.success(t("successToast"));
    } catch (err: unknown) {
      if (axios.isAxiosError<{ error?: string }>(err) && err.response?.status === 400) {
        const code = err.response.data?.error;
        if (code === "not_db_user") {
          toast.error(t("errorNotEditable"));
          setBusy(false);
          return;
        }
      }
      toast.error(thunkErrorMessage(err, t("errorFallback")));
    } finally {
      setBusy(false);
    }
  }

  return {
    status,
    sessionUser: session?.user,
    name,
    setName,
    email,
    setEmail,
    initials,
    headline,
    canPersistToApi,
    canSave,
    busy,
    onSubmit,
  };
}
