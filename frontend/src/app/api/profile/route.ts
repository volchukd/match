import { NextResponse } from "next/server";
import { patchUserProfile } from "@/entities/user/api";
import type { User } from "@/entities/user/model/types";
import { auth } from "@/shared/lib/auth";
import { nextJsonFromApiError } from "@/shared/lib/next-json-from-api-error";
import { normalizeEmail } from "@/shared/lib/normalize-email";

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userIdRaw = session.user.id;
  if (!/^\d+$/.test(userIdRaw)) {
    return NextResponse.json({ error: "not_db_user" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === "string" ? raw.name.trim() : undefined;
  const email = typeof raw.email === "string" ? normalizeEmail(raw.email) : undefined;

  if (!name && !email) {
    return NextResponse.json({ error: "At least one field is required" }, { status: 400 });
  }

  const payload: User.UpdateProfileBody = {
    ...(name ? { name } : {}),
    ...(email ? { email } : {}),
  };

  try {
    const user = await patchUserProfile(Number(userIdRaw), payload);
    return NextResponse.json(user);
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}
