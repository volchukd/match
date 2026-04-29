import { Suspense } from "react";
import RegisterForm from "@/features/auth/register/ui/RegisterForm";

function oauthFlags() {
  const google =
    Boolean(process.env.AUTH_GOOGLE_ID?.trim()) && Boolean(process.env.AUTH_GOOGLE_SECRET?.trim());
  const github =
    Boolean(process.env.AUTH_GITHUB_ID?.trim()) && Boolean(process.env.AUTH_GITHUB_SECRET?.trim());
  return { showGoogle: google, showGitHub: github };
}

export default function RegisterPage() {
  const { showGoogle, showGitHub } = oauthFlags();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface-base px-4 py-12 text-fg">
      <Suspense
        fallback={
          <div className="w-full max-w-sm animate-pulse space-y-4 rounded-xl border border-border bg-surface-muted p-8">
            <div className="h-8 w-48 rounded bg-border" />
            <div className="h-10 w-full rounded bg-border" />
            <div className="h-10 w-full rounded bg-border" />
            <div className="h-10 w-full rounded bg-border" />
          </div>
        }
      >
        <RegisterForm showGoogle={showGoogle} showGitHub={showGitHub} />
      </Suspense>
    </main>
  );
}
