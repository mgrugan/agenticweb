import { politeGet } from "./http.js";
import type { ApiSpec } from "./spec.js";

/**
 * OpenSearch description documents (<link rel="search" type="application/opensearchdescription+xml">)
 * are how a website tells machines "here's how to search me". When one offers a JSON result
 * template, the agent turns it into a search action.
 */
export async function specFromOpenSearch(osdUrl: string): Promise<ApiSpec | null> {
  const res = await politeGet(osdUrl, { accept: "application/opensearchdescription+xml, application/xml, text/xml", maxBytes: 200_000 });
  if (res.status !== 200) return null;
  const xml = res.text;
  const shortName = /<ShortName>([\s\S]*?)<\/ShortName>/i.exec(xml)?.[1]?.trim() ?? new URL(osdUrl).hostname;
  const description = /<Description>([\s\S]*?)<\/Description>/i.exec(xml)?.[1]?.trim() ?? "";
  for (const m of xml.matchAll(/<Url\b([^>]*)\/?>/gi)) {
    const attrs = m[1]!;
    const type = /type\s*=\s*"([^"]+)"/i.exec(attrs)?.[1] ?? "";
    const template = (/template\s*=\s*"([^"]+)"/i.exec(attrs)?.[1] ?? "").replace(/&amp;/g, "&");
    if (!/json/i.test(type) || !template.includes("{searchTerms}")) continue;
    let u: URL;
    try {
      u = new URL(template.replace(/\{searchTerms\}/g, "SEARCHTERMS").replace(/\{[^}]+\?\}/g, "").replace(/\{[^}]+\}/g, ""));
    } catch {
      continue;
    }
    if (u.protocol !== "https:") continue;
    const params: ApiSpec["ops"][number]["params"] = [];
    let queryName = "q";
    for (const [k, v] of [...u.searchParams.entries()]) {
      if (v === "SEARCHTERMS") queryName = k;
      else if (v) params.push({ name: k, in: "query", required: true, type: "string", enum: [v], example: v });
    }
    if (!u.search.includes("SEARCHTERMS")) continue; // term in the path: not supported
    params.unshift({ name: queryName, in: "query", required: true, type: "string", description: "What to search for" });
    return {
      title: shortName,
      description,
      baseUrl: u.origin,
      ops: [
        {
          method: "GET",
          path: u.pathname,
          operationId: "opensearch_suggest",
          summary: `Search ${shortName}`,
          description: description || `Search suggestions from ${shortName} (from the site's OpenSearch description).`,
          tags: ["search"],
          params,
          blocker: null,
        },
      ],
    };
  }
  return null;
}
