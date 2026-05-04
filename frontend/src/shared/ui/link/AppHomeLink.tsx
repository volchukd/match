import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";

export type AppHomeLinkProps = Omit<LinkProps, "className" | "href"> & {
  children: ReactNode;
  className?: string;
  href?: string;
};

function HomeIcon() {
  return (
    <svg
      className="size-5 shrink-0 text-fg-muted transition-colors duration-150 group-hover:text-fg-secondary"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.5 11v9.25h3.75v-5.5h4v5.5H18V11M4.5 11.5L12 4l7.5 7.5"
      />
    </svg>
  );
}

/** Centered home control: icon + label, distinct from row `AppNavLink` cards. */
export default function AppHomeLink({
  children,
  className = "",
  href = "/",
  ...props
}: AppHomeLinkProps) {
  return (
    <div className={`flex w-full justify-center ${className}`}>
      <Link
        {...props}
        href={href}
        className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-surface-muted/60 px-6 py-2.5 text-sm font-semibold tracking-tight text-fg-secondary shadow-sm ring-1 ring-border/50 transition-[color,background-color,border-color,box-shadow,transform] duration-150 hover:border-border-focus hover:bg-surface-base hover:text-fg hover:shadow-md hover:ring-primary/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-muted/40 sm:min-h-10"
      >
        <HomeIcon />
        <span>{children}</span>
      </Link>
    </div>
  );
}
