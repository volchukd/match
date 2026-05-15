import { NextResponse } from "next/server";
import { fetchPublicUserById } from "@/entities/user/api";
import { auth } from "@/shared/lib/auth";
import { nextJsonFromApiError } from "@/shared/lib/next-json-from-api-error";
import { parseUuidParam } from "@/shared/lib/uuid-param";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const userId = parseUuidParam(id);
  if (!userId) {
    return NextResponse.json({ error: "Invalid users id" }, { status: 400 });
  }

  try {
    const user = await fetchPublicUserById(userId);
    return NextResponse.json(user);
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}
