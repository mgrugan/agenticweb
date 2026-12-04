import { type NextRequest, NextResponse } from "next/server";

/**
 * Locks the admin dashboard and its API proxy behind a password.
 *
 * The admin pages and /api/iae/* act with the deployment's admin key, so they must never be open
 * to the public. The browser asks for a password (HTTP Basic auth); any username works, the
 * password must equal ADMIN_PASSWORD. If ADMIN_PASSWORD is not set, admin stays locked entirely.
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

function sameText(a: string, b: string): boolean {
  // Compare in constant time so the password can't be guessed from response timing.
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export function middleware(req: NextRequest) {
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (password.length < 12) {
    return new NextResponse("Admin is locked. Set ADMIN_PASSWORD (12+ characters) on the server to enable it.", { status: 503 });
  }
  const header = req.headers.get("authorization") ?? "";
  if (header.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const given = decoded.slice(decoded.indexOf(":") + 1);
      if (sameText(given, password)) return NextResponse.next();
    } catch {
      /* malformed header: fall through to the challenge */
    }
  }
  return new NextResponse("Password required.", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Nexa admin", charset="UTF-8"' } });
}
