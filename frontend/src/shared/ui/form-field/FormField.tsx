import { ReactNode } from "react";
import AppInput from "@/shared/ui/input/AppInput";
import type { InputHTMLAttributes } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: ReactNode;
}

export default function FormField({ id, label, hint, className, ...inputProps }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-fg-secondary">
        {label}
      </label>
      <AppInput id={id} className={`w-full ${className ?? ""}`} {...inputProps} />
      {hint && <p className="text-xs text-fg-muted">{hint}</p>}
    </div>
  );
}
