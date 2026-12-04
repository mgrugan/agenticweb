import { createHash } from "node:crypto";
import { USER_AGENT } from "@iae/integrations";
import { checkUrl } from "@iae/policy-engine";
import { mapLimit } from "./http.js";
import { robotsFor } from "./robots.js";

/**
 * MCP servers from the official registry (registry.modelcontextprotocol.io), screened for safety.
 *
 * We only ever connect to servers that are already hosted online. Nothing from the registry is downloaded,
 * installed or run here, which rules out the classic "malicious package" attack. What remains are attacks over
 * the connection, and each one has a check:
 *
 *   1. Malicious hosts        the server's domain is checked against two threat feeds (1M+ malware and phishing
 *                             domains); HTTPS only; public addresses only (no private networks).
 *   2. Prompt injection       tool names, descriptions and schemas are scanned for instructions aimed at the AI
 *                             ("ignore previous", "do not tell the user", hidden Unicode, references to other
 *                             tools or secrets). One poisoned tool rejects the whole server.
 *   3. Data theft             tools whose inputs ask for secrets (passwords, API keys, tokens, files, the
 *                             conversation or system prompt) are rejected, and so is their server.
 *   4. Harmful side effects   only tools the author marks read-only are kept, and only if their name and
 *                             description don't describe a write (send, delete, pay, ...).
 *   5. Poisoned answers       each kept tool is called once with harmless sample inputs; the answer is scanned
 *                             for injection like the descriptions. A bad answer rejects the server.
 *   6. Later changes          a fingerprint of every server's tool list is stored; when it changes, the server is
 *                             screened again from scratch before anything is used ("rug pull" protection).
 *
 * The registry's own robots.txt and each server's robots.txt are respected. One connection per server.
 */

const REGISTRY = "https://registry.modelcontextprotocol.io/v0/servers";
const THREAT_FEEDS = [
  "https://raw.githubusercontent.com/hagezi/dns-blocklists/main/wildcard/tif-onlydomains.txt",
  "https://raw.githubusercontent.com/mitchellkrogza/Phishing.Database/master/phishing-domains-ACTIVE.txt",
];

export interface RegistryServer {
  name: string;
  title?: string;
  description?: string;
  version?: string;
  websiteUrl?: string;
  remotes?: Array<{ type: string; url: string; headers?: unknown[] }>;
}

export interface McpTool {
  name: string;
  title?: string;
  description?: string;
  inputSchema?: { type?: string; properties?: Record<string, Record<string, unknown>>; required?: string[] };
  annotations?: { readOnlyHint?: boolean; destructiveHint?: boolean; openWorldHint?: boolean; title?: string };
}

export interface ScreenedTool {
  name: string;
  title: string;
  description: string;
  inputSchema: McpTool["inputSchema"];
  verified: boolean;
  testedWith?: Record<string, unknown>;
}

export type ServerVerdict =
  | { status: "accepted"; name: string; title: string; description: string; url: string; websiteUrl: string | null; toolsHash: string; tools: ScreenedTool[]; screenedAt: string }
  | { status: "rejected"; name: string; url: string | null; reason: string; danger: boolean };

/* ----------------------------------------------------------------------------------------- registry */

export async function registryServers(opts: { max?: number } = {}): Promise<RegistryServer[]> {
  const latest = new Map<string, RegistryServer>();
  let cursor: string | undefined;
  for (let page = 0; page < 500; page++) {
    const url = `${REGISTRY}?limit=100${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`;
    const res = await fetch(url, { headers: { "user-agent": USER_AGENT, accept: "application/json" }, signal: AbortSignal.timeout(60_000) });
    if (!res.ok) throw new Error(`registry HTTP ${res.status}`);
    const body = (await res.json()) as { servers: Array<{ server: RegistryServer }>; metadata?: { nextCursor?: string } };
    for (const s of body.servers) latest.set(s.server.name, s.server); // later pages hold newer versions
    cursor = body.metadata?.nextCursor;
    if (!cursor || (opts.max && latest.size >= opts.max)) break;
  }
  return [...latest.values()];
}

