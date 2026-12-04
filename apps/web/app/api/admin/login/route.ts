import { ADMIN_COOKIE, SESSION_SECONDS, adminCreds, safeNext, sameText, signSession } from "@/lib/admin-session";
import { clientIp, sameOrigin } from "@/lib/server/chat";
import { rateLimited } from "@/lib/server/upstream";

export const dynamic = "force-dynamic";

const no = (status: number, message: string, headers: Record<string, string> = {}) =>
  Response.json({ error: message }, { status, headers: { "cache-control": "no-store", ...headers } });

/** Signs in to the admin dashboard. Slow to guess: 5 tries per 15 minutes per IP, 30 in total. */
export async function POST(req: Request) {
  if (!sameOrigin(req, [])) return no(403, "Forbidden");
  const creds = adminCreds();
  if (!creds) return no(503, "Admin isn't set up. Add ADMIN_USERNAME and ADMIN_PASSWORD (12+ characters) on the server.");
  const ip = clientIp(req);
  if (rateLimited(`admin-login:${ip}`, 5, 15 * 60_000) || rateLimited("admin-login:all", 30, 15 * 60_000))
    return no(429, "Too many attempts. Try again in 15 minutes.", { "retry-after": "900" });

  const raw = await req.text();
  if (raw.length > 2_000) return no(413, "Too large");
  let body: { username?: unknown; password?: unknown; next?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return no(400, "Bad request");
  }
  const u = typeof body.username === "string" ? body.username.trim() : "";
  const p = typeof body.password === "string" ? body.password : "";
  // Check both, always, so timing doesn't reveal which one was wrong.
  const userOk = sameText(u, creds.username);
  const passOk = sameText(p, creds.password);
  if (!userOk || !passOk) {
    await new Promise((r) => setTimeout(r, 400 + Math.random() * 300));
    return no(401, "Wrong username or password.");
  }
  const token = await signSession(creds);
  return Response.json(
    { ok: true, next: safeNext(body.next) },
    {
      headers: {
        "cache-control": "no-store",
        "set-cookie": `${ADMIN_COOKIE}=${token}; Path=/; Max-Age=${SESSION_SECONDS}; HttpOnly; SameSite=Strict${new URL(req.url).protocol === "https:" || req.headers.get("x-forwarded-proto") === "https" ? "; Secure" : ""}`,
      },
    },
  );
}
