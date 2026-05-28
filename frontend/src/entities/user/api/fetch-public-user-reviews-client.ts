import type { User } from "@/entities/user/model/types";

/** Authenticated browser fetch of Next.js BFF `GET /api/users/:id/reviews`. */
export async function fetchPublicUserReviewsClient(userId: string): Promise<User.ReviewListItem[]> {
  const res = await fetch(`/api/users/${encodeURIComponent(userId)}/reviews`, {
    credentials: "same-origin",
  });
  if (!res.ok) {
    throw new Error(`public_user_reviews_http_${String(res.status)}`);
  }
  return res.json() as Promise<User.ReviewListItem[]>;
}
