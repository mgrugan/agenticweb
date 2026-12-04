import { createHash } from "node:crypto";
import { sameOrigin } from "@/lib/server/chat";
import { adminKey, clientIp, jsonError, rateLimited, upstream } from "@/lib/server/upstream";

/**
 * Self-serve API key for companies. One per person (by email), two per IP per day. Creates an agent and
 * issues a key that can only search and run actions. Per this deployment's permission grants, new keys run in the
 * sandbox environment only. Rate limited per IP and globally.
 */
export const dynamic = "force-dynamic";

/** One person, one key: the same mailbox however it's written (case, +tags, Gmail dots). */
function normaliseEmail(raw: string): string | null {
  const e = raw.trim().toLowerCase();
  const m = /^([^@\s]+)@([^@\s]+\.[^@\s]+)$/.exec(e);
  if (!m) return null;
  let [, local, domain] = m as unknown as [string, string, string];
  local = local.split("+")[0]!;
  if (domain === "googlemail.com") domain = "gmail.com";
  if (domain === "gmail.com") local = local.replace(/\./g, "");
  return local ? `${local}@${domain}` : null;
}
/** Stored on the key's agent instead of the address itself: enough to spot a repeat, useless to anyone else. */
const ownerTag = (email: string) => `[owner:${createHash("sha256").update(`iae-owner:${process.env.DEMO_KEY_SECRET ?? ""}:${email}`).digest("hex").slice(0, 32)}]`;

export async function POST(req: Request) {
  // Only the signup form on this site may issue keys (blocks scripted cross-site requests).
  if (!sameOrigin(req, [])) return jsonError(403, "Forbidden");
  const b = (await req.json().catch(() => ({}))) as { company?: unknown; email?: unknown };
  const company = typeof b.company === "string" ? b.company.trim().slice(0, 60) : "";
  const email = typeof b.email === "string" ? normaliseEmail(b.email.slice(0, 120)) : null;
  if (company.length < 2) return jsonError(400, "Please enter your company name.");
  if (!email) return jsonError(400, "Please enter a valid email. Each person gets one key.");
  const ip = clientIp(req);
  if (rateLimited(`key:${ip}`, 2, 24 * 60 * 60_000) || rateLimited("key:all", 100, 24 * 60 * 60_000)) {
    return jsonError(429, "Too many keys requested from here today. Please try again tomorrow.");
  }

  const tag = ownerTag(email);
  const slug = company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "company";
  try {
    // One active key per person.
    const list = await upstream("GET", "/v1/agents", adminKey());
    if (!list.ok) return jsonError(502, "Couldn't create your key. Please try again.");
    const agents = ((await list.json()) as { items: Array<{ description: string | null; apiKeys?: Array<{ revokedAt?: string | null }> }> }).items;
    if (agents.some((a) => a.description?.includes(tag) && (a.apiKeys ?? []).some((k) => !k.revokedAt))) {
      return jsonError(409, "This email already has an API key. Each person gets one; contact us if you've lost yours.");
    }
    const agentRes = await upstream("POST", "/v1/agents", adminKey(), {
      name: `${slug}-${Math.random().toString(36).slice(2, 8)}`,
      description: `Self-serve key for ${company} ${tag}`,
    });
    if (!agentRes.ok) return jsonError(502, "Couldn't create your key. Please try again.");
    const agent = (await agentRes.json()) as { id: string };
    const keyRes = await upstream("POST", `/v1/agents/${agent.id}/keys`, adminKey(), { scopes: ["actions:read", "actions:execute"] });
    if (!keyRes.ok) return jsonError(502, "Couldn't create your key. Please try again.");
    const key = (await keyRes.json()) as { key: string; prefix: string };
    return Response.json({ key: key.key, prefix: key.prefix }, { headers: { "cache-control": "no-store" } });
  } catch {
    return jsonError(502, "The service is unavailable right now. Please try again shortly.");
  }
}
