import { checkDomain } from "@/lib/server/threats";
import { clientIp, jsonError, rateLimited } from "@/lib/server/upstream";

/**
 * GET /api/tools/threat-check?domain=example.com
 * Is this domain (or a parent of it) on a public malware/phishing blocklist? Free, no key, read-only.
 * Also published in the Tesseract library as a tested action, so agents can check a link before opening it.
 */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(req: Request) {
  if (rateLimited(`threat:${clientIp(req)}`, 120, 60_000)) return jsonError(429, "Too many checks. Please wait a minute.");
  const domain = new URL(req.url).searchParams.get("domain") ?? "";
  if (!domain || domain.length > 2000) return jsonError(400, "Add ?domain=example.com (a domain or a full link).");
  try {
    const r = await checkDomain(domain);
    if (!r) return jsonError(400, "That doesn't look like a domain or link.");
    return Response.json(r, { headers: { "cache-control": "public, max-age=3600" } });
  } catch {
    return jsonError(503, "The threat lists are loading. Please try again in a minute.");
  }
}
