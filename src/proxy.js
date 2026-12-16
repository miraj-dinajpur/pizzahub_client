import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth, ensureMongoConnected } from "./app/lib/auth";

const ROLE_HOME = { admin: "/dashboard/admin", vendor: "/dashboard/vendor", customer: "/dashboard/customer" };

export async function proxy(request) {
  await ensureMongoConnected();
  let session = null;
  try {
    session = await auth.api.getSession({ headers: await headers() });
  } catch {
    session = null; // DB hiccup must never 500 the whole site — fall through as logged-out
  }
  const user = session?.user;
  const pathname = request.nextUrl.pathname;
  // Already signed in -> auth pages are no longer for you
  if (user && (pathname === "/login" || pathname === "/signup")) {
    return NextResponse.redirect(new URL(ROLE_HOME[user.role] || "/dashboard/customer", request.url));
  }
  if (!user) {
    // Auth pages themselves must stay reachable when logged out
    if (pathname === "/login" || pathname === "/signup") return NextResponse.next();
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Role gate: typing another role's dashboard URL sends you to your own
  const p = request.nextUrl.pathname;
  const need = p.startsWith("/dashboard/admin") ? "admin" : p.startsWith("/dashboard/vendor") ? "vendor" : p.startsWith("/dashboard/customer") ? "customer" : null;
  if (need && user.role !== need) return NextResponse.redirect(new URL(ROLE_HOME[user.role] || "/login", request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/menu/:id", "/payment-success", "/payment-cancel", "/login", "/signup"],
};
