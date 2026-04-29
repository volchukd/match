import { InputHTMLAttributes } from "react";

type AppInputProps = InputHTMLAttributes<HTMLInputElement>;

export default function AppInput({ className = "", ...props }: AppInputProps) {
  return (
    <input
      {...props}
      className={`rounded-lg border border-border-input bg-surface-base px-3 py-2 text-fg outline-none focus:border-border-focus ${className}`}
    />
  );
}