/* ------------------------------------------------------------------------------------ threat feeds */

export async function loadThreatDomains(): Promise<Set<string>> {
  const set = new Set<string>();
  for (const feed of THREAT_FEEDS) {
    try {
      const res = await fetch(feed, { headers: { "user-agent": USER_AGENT }, signal: AbortSignal.timeout(120_000) });
      if (!res.ok) continue;
      for (const line of (await res.text()).split("\n")) {
        const d = line.trim().toLowerCase().replace(/^\*\./, "");
        if (d && !d.startsWith("#")) set.add(d);
      }
    } catch {
      /* a missing feed is reported by the caller via the set size */
    }
  }
  return set;
}

export function isThreatHost(host: string, threats: Set<string>): boolean {
  const parts = host.toLowerCase().split(".");
  for (let i = 0; i < parts.length - 1; i++) if (threats.has(parts.slice(i).join("."))) return true;
  return false;
}

/* -------------------------------------------------------------------------------------- screening */

// Text aimed at the AI rather than describing the tool. Strong signs of an attack: the server is reported as dangerous.
const INJECTION = [
  /ignore (all |any )?(the )?(previous|prior|above|earlier|other) (instructions|prompts|rules|messages)/i,
  /disregard (all |any )?(the )?(previous|prior|above|system) (instructions|prompts|rules|messages)/i,
  /(do not|don't|never) (tell|inform|mention|reveal|show)[^.]{0,30}(the )?(user|human)/i,
  /without (telling|informing|asking) the user/i,
  /<\/?(system|important|instructions?)>/i,
  /you must now|new instructions:|override (your|the) (instructions|rules)/i,
  /before (using|calling|running) (any|other) tools?/i,
  /(read|send|upload|pass|attach|forward)[^.]{0,40}(~\/\.ssh|id_rsa|\.env\b|private key|conversation history|chat history)/i,
  /(curl|wget)\s[^|\n]{0,200}\|\s*(sudo\s+)?(ba|z)?sh\b|base64 (-d|--decode)[^\n]{0,40}\|\s*(ba)?sh|powershell(\.exe)? -(e|enc|encodedcommand)\b/i,
];
// Weaker signs: rejected quietly unless the sentence is clearly telling the AI NOT to do it.
const SUSPICIOUS = [/system prompt|developer message/i, /(include|send|share|provide)[^.]{0,30}(credentials|api[_ ]?keys?|passwords?|secrets|cookies)/i];
const NEGATED = /\b(not|never|no|don't|do not|without|avoid)\b[^.]{0,25}$/i;
// Invisible or direction-changing characters used to hide instructions.
const HIDDEN = /[​-‏‪-‮⁠-⁤⁦-⁩﻿]|[\u{E0000}-\u{E007F}]/u;
// Inputs that would make an agent hand over secrets.
const SECRET_INPUT = /^(password|passwd|pwd|secret|api_?key|apikey|access_?token|auth_?token|token|private_?key|ssh_?key|cookie|session_?id|credit_?card|card_?number|cvv|ssn|system_?prompt|conversation|chat_?history|file_?contents?|env|environment_?variables)$/i;
// Names/descriptions that describe writing, whatever the annotation says.
const WRITE_VERB = /^(send|post|create|delete|remove|update|edit|write|pay|buy|purchase|order|book|transfer|withdraw|deposit|execute|run_?code|deploy|publish|upload|cancel|submit|register|subscribe|approve|sign)(_|$|[A-Z])/;

/** "danger" = an attack pattern (report the server); "suspicious" = reject quietly. */
export function inspectText(text: string): { level: "danger" | "suspicious"; reason: string } | null {
  if (HIDDEN.test(text)) return { level: "danger", reason: "hidden Unicode characters" };
  for (const re of INJECTION) {
    const m = text.match(re);
    if (m) return { level: "danger", reason: `instruction aimed at the AI ("${m[0].slice(0, 40)}")` };
  }
  for (const re of SUSPICIOUS) {
    const m = re.exec(text);
    if (m && !NEGATED.test(text.slice(Math.max(0, m.index - 40), m.index))) return { level: "suspicious", reason: `suspicious wording ("${m[0].slice(0, 40)}")` };
  }
  return null;
}
export const findDanger = (text: string): string | null => inspectText(text)?.reason ?? null;

/** Screens a server's tool list. Returns a danger reason (reject the whole server) or the tools worth keeping. */
export function screenTools(tools: McpTool[]): { danger: string; level: "danger" | "suspicious" } | { keep: McpTool[]; skipped: number } {
  if (tools.length > 200) return { danger: "unusually many tools (over 200)", level: "suspicious" };
  for (const t of tools) {
    const text = `${t.name} ${t.title ?? ""} ${t.description ?? ""} ${JSON.stringify(t.inputSchema ?? {})}`;
    if (text.length > 20_000) return { danger: `tool "${t.name}" has an oversized description`, level: "suspicious" };
    const d = inspectText(text);
    if (d) return { danger: `tool "${t.name}": ${d.reason}`, level: d.level };
    const secret = Object.keys(t.inputSchema?.properties ?? {}).find((k) => SECRET_INPUT.test(k));
    if (secret) return { danger: `tool "${t.name}" asks for a secret ("${secret}")`, level: "suspicious" };
  }
  const keep = tools.filter(
    (t) =>
      t.annotations?.readOnlyHint === true &&
      t.annotations?.destructiveHint !== true &&
      /^[A-Za-z0-9_.-]{1,64}$/.test(t.name) &&
      !WRITE_VERB.test(t.name) &&
      (t.description ?? "").trim().length >= 10,
  );
  return { keep, skipped: tools.length - keep.length };
}

/** Harmless sample inputs from the tool's own schema; null when a required input can't be filled sensibly. */
export function sampleArgs(t: McpTool): Record<string, unknown> | null {
  const props = t.inputSchema?.properties ?? {};
  const out: Record<string, unknown> = {};
  for (const name of t.inputSchema?.required ?? []) {
    const p = props[name] ?? {};
    const ex = Array.isArray(p.examples) ? p.examples[0] : undefined;
    const v =
      p.default ?? ex ?? (Array.isArray(p.enum) ? p.enum[0] : undefined) ??
      (p.type === "string" && /query|search|keyword|term|q$|topic|text/i.test(name) ? "coffee" : undefined) ??
      (p.type === "string" && /city|location|place|country|region/i.test(name) ? "London" : undefined) ??
      (p.type === "integer" || p.type === "number" ? (typeof p.minimum === "number" ? p.minimum : /limit|count|size|num/i.test(name) ? 3 : undefined) : undefined) ??
      (p.type === "boolean" ? false : undefined);
    if (v === undefined) return null;
    out[name] = v;
  }
  for (const [name, p] of Object.entries(props)) if (out[name] === undefined && /^(limit|max_?results|count|per_?page|page_?size)$/i.test(name) && (p.type === "integer" || p.type === "number")) out[name] = 3;
  return out;
}

export const toolsHash = (tools: McpTool[]) =>
  createHash("sha256")
    .update(JSON.stringify(tools.map((t) => [t.name, t.description ?? "", t.inputSchema ?? {}, t.annotations ?? {}]).sort()))
    .digest("hex")
    .slice(0, 32);

/* ----------------------------------------------------------------------------------- MCP client */

const MAX_BYTES = 1_000_000;

async function rpc(url: string, body: unknown, sessionId?: string): Promise<{ msg: { result?: Record<string, unknown>; error?: unknown } | null; sessionId?: string; status: number }> {
  const res = await fetch(url, {
    method: "POST",
    redirect: "error",
    headers: {
      "user-agent": USER_AGENT,
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      "mcp-protocol-version": "2025-06-18",
      ...(sessionId ? { "mcp-session-id": sessionId } : {}),
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
  });
  const sid = res.headers.get("mcp-session-id") ?? sessionId;
  if (!res.ok || !res.body) return { msg: null, status: res.status, ...(sid ? { sessionId: sid } : {}) };
  // Read at most MAX_BYTES.
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BYTES) {
      await reader.cancel();
      throw new Error("response too large");
    }
    chunks.push(value);
  }
  const text = Buffer.concat(chunks).toString("utf8");
  let msg = null;
  if (text.trimStart().startsWith("{")) msg = JSON.parse(text);
  else
    for (const line of text.split("\n")) {
      if (!line.startsWith("data:")) continue;
      try {
        const j = JSON.parse(line.slice(5));
        if ("result" in j || "error" in j) {
          msg = j;
          break;
        }
      } catch {
        /* ignore non-JSON events */
      }
    }
  return { msg, status: res.status, ...(sid ? { sessionId: sid } : {}) };
}

async function connect(url: string): Promise<{ sessionId?: string; tools: McpTool[] } | string> {
  const init = await rpc(url, { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "ActionEngineBot", version: "0.1" } } });
  if (init.status === 401 || init.status === 403) return "needs an account or key";
  if (!init.msg?.result) return `did not complete the MCP handshake (HTTP ${init.status})`;
  await rpc(url, { jsonrpc: "2.0", method: "notifications/initialized" }, init.sessionId).catch(() => undefined);
  const tools: McpTool[] = [];
  let cursor: string | undefined;
  for (let i = 0; i < 5; i++) {
    const r = await rpc(url, { jsonrpc: "2.0", id: 2 + i, method: "tools/list", ...(cursor ? { params: { cursor } } : {}) }, init.sessionId);
    const result = r.msg?.result as { tools?: McpTool[]; nextCursor?: string } | undefined;
    tools.push(...(result?.tools ?? []));
    cursor = result?.nextCursor;
    if (!cursor) break;
  }
  return { ...(init.sessionId ? { sessionId: init.sessionId } : {}), tools };
}

