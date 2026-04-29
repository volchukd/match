import Credentials from "next-auth/providers/credentials";
import { authorizeCredentials } from "../authorize-credentials";

/** Email + password provider; wire `authorizeCredentials` to your API when ready. */
export function buildCredentialsProvider() {
  return Credentials({
    name: "credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    authorize: authorizeCredentials,
  });
}
