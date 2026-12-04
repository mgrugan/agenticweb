import { NextResponse } from "next/server";
import { clientIp, jsonError, rateLimited } from "@/lib/server/upstream";
import { publicStats } from "@/lib/server/stats";

export const dynamic = "force-dynamic";

/** Public aggregate numbers: usable websites, directory, and cost comparison. A daily snapshot, not live. */
export async function GET(req: Request) {
  if (rateLimited(`stats:${clientIp(req)}`, 60, 60_000)) return jsonError(429, "Too many requests. Try again in a minute.");
  try {
    return NextResponse.json(await publicStats(), { headers: { "cache-control": "public, max-age=3600" } });
  } catch {
    return jsonError(502, "Stats are temporarily unavailable.");
  }
}
