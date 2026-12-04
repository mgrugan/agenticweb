import type { ApiParam } from "./spec.js";

export const p = (name: string, type: ApiParam["type"], example: unknown, opts: { in?: "path" | "query"; required?: boolean; description?: string } = {}): ApiParam => ({
  name,
  in: opts.in ?? "query",
  required: opts.in === "path" ? true : (opts.required ?? false),
  type,
  example,
  ...(opts.description ? { description: opts.description } : {}),
});
