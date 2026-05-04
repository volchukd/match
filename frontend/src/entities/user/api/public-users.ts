import { cache } from "react";
import axios, { type AxiosResponse } from "axios";
import { API_BASE_URL_SERVER } from "@/shared/config/api";
import type { User } from "@/entities/user/model/types";

const USERS_URL = `${API_BASE_URL_SERVER}/users`;

/** GET /users — list public users records (cached per RSC request). */
export const fetchPublicUsers = cache(async (): Promise<User.Public[]> => {
  const { data } = await axios.get<User.Public[]>(USERS_URL);
  return data;
});

/** GET /users/:id — public users record (cached per RSC request). */
export const fetchPublicUserById = cache(async (userId: number): Promise<User.Public> => {
  const { data } = await axios.get<User.Public>(`${USERS_URL}/${userId}`);
  return data;
});

/** GET /users/:id/reviews — reviews left for this member (cached per RSC request). */
export const fetchPublicUserReviews = cache(
  async (userId: number): Promise<User.ReviewListItem[]> => {
    const { data } = await axios.get<User.ReviewListItem[]>(`${USERS_URL}/${userId}/reviews`);
    return data;
  },
);

/** POST /users — create account (public registration). */
export async function createUser(body: User.CreateBody): Promise<User.Public> {
  const { data } = await axios.post<User.Public, AxiosResponse<User.Public>, User.CreateBody>(
    USERS_URL,
    body,
    {
      headers: { "Content-Type": "application/json" },
    },
  );
  return data;
}

/** POST /users/:id/reviews — create or replace review (caller must set raterId from a trusted session). */
export async function postUserReview(
  rateeId: number,
  payload: {
    raterId: number;
    rating: number;
    body: string | null;
  },
): Promise<User.PostReviewResponse> {
  const { data } = await axios.post<
    User.PostReviewResponse,
    AxiosResponse<User.PostReviewResponse>,
    typeof payload
  >(`${USERS_URL}/${rateeId}/reviews`, payload, {
    headers: { "Content-Type": "application/json" },
  });
  return data;
}

/** PATCH /users/:id — update profile (server-side; caller must enforce ownership). */
export async function patchUserProfile(
  userId: number,
  body: User.UpdateProfileBody,
): Promise<User.Public> {
  const { data } = await axios.patch<
    User.Public,
    AxiosResponse<User.Public>,
    User.UpdateProfileBody
  >(`${USERS_URL}/${userId}`, body, {
    headers: { "Content-Type": "application/json" },
  });
  return data;
}
