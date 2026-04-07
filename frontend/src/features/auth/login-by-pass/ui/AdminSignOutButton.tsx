"use client";

import { signOut } from "next-auth/react";
import AppButton from "@/shared/ui/button/AppButton";

export default function AdminSignOutButton() {
  return (
    <AppButton
      type="button"
      variant="secondary"
      onClick={() => void signOut({ callbackUrl: "/login" })}
    >
      Sign out
    </AppButton>
  );
}
