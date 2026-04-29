"use client";

import { Toaster } from "sonner";
import "sonner/dist/styles.css";

export default function AppToaster() {
  return (
    <Toaster
      closeButton
      position="top-center"
      toastOptions={{
        classNames: {
          toast: "border border-border bg-surface-muted text-fg shadow-lg",
          title: "text-fg font-medium",
          description: "text-fg-muted text-sm",
          error: "border-danger",
          success: "border-[color:var(--color-success)]",
        },
      }}
    />
  );
}
