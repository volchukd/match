"use client";

import { FormEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { clearCreateError, createAdminUser } from "@/features/admin-users/model/adminSlice";
import AppButton from "@/shared/ui/button/AppButton";
import AppInput from "@/shared/ui/input/AppInput";
import { normalizeEmail } from "@/shared/lib/normalize-email";

export default function AdminUserCreateForm() {
  const dispatch = useAppDispatch();
  const { creating, createError } = useAppSelector((state) => state.admin);
  const t = useTranslations("admin.createForm");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [created, setCreated] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCreated(false);

    const trimmedName = name.trim();
    const normalizedEmail = normalizeEmail(email);
    if (!trimmedName || !normalizedEmail || password.length < 8) return;

    const resultAction = await dispatch(
      createAdminUser({
        name: trimmedName,
        email: normalizedEmail,
        password,
      }),
    );

    if (createAdminUser.fulfilled.match(resultAction)) {
      setName("");
      setEmail("");
      setPassword("");
      setCreated(true);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-surface-muted p-4">
      <div className="grid gap-3">
        <AppInput
          type="text"
          placeholder={t("namePlaceholder")}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (createError) dispatch(clearCreateError());
          }}
        />
        <AppInput
          type="email"
          placeholder={t("emailPlaceholder")}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (createError) dispatch(clearCreateError());
          }}
        />
        <AppInput
          type="password"
          placeholder={t("passwordPlaceholder")}
          value={password}
          autoComplete="new-password"
          onChange={(event) => {
            setPassword(event.target.value);
            if (createError) dispatch(clearCreateError());
          }}
        />
      </div>

      <AppButton type="submit" disabled={creating} className="mt-4">
        {creating ? t("submitBusy") : t("submitIdle")}
      </AppButton>

      {createError && (
        <p className="mt-3 text-sm text-danger">
          {t("errorPrefix")} {createError}
        </p>
      )}
      {created && <p className="mt-3 text-sm text-success">{t("successMessage")}</p>}
    </form>
  );
}
