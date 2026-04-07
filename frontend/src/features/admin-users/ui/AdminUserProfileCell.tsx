"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { thunkErrorMessage } from "@/shared/lib/thunk-error";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import type { AdminUser } from "@/entities/user/model/types";
import {
  clearProfileUpdateError,
  updateAdminUserProfile,
} from "@/features/admin-users/model/adminSlice";
import AppButton from "@/shared/ui/button/AppButton";
import AppInput from "@/shared/ui/input/AppInput";
import { normalizeEmail } from "@/shared/lib/normalize-email";

interface AdminUserProfileCellProps {
  user: AdminUser.Public;
}

export default function AdminUserProfileCell({ user }: AdminUserProfileCellProps) {
  const dispatch = useAppDispatch();
  const profileUpdateUserId = useAppSelector((s) => s.admin.profileUpdateUserId);
  const profileUpdateErrorUserId = useAppSelector((s) => s.admin.profileUpdateErrorUserId);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [prevUpdatedAt, setPrevUpdatedAt] = useState(user.updatedAt);

  if (user.updatedAt !== prevUpdatedAt) {
    setPrevUpdatedAt(user.updatedAt);
    setName(user.name);
    setEmail(user.email);
  }

  const busy = profileUpdateUserId === user.id;

  const nameTrim = name.trim();
  const emailNorm = normalizeEmail(email);
  const dirty = nameTrim !== user.name || emailNorm !== user.email;
  const canSave = nameTrim.length > 0 && emailNorm.length > 0 && dirty;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSave) return;

    try {
      await dispatch(
        updateAdminUserProfile({
          userId: user.id,
          name: nameTrim,
          email: emailNorm,
        }),
      ).unwrap();
      toast.success("Profile saved");
    } catch (err: unknown) {
      toast.error(thunkErrorMessage(err, "Failed to update profile"));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex min-w-[220px] max-w-md flex-col gap-2 py-1">
      <AppInput
        type="text"
        placeholder="Name"
        value={name}
        autoComplete="name"
        disabled={busy}
        aria-label="User name"
        onChange={(event) => {
          setName(event.target.value);
          if (profileUpdateErrorUserId === user.id) dispatch(clearProfileUpdateError());
        }}
      />
      <AppInput
        type="email"
        placeholder="Email"
        value={email}
        autoComplete="email"
        disabled={busy}
        aria-label="User email"
        onChange={(event) => {
          setEmail(event.target.value);
          if (profileUpdateErrorUserId === user.id) dispatch(clearProfileUpdateError());
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        <AppButton type="submit" disabled={busy || !canSave} variant="secondary">
          {busy ? "Saving…" : "Save"}
        </AppButton>
      </div>
    </form>
  );
}
