import { NextResponse } from "next/server";
import { revokeAdminUserSessions } from "@/entities/user/api";
import { nextJsonFromApiError } from "@/shared/lib/next-json-from-api-error";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const userId = Number(id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return NextResponse.json({ error: "Invalid users id" }, { status: 400 });
  }

  try {
    const user = await revokeAdminUserSessions(userId);
    return NextResponse.json(user);
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}
