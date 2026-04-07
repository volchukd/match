import AppLink from "@/shared/ui/link/AppLink";

export default function GuestPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface-base px-4 py-12 text-fg">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Guest</h1>
        <p className="mt-3 text-sm text-fg-muted">
          This page is available without signing in. Sign in to use the rest of the app.
        </p>
        <p className="mt-8">
          <AppLink href="/login" className="text-base">
            Sign in
          </AppLink>
        </p>
      </div>
    </main>
  );
}
