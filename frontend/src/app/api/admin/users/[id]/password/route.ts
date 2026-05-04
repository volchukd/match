import { NextResponse } from "next/server";
import { patchAdminUserPassword } from "@/entities/user/api";
import { AdminUser } from "@/entities/user/model/types";
import { nextJsonFromApiError } from "@/shared/lib/next-json-from-api-error";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const userId = Number(id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return NextResponse.json({ error: "Invalid users id" }, { status: 400 });
  }

  try {
    const body = (await request.json()) as AdminUser.ChangePasswordBody;
    const user = await patchAdminUserPassword(userId, body);
    return NextResponse.json(user);
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}
