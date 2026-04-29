import type { ReactNode } from "react";

type IdentityCardRootProps = {
  children: ReactNode;
  /** Use on loading placeholders. */
  pulse?: boolean;
};

export function IdentityCardRoot({ children, pulse }: IdentityCardRootProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-border bg-surface-base shadow-sm ring-1 ring-border/60 ${pulse ? "animate-pulse" : ""}`}
    >
      {children}
    </div>
  );
}

type IdentityCardHeroProps = {
  children: ReactNode;
  /** `gradient` — profile-style strip with hairline; `muted` — skeleton / flat header. */
  variant?: "gradient" | "muted";
};

export function IdentityCardHero({ children, variant = "gradient" }: IdentityCardHeroProps) {
  if (variant === "muted") {
    return (
      <div className="border-b border-border bg-surface-muted/60 px-6 py-7 sm:px-8 sm:py-8">
        {children}
      </div>
    );
  }
  return (
    <div className="relative border-b border-border bg-gradient-to-br from-surface-muted to-surface-base px-6 py-7 sm:px-8 sm:py-8">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"
        aria-hidden
      />
      {children}
    </div>
  );
}

export function IdentityCardAvatarRow({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
      {children}
    </div>
  );
}

type IdentityCardAvatarProps = {
  initials: string;
  className?: string;
};

export function IdentityCardAvatar({ initials, className = "" }: IdentityCardAvatarProps) {
  return (
    <div
      className={`flex size-20 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-semibold tracking-tight text-primary-fg shadow-md ring-4 ring-surface-base sm:size-[5.25rem] sm:text-2xl ${className}`}
      aria-hidden
    >
      {initials}
    </div>
  );
}

type IdentityCardHeadlineProps = {
  children: ReactNode;
  /** Extra classes on the inner title line (e.g. `group-hover:` from a parent link). */
  textClassName?: string;
};

export function IdentityCardHeadline({ children, textClassName = "" }: IdentityCardHeadlineProps) {
  return (
    <div className="min-w-0 flex-1 text-center sm:text-left">
      <p
        className={`truncate text-2xl font-semibold tracking-tight text-fg sm:text-3xl ${textClassName}`}
      >
        {children}
      </p>
    </div>
  );
}

export function IdentityCardBody({ children }: { children: ReactNode }) {
  return <div className="p-6 sm:p-8">{children}</div>;
}

export function IdentityCardFooterNav({ children }: { children: ReactNode }) {
  return (
    <nav className="border-t border-border bg-surface-muted/40 px-6 py-5 sm:px-8">
      <div className="flex justify-center">{children}</div>
    </nav>
  );
}

/** Avatar + title bar placeholder for loading states. */
export function IdentityCardHeroSkeletonRow() {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
      <div className="size-20 shrink-0 rounded-full bg-border ring-4 ring-border/60" />
      <div className="w-full flex-1 pt-1">
        <div className="mx-auto h-8 max-w-[14rem] rounded-md bg-border sm:mx-0" />
      </div>
    </div>
  );
}

/** Body placeholder for home session card loading. */
export function IdentityCardHomeBodySkeleton() {
  return (
    <div className="p-6 sm:p-8">
      <div className="h-4 max-w-full rounded bg-border" />
    </div>
  );
}

/** Body placeholder for profile edit form loading. */
export function IdentityCardFormBodySkeleton() {
  return (
    <div className="space-y-5 p-6 sm:p-8">
      <div className="h-4 w-24 rounded bg-border" />
      <div className="h-11 rounded-lg bg-border" />
      <div className="h-4 w-28 rounded bg-border" />
      <div className="h-11 rounded-lg bg-border" />
      <div className="h-11 rounded-xl bg-border" />
    </div>
  );
}
