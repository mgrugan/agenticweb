import { politeGet, setHostDelay } from "./http.js";

/**
 * Finds sites that publish open, machine-readable APIs. Source: the APIs.guru directory
 * (thousands of public OpenAPI descriptions). Big cloud platforms that always need an account
 * are skipped up front; everything else is checked by the agent (auth, robots.txt, live tests).
 */
export interface Candidate {
  slug: string;
  title: string;
  categories: string[];
  specUrl: string;
  homepage: string | null;
  provider: string;
}

const DIRECTORY = "https://api.apis.guru/v2/list.json";
const SKIP_PROVIDERS = /(^|\.)(azure\.com|googleapis\.com|amazonaws\.com|apisetu\.gov\.in|microsoft\.com|windows\.net|vtex\.local|amazon\.com|ibm\.com|oracle\.com|salesforce\.com)$/i;

export const slugFor = (key: string) =>
  key
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/, "");

export async function apisGuruCandidates(): Promise<Candidate[]> {
  setHostDelay("api.apis.guru", 200, 200); // static CDN for spec files
  const res = await politeGet(DIRECTORY, { maxBytes: 20_000_000, timeoutMs: 60_000 });
  if (res.status !== 200 || typeof res.body !== "object" || !res.body) throw new Error(`directory unavailable (HTTP ${res.status})`);
  const out: Candidate[] = [];
  for (const [key, entry] of Object.entries(res.body as Record<string, { preferred: string; versions: Record<string, Record<string, unknown>> }>)) {
    const provider = key.split(":")[0]!;
    if (SKIP_PROVIDERS.test(provider)) continue;
    if (/:ghe|ghes-|enterprise-server/i.test(key)) continue; // self-hosted enterprise copies of another API
    const v = entry.versions[entry.preferred];
    if (!v) continue;
    const info = (v.info ?? {}) as { title?: string; contact?: { url?: string }; "x-apisguru-categories"?: string[] };
    const specUrl = (v.openapiVer && String(v.openapiVer).startsWith("3") ? v.swaggerUrl : v.swaggerUrl) as string | undefined;
    if (!specUrl) continue;
    out.push({
      slug: slugFor(key),
      title: info.title ?? key,
      categories: info["x-apisguru-categories"] ?? [],
      specUrl,
      homepage: info.contact?.url && /^https?:\/\//.test(info.contact.url) ? info.contact.url : `https://${provider}`,
      provider,
    });
  }
  return out;
}
