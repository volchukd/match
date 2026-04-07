import Link, { LinkProps } from "next/link";
import { ReactNode } from "react";

interface AppLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
}

export default function AppLink({ children, className = "", ...props }: AppLinkProps) {
  return (
    <Link
      {...props}
      className={`text-sm text-fg-secondary transition-colors hover:text-fg ${className}`}
    >
      {children}
    </Link>
  );
}
