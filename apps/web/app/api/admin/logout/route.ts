import { ADMIN_COOKIE } from "@/lib/admin-session";

export const dynamic = "force-dynamic";

export async function POST() {
  return Response.json({ ok: true }, { headers: { "cache-control": "no-store", "set-cookie": `${ADMIN_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict` } });
}
