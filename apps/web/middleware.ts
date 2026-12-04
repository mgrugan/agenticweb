import { type NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, adminCreds, verifySession } from "@/lib/admin-session";

/**
 * Locks the admin dashboard and its API proxy behind a sign-in.
 *
 * The admin pages and /api/iae/* act with the deployment's admin key, so they must never be open to
 * the public. Pages without a valid session are sent to /admin/login; API calls get 401. When
 * ADMIN_USERNAME and ADMIN_PASSWORD (12+ characters) aren't set, admin stays locked entirely.
 * Public pages (/, /app/*), the consumer proxy and the caller-keyed /v1 and /mcp routes are untouched.
 */
export const config = {
  matcher: [
    "/admin/:path*",
    "/actions/:path*",
    "/analytics/:path*",
    "/compute/:path*",
    "/discovery/:path*",
    "/executions/:path*",
    "/integrations/:path*",
    "/permissions/:path*",
    "/playground/:path*",
    "/settings/:path*",
    "/workflows/:path*",
    "/api/iae/:path*",
    "/api/config",
  ],
};

const isApi = (p: string) => p.startsWith("/api/");

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (path === "/admin/login") return NextResponse.next();

  const creds = adminCreds();
  if (!creds) {
    return isApi(path)
      ? Response.json({ error: { code: "ADMIN_LOCKED", message: "Admin is not set up." } }, { status: 503 })
      : NextResponse.redirect(new URL("/admin/login", req.url));
  }

  // Writes through the admin proxy must come from this site's own pages.
  if (isApi(path) && req.method !== "GET" && req.method !== "HEAD") {
    const origin = req.headers.get("origin");
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    if (!origin || new URL(origin).host !== host) return Response.json({ error: { code: "FORBIDDEN", message: "Cross-site request refused." } }, { status: 403 });
  }

  if (await verifySession(req.cookies.get(ADMIN_COOKIE)?.value, creds)) return NextResponse.next();

  if (isApi(path)) return Response.json({ error: { code: "UNAUTHENTICATED", message: "Sign in to the admin dashboard." } }, { status: 401 });
  const to = new URL("/admin/login", req.url);
  to.searchParams.set("next", path + req.nextUrl.search);
  return NextResponse.redirect(to);
}
