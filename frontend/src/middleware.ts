import { NextResponse } from "next/server";
import { auth } from "@/shared/lib/auth";

function isPublicPath(pathname: string): boolean {
  if (pathname === "/login" || pathname.startsWith("/login/")) {
    return true;
  }
  if (pathname === "/guest" || pathname.startsWith("/guest/")) {
    return true;
  }
  return false;
}

function safeCallbackTarget(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/";
  }
  return raw;
}

export default auth((req) => {
  const { pathname } = req.nextUrl;

  if (req.auth && (pathname === "/login" || pathname.startsWith("/login/"))) {
    const nextPath = safeCallbackTarget(req.nextUrl.searchParams.get("callbackUrl"));
    return NextResponse.redirect(new URL(nextPath, req.nextUrl.origin));
  }

  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  if (req.auth) {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = "/login";
  const returnTo = `${pathname}${req.nextUrl.search}`;
  url.searchParams.set("callbackUrl", returnTo);
  return NextResponse.redirect(url);
});

export const config = {
  matcher: ["/((?!api/|_next/|favicon.ico).*)"],
};
