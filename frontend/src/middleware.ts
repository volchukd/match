import { NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { auth } from "@/shared/lib/auth";
import { safeCallbackUrl } from "@/shared/lib/safe-callback-url";
import { routing } from "@/shared/lib/i18n/routing";

const intlMiddleware = createMiddleware(routing);

function stripLocale(pathname: string): string {
  for (const locale of routing.locales) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      return pathname.slice(locale.length + 1) || "/";
    }
  }
  return pathname;
}

function isPublicPath(strippedPathname: string): boolean {
  return (
    strippedPathname === "/login" ||
    strippedPathname.startsWith("/login/") ||
    strippedPathname === "/register" ||
    strippedPathname.startsWith("/register/") ||
    strippedPathname === "/guest" ||
    strippedPathname.startsWith("/guest/")
  );
}

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const stripped = stripLocale(pathname);

  if (
    req.auth &&
    (stripped === "/login" ||
      stripped.startsWith("/login/") ||
      stripped === "/register" ||
      stripped.startsWith("/register/"))
  ) {
    const nextPath = safeCallbackUrl(req.nextUrl.searchParams.get("callbackUrl"));
    return NextResponse.redirect(new URL(nextPath, req.nextUrl.origin));
  }

  if (isPublicPath(stripped)) {
    return intlMiddleware(req);
  }

  if (req.auth) {
    return intlMiddleware(req);
  }

  const url = req.nextUrl.clone();
  const locale =
    routing.locales.find((l) => pathname.startsWith(`/${l}/`) || pathname === `/${l}`) ??
    routing.defaultLocale;
  url.pathname = `/${locale}/login`;
  const returnTo = `${pathname}${req.nextUrl.search}`;
  url.searchParams.set("callbackUrl", returnTo);
  return NextResponse.redirect(url);
});

export const config = {
  matcher: ["/((?!api/|_next/|favicon.ico).*)"],
};
