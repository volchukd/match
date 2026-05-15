import { NextResponse } from "next/server";
import { postUserReview } from "@/entities/user/api";
import {
  isParsedRouteError,
  type ParsedRouteError,
  parsePostUserReviewBody,
  parseRateeIdFromParam,
  parseRaterIdFromSession,
} from "@/entities/user/lib/parse-post-user-review-route";
import { auth } from "@/shared/lib/auth";
import { nextJsonFromApiError } from "@/shared/lib/next-json-from-api-error";

type RouteContext = {
  params: Promise<{ id: string }>;
};

function nextResponseFromParsedError(parsed: ParsedRouteError) {
  return NextResponse.json({ error: parsed.error }, { status: parsed.status });
}

export async function POST(request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const raterId = parseRaterIdFromSession(session.user.id);
  if (isParsedRouteError(raterId)) {
    return nextResponseFromParsedError(raterId);
  }

  const { id } = await context.params;
  const rateeId = parseRateeIdFromParam(id);
  if (isParsedRouteError(rateeId)) {
    return nextResponseFromParsedError(rateeId);
  }

  if (raterId === rateeId) {
    return NextResponse.json({ error: "Cannot review yourself" }, { status: 400 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const payload = parsePostUserReviewBody(json);
  if (isParsedRouteError(payload)) {
    return nextResponseFromParsedError(payload);
  }

  try {
    const data = await postUserReview(rateeId, {
      raterId,
      rating: payload.rating,
      body: payload.body,
    });
    return NextResponse.json(data);
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}
