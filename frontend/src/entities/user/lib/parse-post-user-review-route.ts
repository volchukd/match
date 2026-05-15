import { parseUuidParam } from "@/shared/lib/uuid-param";

const MIN_RATING = 1;
const MAX_RATING = 10;
const MAX_BODY_LENGTH = 8000;
export type PostUserReviewValidated = {
  rating: number;
  body: string | null;
};

export type ParsedRouteError = {
  error: string;
  status: number;
};

export function isParsedRouteError(value: unknown): value is ParsedRouteError {
  return (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    "status" in value &&
    typeof (value as ParsedRouteError).error === "string" &&
    typeof (value as ParsedRouteError).status === "number"
  );
}

/** Session user id must be a DB user UUID (credentials sign-in). */
export function parseRaterIdFromSession(raterRaw: string | undefined): string | ParsedRouteError {
  const id = parseUuidParam(raterRaw);
  if (!id) {
    return { error: "not_db_user", status: 400 };
  }
  return id;
}

/** Path `:id` for the member receiving the review — UUID only. */
export function parseRateeIdFromParam(id: string): string | ParsedRouteError {
  const rateeId = parseUuidParam(id);
  if (!rateeId) {
    return { error: "Invalid users id", status: 400 };
  }
  return rateeId;
}

function parseRatingValue(ratingRaw: unknown): number | undefined {
  if (typeof ratingRaw === "number" && Number.isInteger(ratingRaw)) {
    return ratingRaw;
  }
  if (typeof ratingRaw === "string" && /^\d{1,2}$/.test(ratingRaw.trim())) {
    return Number(ratingRaw.trim());
  }
  return undefined;
}

function parseOptionalBodyField(bodyField: unknown): string | null | ParsedRouteError {
  if (bodyField === undefined || bodyField === null || bodyField === "") {
    return null;
  }
  if (typeof bodyField !== "string") {
    return { error: "body must be a string or omitted", status: 400 };
  }
  const t = bodyField.trim();
  if (t.length > MAX_BODY_LENGTH) {
    return {
      error: `Review text must be at most ${MAX_BODY_LENGTH} characters`,
      status: 400,
    };
  }
  return t.length > 0 ? t : null;
}

/** Validates JSON body for POST /users/:id/reviews (BFF). */
export function parsePostUserReviewBody(json: unknown): PostUserReviewValidated | ParsedRouteError {
  const raw = json as Record<string, unknown>;
  const rating = parseRatingValue(raw.rating);
  if (
    rating === undefined ||
    !Number.isInteger(rating) ||
    rating < MIN_RATING ||
    rating > MAX_RATING
  ) {
    return {
      error: `rating must be an integer between ${MIN_RATING} and ${MAX_RATING}`,
      status: 400,
    };
  }

  const bodyResult = parseOptionalBodyField(raw.body);
  if (isParsedRouteError(bodyResult)) {
    return bodyResult;
  }

  return { rating, body: bodyResult };
}
