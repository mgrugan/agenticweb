import { createInterface } from "node:readline";
import { Readable } from "node:stream";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { USER_AGENT } from "@iae/integrations";
import { readIndex, writeIndex } from "./skill.js";
import { readPacked, writePacked } from "./pack.js";

/** Open malware, phishing and fraud blocklists (plain domain or hosts-file format, no key needed). Only lists whose terms allow commercial use. */
export const BLOCKLISTS: Record<string, string> = {
  "blocklistproject-malware": "https://blocklistproject.github.io/Lists/alt-version/malware-nl.txt",
  "blocklistproject-phishing": "https://blocklistproject.github.io/Lists/alt-version/phishing-nl.txt",
  "blocklistproject-fraud": "https://blocklistproject.github.io/Lists/alt-version/fraud-nl.txt",
  "blocklistproject-scam": "https://blocklistproject.github.io/Lists/alt-version/scam-nl.txt",
  "phishing-database": "https://raw.githubusercontent.com/Phishing-Database/Phishing.Database/master/phishing-domains-ACTIVE.txt",
  "cert-pl": "https://hole.cert.pl/domains/v2/domains.txt",
  "stevenblack-hosts": "https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts",
  "dandelion-antimalware": "https://raw.githubusercontent.com/DandelionSprout/adfilt/master/Alternate%20versions%20Anti-Malware%20List/AntiMalwareDomains.txt",
};

// Large, plainly legitimate platforms that broad lists sometimes include; a listing of one of these is not acted on.
/** Sites removed by screening, so the daily run does not learn them again. */
const BLOCKED = join(dirname(fileURLToPath(import.meta.url)), "..", "seeds", "blocked.txt");
export const blockedSlugs = (): Set<string> => new Set(existsSync(BLOCKED) ? readFileSync(BLOCKED, "utf8").split("\n").map((l) => l.split("\t")[0]!).filter(Boolean) : []);

const TRUSTED = /(^|\.)(github\.com|coinbase\.com)$/;
const bare = (u: string) => new URL(u).hostname.toLowerCase().replace(/^www\./, "");

/** Remove every site whose homepage or API host (or a parent domain of it) appears on a blocklist. */
export async function screenLibrary(outDir: string, opts: { dryRun?: boolean } = {}): Promise<{ lists: number; entries: number; removed: Array<{ slug: string; host: string; list: string }> }> {
  const index = readIndex(outDir);
  const want = new Map<string, Set<string>>(); // domain or parent domain -> slugs
  const packed = readPacked(outDir);
  for (const e of [...index, ...packed.map((x) => ({ slug: x.s, homepage: x.o, apiBase: x.o }))]) {
    for (const u of [e.homepage, e.apiBase]) {
      let h: string;
      if (!u) continue;
      try { h = bare(u); } catch { continue; }
      if (TRUSTED.test(h)) continue;
      const parts = h.split(".");
      for (let i = 0; i < parts.length - 1; i++) {
        const d = parts.slice(i).join(".");
        if (!want.has(d)) want.set(d, new Set());
        want.get(d)!.add(e.slug);
      }
    }
  }
  const hit = new Map<string, { host: string; list: string }>();
  let lists = 0;
  let entries = 0;
  for (const [name, url] of Object.entries(BLOCKLISTS)) {
    const res = await fetch(url, { headers: { "user-agent": USER_AGENT }, signal: AbortSignal.timeout(300_000) }).catch(() => null);
    if (!res?.ok || !res.body) { console.log(`  ${name}: unavailable, skipped`); continue; }
    lists++;
    let n = 0;
    for await (const line of createInterface({ input: Readable.fromWeb(res.body as never) })) {
      if (!line || line[0] === "#" || line[0] === "!") continue;
      let d = line.trim().split(/\s+/).pop()!.toLowerCase();
      if (d.includes("/")) { try { d = new URL(d).hostname; } catch { continue; } }
      d = d.replace(/^www\./, "");
      n++;
      // A bare suffix such as "com" or "co.uk" on a list must never match everything under it.
      if (d.split(".").length < 2 || /^(com?|org|net|gov|edu|ac)\.[a-z]{2}$/.test(d)) continue;
      for (const slug of want.get(d) ?? []) if (!hit.has(slug)) hit.set(slug, { host: d, list: name });
    }
    entries += n;
    console.log(`  ${name}: ${n} entries`);
  }
  const removed = [...hit].map(([slug, v]) => ({ slug, ...v }));
  if (!opts.dryRun && removed.length) {
    for (const r of removed) rmSync(join(outDir, r.slug), { recursive: true, force: true });
    writeIndex(outDir, index.filter((e) => !hit.has(e.slug)));
    if (packed.some((x) => hit.has(x.s))) writePacked(outDir, packed.filter((x) => !hit.has(x.s)));
    const known = blockedSlugs();
    const lines = existsSync(BLOCKED) ? readFileSync(BLOCKED, "utf8").trimEnd().split("\n").filter(Boolean) : [];
    for (const r of removed) if (!known.has(r.slug)) lines.push(`${r.slug}\t${r.host}\t${r.list}`);
    writeFileSync(BLOCKED, `${lines.sort().join("\n")}\n`);
  }
  return { lists, entries, removed };
}
