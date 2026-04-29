import axios, { type AxiosResponse } from "axios";
import { API_BASE_URL_SERVER } from "@/shared/config/api";
import type { User } from "@/entities/user/model/types";

const USERS_URL = `${API_BASE_URL_SERVER}/users`;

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
