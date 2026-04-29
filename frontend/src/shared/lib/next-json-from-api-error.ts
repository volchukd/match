import { NextResponse } from "next/server";
import axios from "axios";

type ErrorBody = {
  error: string;
};

/** Map Axios (or unknown) errors from upstream API calls to JSON `NextResponse`. */
export function nextJsonFromApiError(error: unknown): NextResponse {
  if (axios.isAxiosError<Partial<ErrorBody>>(error)) {
    return NextResponse.json(
      { error: error.response?.data?.error ?? "Unable to reach API server" },
      { status: error.response?.status ?? 502 },
    );
  }
  return NextResponse.json({ error: "Unable to reach API server" }, { status: 502 });
}
