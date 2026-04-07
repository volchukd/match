import { ButtonHTMLAttributes } from "react";

interface AppButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

const variantClasses: Record<NonNullable<AppButtonProps["variant"]>, string> = {
  primary:
    "bg-primary text-primary-fg hover:bg-primary-hover active:bg-primary-active focus-visible:ring-focus-ring",
  secondary:
    "border border-secondary-border bg-secondary-bg text-secondary-fg hover:bg-secondary-hover active:bg-secondary-active focus-visible:ring-focus-ring",
  danger:
    "bg-danger text-danger-fg hover:bg-danger-hover active:bg-danger-active focus-visible:ring-danger-ring",
};

export default function AppButton({
  variant = "primary",
  className = "",
  ...props
}: AppButtonProps) {
  return (
    <button
      {...props}
      className={`min-h-11 cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-10 ${variantClasses[variant]} ${className}`}
    />
  );
}
