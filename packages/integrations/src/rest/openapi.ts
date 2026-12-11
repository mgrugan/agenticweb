import type { SchemaLite, SideEffect } from "@iae/shared-types";
import type { ConnectorOperation, ConnectorParameter } from "../connector.js";

type Json = Record<string, unknown>;

function deref(spec: Json, node: unknown, depth = 0): Json {
  if (!node || typeof node !== "object") return {};
  const n = node as Json;
  if (typeof n.$ref === "string" && depth < 10) {
    const ref = n.$ref;
    if (!ref.startsWith("#/")) return {};
    let cur: unknown = spec;
    for (const seg of ref.slice(2).split("/")) cur = (cur as Json | undefined)?.[seg];
    return deref(spec, cur, depth + 1);
  }
  return n;
}

/** Convert an OpenAPI (3.x) schema object into the constrained SchemaLite subset. */
export function toSchemaLite(spec: Json, node: unknown, depth = 0): SchemaLite {
  const s = deref(spec, node);
  if (depth > 8) return { type: "any" };
  const nullable = s.nullable === true ? { nullable: true } : {};
  const description = typeof s.description === "string" ? { description: s.description.slice(0, 300) } : {};
  switch (s.type) {
    case "string":
      return {
        type: "string",
        ...(Array.isArray(s.enum) ? { enum: s.enum.map(String) } : {}),
        ...(typeof s.pattern === "string" ? { pattern: s.pattern } : {}),
        ...(typeof s.format === "string" ? { format: s.format } : {}),
        ...description,
        ...nullable,
      };
    case "integer":
    case "number":
      return {
        type: s.type,
        ...(typeof s.minimum === "number" ? { minimum: s.minimum } : {}),
        ...(typeof s.maximum === "number" ? { maximum: s.maximum } : {}),
        ...description,
        ...nullable,
      };
    case "boolean":
      return { type: "boolean", ...description, ...nullable };
    case "array":
      return { type: "array", items: toSchemaLite(spec, s.items, depth + 1), ...description, ...nullable };
    case "object":
    case undefined: {
      if (s.type === undefined && !s.properties) return { type: "any", ...description };
      const props: Record<string, SchemaLite> = {};
      for (const [k, v] of Object.entries((s.properties as Json) ?? {})) props[k] = toSchemaLite(spec, v, depth + 1);
      return {
        type: "object",
        properties: props,
        ...(Array.isArray(s.required) ? { required: s.required.map(String) } : {}),
        ...description,
        ...nullable,
      };
    }
    default:
      return { type: "any" };
  }
}

export function classifySideEffect(method: string, op: Json): SideEffect {
  const declared = op["x-side-effect"];
  if (declared === "read" || declared === "write_reversible" || declared === "write_irreversible") {
    // A declaration may only make classification stricter than the method implies, never looser.
    const implied = impliedSideEffect(method);
    const rank = { read: 0, write_reversible: 1, write_irreversible: 2 } as const;
    return rank[declared] >= rank[implied] ? declared : implied;
  }
  return impliedSideEffect(method);
}

function impliedSideEffect(method: string): SideEffect {
  const m = method.toUpperCase();
  if (m === "GET" || m === "HEAD" || m === "OPTIONS") return "read";
  if (m === "DELETE") return "write_irreversible";
  return "write_reversible";
}

export interface ParsedSpec {
  title: string;
  version: string;
  description: string;
  servers: string[];
  operations: ConnectorOperation[];
}

const METHODS = ["get", "post", "put", "patch", "delete"];

