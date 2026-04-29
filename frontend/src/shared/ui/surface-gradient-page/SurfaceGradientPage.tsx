import type { ReactNode } from "react";

type SurfaceGradientPageProps = {
  children: ReactNode;
  /** Extra classes on `<main>` (padding, typography). */
  className?: string;
};

/** Full-viewport gradient background shell with optional decorative top glow. */
export function SurfaceGradientPage({
  children,
  className = "px-4 py-12 text-fg sm:py-16",
}: SurfaceGradientPageProps) {
  return (
    <main
      className={`relative min-h-screen overflow-hidden bg-gradient-to-b from-surface-muted via-surface-base to-surface-muted ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 h-80 bg-gradient-to-b from-border/40 to-transparent"
        aria-hidden
      />
      {children}
    </main>
  );
}

/** Centered narrow column inside {@link SurfaceGradientPage}. */
export function SurfaceGradientPageColumn({ children }: { children: ReactNode }) {
  return <div className="relative mx-auto max-w-lg">{children}</div>;
}

/** Full gradient page + narrow column — shared layout for matching route sections (home, profile, …). */
export function SurfaceGradientLayout({ children }: { children: ReactNode }) {
  return (
    <SurfaceGradientPage>
      <SurfaceGradientPageColumn>{children}</SurfaceGradientPageColumn>
    </SurfaceGradientPage>
  );
}

type SurfaceGradientPageHeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
};

/** Page title + subtitle + optional right-side actions row (toolbar, locale switcher, …). */
export function SurfaceGradientPageHeader({
  title,
  subtitle,
  actions,
}: SurfaceGradientPageHeaderProps) {
  return (
    <header className="mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-fg sm:text-4xl">{title}</h1>
        {subtitle != null ? (
          <p className="max-w-md text-base leading-relaxed text-fg-secondary">{subtitle}</p>
        ) : null}
      </div>
      {actions != null ? (
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-3">{actions}</div>
      ) : null}
    </header>
  );
}
