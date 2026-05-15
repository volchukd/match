import { NextResponse } from "next/server";
import { revokeAdminUserSessions } from "@/entities/user/api";
import { nextJsonFromApiError } from "@/shared/lib/next-json-from-api-error";
import { parseUuidParam } from "@/shared/lib/uuid-param";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const userId = parseUuidParam(id);
  if (!userId) {
    return NextResponse.json({ error: "Invalid users id" }, { status: 400 });
  }

  try {
    const user = await revokeAdminUserSessions(userId);
    return NextResponse.json(user);
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}
