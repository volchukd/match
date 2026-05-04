import { NextResponse } from "next/server";
import { createUser, fetchPublicUsers } from "@/entities/user/api";
import type { User } from "@/entities/user/model/types";
import { auth } from "@/shared/lib/auth";
import { nextJsonFromApiError } from "@/shared/lib/next-json-from-api-error";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const users = await fetchPublicUsers();
    return NextResponse.json(users);
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as User.CreateBody;
    const user = await createUser(body);
    return NextResponse.json(user, { status: 201 });
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}
