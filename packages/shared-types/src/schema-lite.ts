import { z } from "zod";

/**
 * A deliberately small JSON-Schema subset used for action input/output contracts
 * and schema assertions. It is serialisable, safe to evaluate and easy to render.
 */
export type SchemaLite =
  | { type: "string"; enum?: string[]; pattern?: string; format?: string; description?: string; nullable?: boolean }
  | { type: "number" | "integer"; minimum?: number; maximum?: number; description?: string; nullable?: boolean }
  | { type: "boolean"; description?: string; nullable?: boolean }
  | { type: "null"; description?: string }
  | { type: "array"; items?: SchemaLite; minItems?: number; description?: string; nullable?: boolean }
  | {
      type: "object";
      properties?: Record<string, SchemaLite>;
      required?: string[];
      additionalProperties?: boolean;
      description?: string;
      nullable?: boolean;
    }
  | { type: "any"; description?: string };

export const SchemaLiteZ: z.ZodType<SchemaLite> = z.lazy(() =>
  z.union([
    z.object({
      type: z.literal("string"),
      enum: z.array(z.string()).optional(),
      pattern: z.string().max(200).optional(),
      format: z.string().optional(),
      description: z.string().optional(),
      nullable: z.boolean().optional(),
    }).strict(),
    z.object({
      type: z.enum(["number", "integer"]),
      minimum: z.number().optional(),
      maximum: z.number().optional(),
      description: z.string().optional(),
      nullable: z.boolean().optional(),
    }).strict(),
    z.object({ type: z.literal("boolean"), description: z.string().optional(), nullable: z.boolean().optional() }).strict(),
    z.object({ type: z.literal("null"), description: z.string().optional() }).strict(),
    z.object({
      type: z.literal("array"),
      items: SchemaLiteZ.optional(),
      minItems: z.number().int().nonnegative().optional(),
      description: z.string().optional(),
      nullable: z.boolean().optional(),
    }).strict(),
    z.object({
      type: z.literal("object"),
      properties: z.record(SchemaLiteZ).optional(),
      required: z.array(z.string()).optional(),
      additionalProperties: z.boolean().optional(),
      description: z.string().optional(),
      nullable: z.boolean().optional(),
    }).strict(),
    z.object({ type: z.literal("any"), description: z.string().optional() }).strict(),
  ]),
);

export interface SchemaIssue {
  path: string;
  message: string;
}

/** Validate a value against a SchemaLite definition. Returns a list of issues (empty when valid). */
export function validateSchemaLite(schema: SchemaLite, value: unknown, path = "$"): SchemaIssue[] {
  const issues: SchemaIssue[] = [];
  if (schema.type === "any") return issues;
  if (value === null) {
    if (schema.type === "null" || ("nullable" in schema && schema.nullable)) return issues;
    return [{ path, message: `expected ${schema.type}, got null` }];
  }
  switch (schema.type) {
    case "null":
      return [{ path, message: "expected null" }];
    case "string":
      if (typeof value !== "string") return [{ path, message: `expected string, got ${typeof value}` }];
      if (schema.enum && !schema.enum.includes(value)) issues.push({ path, message: `value not in enum [${schema.enum.join(", ")}]` });
      if (schema.pattern) {
        let re: RegExp | null = null;
        try {
          re = new RegExp(schema.pattern);
        } catch {
          issues.push({ path, message: "invalid pattern in schema" });
        }
        if (re && !re.test(value)) issues.push({ path, message: `does not match pattern ${schema.pattern}` });
      }
      return issues;
    case "number":
    case "integer":
      if (typeof value !== "number" || Number.isNaN(value)) return [{ path, message: `expected ${schema.type}` }];
      if (schema.type === "integer" && !Number.isInteger(value)) issues.push({ path, message: "expected integer" });
      if (schema.minimum !== undefined && value < schema.minimum) issues.push({ path, message: `below minimum ${schema.minimum}` });
      if (schema.maximum !== undefined && value > schema.maximum) issues.push({ path, message: `above maximum ${schema.maximum}` });
      return issues;
    case "boolean":
      return typeof value === "boolean" ? issues : [{ path, message: "expected boolean" }];
    case "array":
      if (!Array.isArray(value)) return [{ path, message: "expected array" }];
      if (schema.minItems !== undefined && value.length < schema.minItems) issues.push({ path, message: `expected at least ${schema.minItems} items` });
      if (schema.items) value.forEach((item, i) => issues.push(...validateSchemaLite(schema.items!, item, `${path}[${i}]`)));
      return issues;
    case "object": {
      if (typeof value !== "object" || Array.isArray(value)) return [{ path, message: "expected object" }];
      const obj = value as Record<string, unknown>;
      for (const key of schema.required ?? []) {
        if (!(key in obj) || obj[key] === undefined) issues.push({ path: `${path}.${key}`, message: "required property missing" });
      }
      for (const [key, sub] of Object.entries(schema.properties ?? {})) {
        if (key in obj && obj[key] !== undefined) issues.push(...validateSchemaLite(sub, obj[key], `${path}.${key}`));
      }
      if (schema.additionalProperties === false) {
        for (const key of Object.keys(obj)) {
          if (!(schema.properties ?? {})[key]) issues.push({ path: `${path}.${key}`, message: "unexpected property" });
        }
      }
      return issues;
    }
  }
}