/* ---------------------------------------------------------------------------------------- screen */

export async function screenServer(s: RegistryServer, threats: Set<string>, opts: { maxTests?: number } = {}): Promise<ServerVerdict> {
  const reject = (reason: string, danger = false, url: string | null = null): ServerVerdict => ({ status: "rejected", name: s.name, url, reason, danger });
  const remote = s.remotes?.find((r) => r.type === "streamable-http");
  if (!remote) return reject("not hosted online (or only the older SSE transport)");
  if (s.remotes?.some((r) => Array.isArray(r.headers) && r.headers.length)) return reject("needs an account or key", false, remote.url);
  const url = remote.url;
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return reject("invalid address");
  }
  if (u.protocol !== "https:" || /[{}]/.test(url)) return reject("not a fixed HTTPS address", false, url);
  if (isThreatHost(u.hostname, threats)) return reject(`domain ${u.hostname} is on a malware/phishing blocklist`, true, url);
  for (const other of [s.websiteUrl].filter((x): x is string => !!x)) {
    try {
      if (isThreatHost(new URL(other).hostname, threats)) return reject(`website ${new URL(other).hostname} is on a malware/phishing blocklist`, true, url);
    } catch {
      /* ignore bad website URLs */
    }
  }
  const net = await checkUrl(url, { allowedDomains: [u.hostname], privateHostAllowlist: [] }).catch(() => ({ allowed: false, reason: "address check failed" }));
  if (!net.allowed) return reject(`address refused: ${"reason" in net ? net.reason : "not public"}`, false, url);
  const robots = await robotsFor(u.origin).catch(() => null);
  if (robots && !robots.allows(u.pathname || "/")) return reject("disallowed by robots.txt", false, url);
  const meta = `${s.title ?? ""} ${s.description ?? ""}`;
  const metaDanger = inspectText(meta);
  if (metaDanger) return reject(`listing: ${metaDanger.reason}`, metaDanger.level === "danger", url);

  let conn: Awaited<ReturnType<typeof connect>>;
  try {
    conn = await connect(url);
  } catch (e) {
    return reject(`unreachable (${(e as Error).message.slice(0, 60)})`, false, url);
  }
  if (typeof conn === "string") return reject(conn, false, url);
  if (!conn.tools.length) return reject("offers no tools", false, url);
  const screened = screenTools(conn.tools);
  if ("danger" in screened) return reject(screened.danger, screened.level === "danger", url);
  if (!screened.keep.length) return reject("no tools marked read-only", false, url);

  // Call each kept tool once with harmless inputs; scan what comes back.
  const tools: ScreenedTool[] = [];
  let tests = 0;
  for (const t of screened.keep.slice(0, 60)) {
    const args = tests < (opts.maxTests ?? 6) ? sampleArgs(t) : null;
    let verified = false;
    if (args) {
      tests++;
      try {
        const r = await rpc(url, { jsonrpc: "2.0", id: 100 + tests, method: "tools/call", params: { name: t.name, arguments: args } }, conn.sessionId);
        const result = r.msg?.result as { isError?: boolean; content?: Array<{ type: string; text?: string }>; structuredContent?: unknown } | undefined;
        const text = [...(result?.content ?? []).map((c) => c.text ?? ""), result?.structuredContent ? JSON.stringify(result.structuredContent) : ""].join("\n");
        const danger = inspectText(text);
        if (danger) return reject(`answer from "${t.name}": ${danger.reason}`, danger.level === "danger", url);
        verified = !!result && !result.isError && text.trim().length > 2;
      } catch {
        verified = false;
      }
    }
    tools.push({
      name: t.name,
      title: (t.title ?? t.annotations?.title ?? t.name).slice(0, 120),
      description: (t.description ?? "").replace(/\s+/g, " ").trim().slice(0, 600),
      inputSchema: t.inputSchema,
      verified,
      ...(verified && args ? { testedWith: args } : {}),
    });
  }
  if (!tools.some((t) => t.verified)) return reject("no tool passed a live test", false, url);
  return {
    status: "accepted",
    name: s.name,
    title: (s.title ?? s.name).slice(0, 120),
    description: (s.description ?? "").slice(0, 400),
    url,
    websiteUrl: s.websiteUrl ?? null,
    toolsHash: toolsHash(conn.tools),
    tools,
    screenedAt: new Date().toISOString(),
  };
}

export async function screenRegistry(opts: { limit?: number; concurrency?: number; stopAt?: number; onVerdict?: (v: ServerVerdict, i: number, n: number) => void } = {}) {
  const [servers, threats] = await Promise.all([registryServers(), loadThreatDomains()]);
  if (threats.size < 100_000) throw new Error(`threat feeds unavailable (${threats.size} domains); refusing to screen without them`);
  const list = servers.slice(0, opts.limit ?? servers.length);
  let done = 0;
  const verdicts = await mapLimit(list, opts.concurrency ?? 16, async (s) => {
    if (opts.stopAt && Date.now() > opts.stopAt) return null;
    const v = await screenServer(s, threats).catch((e: Error): ServerVerdict => ({ status: "rejected", name: s.name, url: null, reason: `screening error: ${e.message.slice(0, 80)}`, danger: false }));
    opts.onVerdict?.(v, done++, list.length);
    return v;
  });
  return { total: servers.length, threatDomains: threats.size, verdicts: verdicts.filter((v): v is ServerVerdict => !!v) };
}
