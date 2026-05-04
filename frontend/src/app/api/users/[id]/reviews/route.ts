import { NextResponse } from "next/server";
import { postUserReview } from "@/entities/user/api";
import { auth } from "@/shared/lib/auth";
import { nextJsonFromApiError } from "@/shared/lib/next-json-from-api-error";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const MIN_RATING = 1;
const MAX_RATING = 10;
const MAX_BODY_LENGTH = 8000;

export async function POST(request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const raterRaw = session.user.id;
  if (!/^\d+$/.test(raterRaw)) {
    return NextResponse.json({ error: "not_db_user" }, { status: 400 });
  }
  const raterId = Number(raterRaw);

  const { id } = await context.params;
  const rateeId = Number(id);
  if (!Number.isInteger(rateeId) || rateeId <= 0) {
    return NextResponse.json({ error: "Invalid users id" }, { status: 400 });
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

  const raw = json as Record<string, unknown>;
  const ratingRaw = raw.rating;
  const rating =
    typeof ratingRaw === "number" && Number.isInteger(ratingRaw)
      ? ratingRaw
      : typeof ratingRaw === "string" && /^\d{1,2}$/.test(ratingRaw.trim())
        ? Number(ratingRaw.trim())
        : NaN;

  if (!Number.isInteger(rating) || rating < MIN_RATING || rating > MAX_RATING) {
    return NextResponse.json(
      { error: `rating must be an integer between ${MIN_RATING} and ${MAX_RATING}` },
      { status: 400 },
    );
  }

  let bodyText: string | null = null;
  const bodyField = raw.body;
  if (bodyField === undefined || bodyField === null || bodyField === "") {
    bodyText = null;
  } else if (typeof bodyField === "string") {
    const t = bodyField.trim();
    if (t.length > MAX_BODY_LENGTH) {
      return NextResponse.json(
        { error: `Review text must be at most ${MAX_BODY_LENGTH} characters` },
        { status: 400 },
      );
    }
    bodyText = t.length > 0 ? t : null;
  } else {
    return NextResponse.json({ error: "body must be a string or omitted" }, { status: 400 });
  }

  try {
    const data = await postUserReview(rateeId, {
      raterId,
      rating,
      body: bodyText,
    });
    return NextResponse.json(data);
  } catch (error: unknown) {
    return nextJsonFromApiError(error);
  }
}
