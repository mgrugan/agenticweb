/** Normalises Swagger 2 / OpenAPI 3 documents into the small shape the agent reasons about. */

export type ParamType = "string" | "number" | "integer" | "boolean" | "array";

export interface ApiParam {
  name: string;
  in: "path" | "query";
  required: boolean;
  type: ParamType;
  enum?: string[];
  example?: unknown;
  default?: unknown;
  format?: string;
  description?: string;
  minimum?: number;
  maximum?: number;
}

export interface ApiOp {
  method: "GET";
  path: string;
  operationId: string;
  summary: string;
  description: string;
  tags: string[];
  params: ApiParam[];
  /** Why the operation can't be used without an account, if it can't. */
  blocker: string | null;
  /** The response is a news feed (RSS or Atom) rather than JSON. */
  format?: "feed";
  /** The verb of the action key, when it should not be worked out from the path. */
  verb?: string;
}

export interface ApiSpec {
  title: string;
  description: string;
  baseUrl: string | null;
  ops: ApiOp[];
}

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

function resolveRef(doc: Obj, v: unknown, depth = 0): unknown {
  if (!isObj(v) || typeof v.$ref !== "string" || depth > 5) return v;
  if (!v.$ref.startsWith("#/")) return undefined;
  let cur: unknown = doc;
  for (const part of v.$ref.slice(2).split("/")) cur = isObj(cur) ? cur[part.replace(/~1/g, "/").replace(/~0/g, "~")] : undefined;
  return resolveRef(doc, cur, depth + 1);
}

const AUTH_PARAM = /^(api[-_]?key|apikey|key|token|access[-_]?token|auth|authorization|app[-_]?id|app[-_]?key|client[-_]?id|secret)$/i;

function requiresAuth(security: unknown): boolean {
  if (!Array.isArray(security)) return false;
  if (security.length === 0) return false;
  // Any empty requirement object means "no auth" is an accepted alternative.
  return !security.some((req) => isObj(req) && Object.keys(req).length === 0);
}

function baseUrlOf(doc: Obj): string | null {
  if (Array.isArray(doc.servers) && doc.servers.length) {
    for (const s of doc.servers) {
      if (!isObj(s) || typeof s.url !== "string") continue;
      let url = s.url;
      const vars = isObj(s.variables) ? s.variables : {};
      url = url.replace(/\{([^}]+)\}/g, (_m, name: string) => {
        const v = vars[name];
        return isObj(v) && typeof v.default === "string" ? v.default : `{${name}}`;
      });
      if (/^https?:\/\//.test(url) && !/[{}]/.test(url)) return url.replace(/\/$/, "");
    }
    return null;
  }
  if (typeof doc.host === "string") {
    const schemes = Array.isArray(doc.schemes) ? (doc.schemes as string[]) : ["https"];
    const scheme = schemes.includes("https") ? "https" : schemes[0] ?? "https";
    const basePath = typeof doc.basePath === "string" ? doc.basePath : "";
    return `${scheme}://${doc.host}${basePath}`.replace(/\/$/, "");
  }
  return null;
}

function typeOf(schema: Obj): ParamType {
  const t = Array.isArray(schema.type) ? schema.type.find((x) => x !== "null") : schema.type;
  return t === "number" || t === "integer" || t === "boolean" || t === "array" ? t : "string";
}

function toParam(doc: Obj, raw: unknown): ApiParam | { header: true; name: string; required: boolean } | null {
  const p = resolveRef(doc, raw);
  if (!isObj(p) || typeof p.name !== "string") return null;
  if (p.in === "header" || p.in === "cookie") return { header: true, name: p.name, required: p.required === true };
  if (p.in !== "path" && p.in !== "query") return null;
  const schema = (resolveRef(doc, p.schema) as Obj | undefined) ?? p; // swagger 2 keeps type on the parameter itself
  const out: ApiParam = { name: p.name, in: p.in, required: p.in === "path" || p.required === true, type: typeOf(schema) };
  const en = Array.isArray(schema.enum) ? schema.enum.filter((x) => typeof x === "string" || typeof x === "number").map(String) : [];
  if (en.length) out.enum = en;
  const ex = p.example ?? schema.example ?? (isObj(p.examples) ? Object.values(p.examples).map((e) => (isObj(e) ? e.value : undefined)).find((v) => v !== undefined) : undefined);
  if (ex !== undefined && (typeof ex !== "object" || Array.isArray(ex))) out.example = ex;
  if (schema.default !== undefined && typeof schema.default !== "object") out.default = schema.default;
  if (typeof schema.format === "string") out.format = schema.format;
  if (typeof p.description === "string") out.description = p.description.slice(0, 300);
  if (typeof schema.minimum === "number") out.minimum = schema.minimum;
  if (typeof schema.maximum === "number") out.maximum = schema.maximum;
  return out;
}

const slugify = (s: string) => s.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_|_$/g, "");

export function normaliseSpec(raw: unknown): ApiSpec {
  if (!isObj(raw)) throw new Error("spec is not an object");
  const doc = raw;
  const info = isObj(doc.info) ? doc.info : {};
  const globalSecurity = requiresAuth(doc.security);
  const ops: ApiOp[] = [];
  const paths = isObj(doc.paths) ? doc.paths : {};
  for (const [path, itemRaw] of Object.entries(paths)) {
    const item = resolveRef(doc, itemRaw);
    if (!isObj(item) || !isObj(item.get)) continue;
    const op = item.get;
    if (op.deprecated === true) continue;
    const params: ApiParam[] = [];
    let blocker: string | null = null;
    const seen = new Set<string>();
    for (const rawP of [...(Array.isArray(op.parameters) ? op.parameters : []), ...(Array.isArray(item.parameters) ? item.parameters : [])]) {
      const p = toParam(doc, rawP);
      if (!p || seen.has(p.name)) continue;
      seen.add(p.name);
      if ("header" in p) {
        if (p.required) blocker = `requires header ${p.name}`;
        continue;
      }
      if (p.required && AUTH_PARAM.test(p.name)) blocker = `requires credential parameter ${p.name}`;
      params.push(p);
    }
    const opSecurity = op.security !== undefined ? requiresAuth(op.security) : globalSecurity;
    if (opSecurity) blocker = "requires authentication";
    const operationId = typeof op.operationId === "string" && op.operationId ? slugify(op.operationId) : slugify(`get_${path}`);
    ops.push({
      method: "GET",
      path,
      operationId,
      summary: (typeof op.summary === "string" && op.summary.trim()) || (typeof op.description === "string" ? op.description.split(/[.\n]/)[0]!.trim() : "") || `GET ${path}`,
      description: typeof op.description === "string" ? op.description.slice(0, 600) : "",
      tags: Array.isArray(op.tags) ? op.tags.filter((t): t is string => typeof t === "string") : [],
      params,
      blocker,
    });
  }
  return {
    title: typeof info.title === "string" ? info.title : "API",
    description: typeof info.description === "string" ? info.description.slice(0, 1000) : "",
    baseUrl: baseUrlOf(doc),
    ops,
  };
}
