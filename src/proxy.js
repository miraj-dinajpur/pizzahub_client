import { NextResponse } from "next/server";

// Next.js 16: middleware.js was renamed to proxy.js. This is the first gate for
// protected routes: no indicator cookie -> Sign In (with return path).
// NOTE: this is a UX/UX-routing gate only. Real authorization is server-side
// (JWT + role middleware on Express) because a cookie on the client domain
// cannot carry the server's httpOnly session cookie cross-origin.
const PROTECTED = [/^\/dashboard/, /^\/menu\/.+/, /^\/payment-success/, /^\/payment-cancel/, /^\/profile-settings/];

export default function proxy(req) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED.some((re) => re.test(pathname));
  if (!isProtected) return NextResponse.next();

  const hasAuth = req.cookies.get("pizzahub-auth")?.value === "1"
    || req.cookies.has("better-auth.session_token")
    || req.cookies.has("__Secure-better-auth.session_token");

  if (!hasAuth) {
    const url = req.nextUrl.clone();
    url.pathname = "/signin";
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/menu/:id", "/payment-success", "/payment-cancel", "/profile-settings"],
};
