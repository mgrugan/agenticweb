import { sameOrigin } from "@/lib/server/chat";
import { adminKey, clientIp, jsonError, rateLimited, upstream } from "@/lib/server/upstream";

/**
 * Self-serve API key for companies. Creates an agent for the company and issues a key that can
 * only search and run actions. Per this deployment's permission grants, new keys run in the
 * sandbox environment only. Rate limited per IP and globally.
 */
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  // Only the signup form on this site may issue keys (blocks scripted cross-site requests).
  if (!sameOrigin(req, [])) return jsonError(403, "Forbidden");
  const b = (await req.json().catch(() => ({}))) as { company?: unknown; email?: unknown };
  const company = typeof b.company === "string" ? b.company.trim().slice(0, 60) : "";
  const email = typeof b.email === "string" ? b.email.trim().slice(0, 120) : "";
  if (company.length < 2) return jsonError(400, "Please enter your company name.");
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return jsonError(400, "That email doesn't look right.");
  if (rateLimited(`key:${clientIp(req)}`, 3, 60 * 60_000) || rateLimited("key:all", 100, 24 * 60 * 60_000)) {
    return jsonError(429, "Too many keys requested. Please try again later.");
  }

  const slug = company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "company";
  try {
    const agentRes = await upstream("POST", "/v1/agents", adminKey(), {
      name: `${slug}-${Math.random().toString(36).slice(2, 8)}`,
      description: `Self-serve key for ${company}${email ? ` (${email})` : ""}`,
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
