"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { thunkErrorMessage } from "@/shared/lib/thunk-error";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import {
  changeAdminUserPassword,
  clearPasswordChangeError,
} from "@/features/admin-users/model/adminSlice";
import AppButton from "@/shared/ui/button/AppButton";
import AppInput from "@/shared/ui/input/AppInput";

const MIN_LEN = 8;

interface AdminUserPasswordCellProps {
  userId: number;
}

export default function AdminUserPasswordCell({ userId }: AdminUserPasswordCellProps) {
  const dispatch = useAppDispatch();
  const passwordChangeUserId = useAppSelector((s) => s.admin.passwordChangeUserId);
  const passwordChangeErrorUserId = useAppSelector((s) => s.admin.passwordChangeErrorUserId);

  const [password, setPassword] = useState("");

  const busy = passwordChangeUserId === userId;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password.length < MIN_LEN) return;

    try {
      await dispatch(changeAdminUserPassword({ userId, password })).unwrap();
      setPassword("");
      toast.success("Password updated");
    } catch (err: unknown) {
      toast.error(thunkErrorMessage(err, "Failed to change password"));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex min-w-[220px] flex-col gap-2 py-1">
      <div className="flex flex-wrap items-end gap-2">
        <AppInput
          type="password"
          placeholder="New password"
          value={password}
          autoComplete="new-password"
          disabled={busy}
          className="min-w-[140px] flex-1"
          onChange={(event) => {
            setPassword(event.target.value);
            if (passwordChangeErrorUserId === userId) dispatch(clearPasswordChangeError());
          }}
        />
        <AppButton type="submit" disabled={busy || password.length < MIN_LEN} variant="secondary">
          {busy ? "Saving…" : "Update"}
        </AppButton>
      </div>
    </form>
  );
}
