"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import AppButton from "@/shared/ui/button/AppButton";
import AppInput from "@/shared/ui/input/AppInput";
import { normalizeEmail } from "@/shared/lib/normalize-email";

function safeCallbackUrl(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/";
  }
  return raw;
}

export interface LoginFormProps {
  showGoogle: boolean;
  showGitHub: boolean;
}

export default function LoginForm({ showGoogle, showGitHub }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = safeCallbackUrl(searchParams.get("callbackUrl"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await signIn("credentials", {
        email: normalizeEmail(email),
        password,
        redirect: false,
        callbackUrl,
      });
      if (result?.error) {
        toast.error("Invalid email or password.");
        return;
      }
      if (result?.ok) {
        router.push(callbackUrl);
        router.refresh();
        return;
      }
      toast.error("Sign-in failed. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const showOAuthDivider = showGoogle || showGitHub;

  return (
    <div className="w-full max-w-sm space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-fg">Sign in</h1>
        <p className="mt-1 text-sm text-fg-muted">Use your account to continue.</p>
      </div>

      {showOAuthDivider && (
        <div className="flex flex-col gap-3">
          {showGoogle && (
            <AppButton
              type="button"
              variant="secondary"
              className="w-full"
              onClick={() => void signIn("google", { callbackUrl })}
            >
              Continue with Google
            </AppButton>
          )}
          {showGitHub && (
            <AppButton
              type="button"
              variant="secondary"
              className="w-full"
              onClick={() => void signIn("github", { callbackUrl })}
            >
              Continue with GitHub
            </AppButton>
          )}
          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center" aria-hidden>
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-surface-base px-2 text-fg-muted">or email</span>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={(e) => void onSubmit(e)} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="block text-sm font-medium text-fg-secondary">
            Email
          </label>
          <AppInput
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(ev) => setEmail(ev.target.value)}
            className="w-full"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="login-password" className="block text-sm font-medium text-fg-secondary">
            Password
          </label>
          <AppInput
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(ev) => setPassword(ev.target.value)}
            className="w-full"
          />
        </div>
        <AppButton type="submit" className="mt-2 w-full" disabled={submitting}>
          {submitting ? "Signing in…" : "Sign in"}
        </AppButton>
      </form>
    </div>
  );
}
