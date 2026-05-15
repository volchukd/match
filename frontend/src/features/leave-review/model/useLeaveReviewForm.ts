"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import axios from "axios";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { User } from "@/entities/user/model/types";
import { thunkErrorMessage } from "@/shared/lib/thunk-error";

export function useLeaveReviewForm(rateeId: string) {
  const t = useTranslations("userProfile");
  const router = useRouter();
  const busyRef = useRef(false);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (busyRef.current) return;
      busyRef.current = true;
      setBusy(true);
      try {
        const trimmed = body.trim();
        await axios.post<User.PostReviewResponse>(`/api/users/${rateeId}/reviews`, {
          rating,
          body: trimmed.length > 0 ? trimmed : null,
        });
        toast.success(t("reviewSuccessToast"));
        setBody("");
        router.refresh();
      } catch (err: unknown) {
        if (axios.isAxiosError<{ error?: string }>(err) && err.response?.status === 400) {
          if (err.response.data?.error === "not_db_user") {
            toast.error(t("reviewErrorNotDbUser"));
            return;
          }
        }
        toast.error(thunkErrorMessage(err, t("reviewErrorFallback")));
      } finally {
        busyRef.current = false;
        setBusy(false);
      }
    },
    [body, rateeId, rating, router, t],
  );

  return { rating, setRating, body, setBody, busy, onSubmit };
}
