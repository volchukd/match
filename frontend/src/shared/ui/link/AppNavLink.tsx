import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";

export type AppNavLinkProps = Omit<LinkProps, "className"> & {
  children: ReactNode;
  className?: string;
  /** Optional secondary line under the title (e.g. email, hint). */
  description?: ReactNode;
  /** Show trailing chevron; set false for tight footers if needed. */
  showChevron?: boolean;
};

function NavChevron() {
  return (
    <svg
      className="text-fg-muted transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 group-hover:text-fg-secondary"
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** In-app route link: card row, hairline border, hover lift and chevron nudge. */
export default function AppNavLink({
  children,
  className = "",
  description,
  showChevron = true,
  ...props
}: AppNavLinkProps) {
  return (
    <Link
      {...props}
      className={`group flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-surface-base px-4 py-3.5 shadow-sm ring-1 ring-border/60 transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-border-focus hover:shadow-md hover:ring-primary/15 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base sm:px-5 sm:py-4 ${className}`}
    >
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-base font-semibold tracking-tight text-fg transition-colors duration-150 group-hover:text-fg-secondary">
          {children}
        </span>
        {description !== undefined && description !== null && description !== "" ? (
          <span className="mt-1 block truncate text-sm leading-snug text-fg-secondary">
            {description}
          </span>
        ) : null}
      </span>
      {showChevron ? (
        <span className="shrink-0 self-center" aria-hidden>
          <NavChevron />
        </span>
      ) : null}
    </Link>
  );
}