/** Parse an OpenAPI 3 document (treated as untrusted input) into connector operations. */
export function parseOpenApi(doc: unknown): ParsedSpec {
  if (!doc || typeof doc !== "object") throw new Error("OpenAPI document must be an object");
  const spec = doc as Json;
  if (typeof spec.openapi !== "string" || !spec.openapi.startsWith("3.")) throw new Error("only OpenAPI 3.x documents are supported");
  const info = (spec.info as Json) ?? {};
  const operations: ConnectorOperation[] = [];
  for (const [path, item] of Object.entries((spec.paths as Json) ?? {})) {
    if (!item || typeof item !== "object") continue;
    const pathItem = item as Json;
    const shared = Array.isArray(pathItem.parameters) ? pathItem.parameters : [];
    for (const method of METHODS) {
      const op = pathItem[method] as Json | undefined;
      if (!op) continue;
      if (typeof op.operationId !== "string" || !/^[A-Za-z0-9_]{1,100}$/.test(op.operationId)) continue;
      const params: ConnectorParameter[] = [];
      for (const raw of [...shared, ...(Array.isArray(op.parameters) ? op.parameters : [])]) {
        const p = deref(spec, raw);
        if (typeof p.name !== "string" || !["path", "query", "header"].includes(String(p.in))) continue;
        if (String(p.in) === "header" && /^(authorization|cookie|x-api-key|x-sandbox-key)$/i.test(p.name)) continue; // credentials are injected server-side
        params.push({
          name: p.name,
          in: p.in as "path" | "query" | "header",
          required: p.in === "path" ? true : p.required === true,
          schema: toSchemaLite(spec, p.schema),
          ...(typeof p.description === "string" ? { description: p.description.slice(0, 300) } : {}),
          ...(p.example !== undefined ? { example: p.example } : {}),
        });
      }
      const rb = deref(spec, op.requestBody);
      const jsonBody = deref(spec, ((rb.content as Json | undefined)?.["application/json"] as Json | undefined) ?? {});
      const requestBody = jsonBody.schema ? toSchemaLite(spec, jsonBody.schema) : null;
      if (requestBody) params.push({ name: "body", in: "body", required: rb.required === true, schema: requestBody });
      const responses = (op.responses as Json) ?? {};
      const okKey = Object.keys(responses).find((k) => /^2\d\d$/.test(k));
      const okResp = okKey ? deref(spec, responses[okKey]) : {};
      const okJson = deref(spec, ((okResp.content as Json | undefined)?.["application/json"] as Json | undefined) ?? {});
      const verify = op["x-verify-with"] as Json | undefined;
      operations.push({
        operationId: op.operationId,
        method: method.toUpperCase(),
        path,
        summary: typeof op.summary === "string" ? op.summary.slice(0, 200) : op.operationId,
        description: typeof op.description === "string" ? op.description.slice(0, 1000) : "",
        tags: Array.isArray(op.tags) ? op.tags.map(String).slice(0, 10) : [],
        parameters: params,
        requestBody,
        ...(jsonBody.example !== undefined ? { requestBodyExample: jsonBody.example } : {}),
        responseSchema: okJson.schema ? toSchemaLite(spec, okJson.schema) : null,
        successStatus: okKey ? Number(okKey) : 200,
        sideEffect: classifySideEffect(method, op),
        ...(typeof op["x-confirmation-field"] === "string" ? { confirmationField: op["x-confirmation-field"] } : {}),
        ...(verify && typeof verify.operationId === "string"
          ? {
              verifyWith: {
                operationId: verify.operationId,
                arguments: (verify.arguments as Record<string, string>) ?? {},
                ...(typeof verify.condition === "string" ? { condition: verify.condition } : {}),
              },
            }
          : {}),
        ...(typeof op["x-action-key"] === "string" ? { actionKeyHint: op["x-action-key"] } : {}),
        ...(op["x-response-format"] === "feed" && method.toLowerCase() === "get" ? { responseFormat: "feed" as const } : {}),
        ...(op.deprecated === true ? { deprecated: true } : {}),
      });
    }
  }
  return {
    title: typeof info.title === "string" ? info.title : "Untitled API",
    version: typeof info.version === "string" ? info.version : "0",
    description: typeof info.description === "string" ? info.description.slice(0, 2000) : "",
    servers: Array.isArray(spec.servers) ? spec.servers.map((s) => String((s as Json).url ?? "")).filter(Boolean) : [],
    operations,
  };
}
