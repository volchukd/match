"use client";

import { getSession, signOut, useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { thunkErrorMessage } from "@/shared/lib/thunk-error";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { revokeAdminUserSessions } from "@/features/admin-users/model/adminSlice";
import { normalizeEmail } from "@/shared/lib/normalize-email";
import AppButton from "@/shared/ui/button/AppButton";

interface AdminUserRevokeSessionsCellProps {
  userId: number;
  userEmail: string;
}

function isCurrentSessionUser(
  sessionUserId: string | undefined,
  sessionEmail: string | null | undefined,
  targetUserId: number,
  targetEmail: string,
): boolean {
  if (sessionUserId === String(targetUserId)) {
    return true;
  }
  const sid = sessionUserId?.trim();
  if (sid !== undefined && sid.length > 0 && Number(sid) === targetUserId) {
    return true;
  }
  const s = typeof sessionEmail === "string" ? normalizeEmail(sessionEmail) : "";
  return s.length > 0 && s === normalizeEmail(targetEmail);
}

async function signOutAndHardRedirectToLogin(): Promise<void> {
  await signOut({ redirect: false });
  const url = `${window.location.origin}/login`;
  window.location.assign(url);
}

export default function AdminUserRevokeSessionsCell({
  userId,
  userEmail,
}: AdminUserRevokeSessionsCellProps) {
  const dispatch = useAppDispatch();
  const { data: session } = useSession();
  const revokeSessionsUserId = useAppSelector((s) => s.admin.revokeSessionsUserId);
  const t = useTranslations("admin.sessions");

  const busy = revokeSessionsUserId === userId;

  const handleClick = async () => {
    try {
      await dispatch(revokeAdminUserSessions({ userId })).unwrap();

      const live = (await getSession()) ?? session;
      if (isCurrentSessionUser(live?.user?.id, live?.user?.email ?? undefined, userId, userEmail)) {
        await signOutAndHardRedirectToLogin();
        return;
      }

      toast.success(t("successToast"));
    } catch (err: unknown) {
      toast.error(thunkErrorMessage(err, t("errorFallback")));
    }
  };

  return (
    <div className="flex flex-col gap-1 py-1">
      <AppButton
        type="button"
        variant="secondary"
        disabled={busy}
        className="w-full min-w-[9rem] sm:w-auto"
        onClick={() => void handleClick()}
      >
        {busy ? t("revokeBusy") : t("revokeIdle")}
      </AppButton>
    </div>
  );
}
