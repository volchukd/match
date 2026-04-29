import { NextResponse } from "next/server";
import { createAdminUser, fetchAdminUsers } from "@/entities/user/api";
import { AdminUser } from "@/entities/user/model/types";
import { nextJsonFromApiError } from "@/shared/lib/next-json-from-api-error";

export async function GET() {
  try {
    const users = await fetchAdminUsers();
    return NextResponse.json(users);
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AdminUser.CreateBody;
    const user = await createAdminUser(body);
    return NextResponse.json(user, { status: 201 });
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}
