import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decryptSession } from "@/lib/auth/session";

// Optimistic auth check only: reads the session cookie and redirects, but
// never touches the database. Every route handler still verifies the
// session itself (see src/lib/auth/dal.ts) — this is just the first line
// of defense so an unauthenticated visitor never renders a page at all.
const PUBLIC_ROUTES = ["/login", "/signup"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  const cookie = request.cookies.get("session")?.value;
  const session = await decryptSession(cookie);

  if (!isPublicRoute && !session) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (isPublicRoute && session) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Excludes API routes (they do their own auth + return JSON, not a
  // redirect), Next internals, and static icon/image assets — favicons in
  // particular must be reachable with no session or browsers silently fail
  // to render them for signed-out visitors.
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|.*\\.png$|.*\\.svg$).*)",
  ],
};
