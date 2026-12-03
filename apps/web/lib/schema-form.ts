import type { SchemaLite } from "@iae/shared-types";

/** A flattened, renderable description of one SchemaLite field. */
export interface SchemaFieldRow {
  path: string;
  depth: number;
  type: string;
  required: boolean;
  nullable: boolean;
  description: string | null;
  constraints: string[];
}

function constraintsOf(s: SchemaLite): string[] {
  const out: string[] = [];
  switch (s.type) {
    case "string":
      if (s.enum) out.push(`enum: ${s.enum.join(" | ")}`);
      if (s.pattern) out.push(`pattern: ${s.pattern}`);
      if (s.format) out.push(`format: ${s.format}`);
      break;
    case "number":
    case "integer":
      if (s.minimum !== undefined) out.push(`min: ${s.minimum}`);
      if (s.maximum !== undefined) out.push(`max: ${s.maximum}`);
      break;
    case "array":
      if (s.minItems !== undefined) out.push(`minItems: ${s.minItems}`);
      break;
    case "object":
      if (s.additionalProperties === false) out.push("closed");
      break;
    default:
      break;
  }
  return out;
}

function typeLabel(s: SchemaLite): string {
  if (s.type === "array") return s.items ? `${typeLabel(s.items)}[]` : "array";
  return s.type;
}

function isNullable(s: SchemaLite): boolean {
  return "nullable" in s && s.nullable === true;
}

/** Flatten a schema into rows for a field table (objects and arrays of objects are expanded). */
export function flattenSchema(schema: SchemaLite | null | undefined): SchemaFieldRow[] {
  if (!schema) return [];
  const rows: SchemaFieldRow[] = [];
  const walk = (s: SchemaLite, path: string, depth: number, required: boolean) => {
    if (path) {
      rows.push({
        path,
        depth,
        type: typeLabel(s),
        required,
        nullable: isNullable(s),
        description: s.description ?? null,
        constraints: constraintsOf(s),
      });
    }
    const obj = s.type === "object" ? s : s.type === "array" && s.items?.type === "object" ? s.items : null;
    if (obj && obj.type === "object") {
      const req = new Set(obj.required ?? []);
      const prefix = path ? (s.type === "array" ? `${path}[]` : path) : "";
      for (const [k, sub] of Object.entries(obj.properties ?? {})) {
        walk(sub, prefix ? `${prefix}.${k}` : k, path ? depth + 1 : 0, req.has(k));
      }
    }
  };
  walk(schema, "", 0, true);
  if (rows.length === 0 && schema.type !== "object") {
    rows.push({
      path: "(root)",
      depth: 0,
      type: typeLabel(schema),
      required: true,
      nullable: isNullable(schema),
      description: schema.description ?? null,
      constraints: constraintsOf(schema),
    });
  }
  return rows;
}

/* ---------------------------------------------------------------------------
 * Form generation from an input schema
 * ------------------------------------------------------------------------- */

export type FormFieldKind = "string" | "number" | "integer" | "boolean" | "enum" | "json";

export interface FormField {
  name: string;
  kind: FormFieldKind;
  required: boolean;
  description: string | null;
  options: string[];
  placeholder: string;
}

export type FormValues = Record<string, string | boolean>;

export function schemaToFormFields(schema: SchemaLite | null | undefined): FormField[] {
  if (!schema || schema.type !== "object") return [];
  const req = new Set(schema.required ?? []);
  return Object.entries(schema.properties ?? {}).map(([name, s]): FormField => {
    const base = { name, required: req.has(name), description: s.description ?? null };
    switch (s.type) {
      case "string":
        if (s.enum && s.enum.length > 0) return { ...base, kind: "enum", options: s.enum, placeholder: "" };
        return { ...base, kind: "string", options: [], placeholder: s.format ?? s.pattern ?? "" };
      case "number":
        return { ...base, kind: "number", options: [], placeholder: "0" };
      case "integer":
        return { ...base, kind: "integer", options: [], placeholder: "0" };
      case "boolean":
        return { ...base, kind: "boolean", options: [], placeholder: "" };
      default:
        return { ...base, kind: "json", options: [], placeholder: s.type === "array" ? "[]" : "{}" };
    }
  });
}

export function initialFormValues(fields: FormField[]): FormValues {
  const v: FormValues = {};
  for (const f of fields) v[f.name] = f.kind === "boolean" ? false : f.kind === "enum" ? (f.options[0] ?? "") : "";
  return v;
}

export interface CoerceResult {
  inputs: Record<string, unknown>;
  errors: Record<string, string>;
}

/** Convert raw form values into typed inputs, collecting per-field errors. */
export function coerceFormValues(fields: FormField[], values: FormValues): CoerceResult {
  const inputs: Record<string, unknown> = {};
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const raw = values[f.name];
    if (f.kind === "boolean") {
      inputs[f.name] = raw === true;
      continue;
    }
    const s = typeof raw === "string" ? raw.trim() : "";
    if (s === "") {
      if (f.required) errors[f.name] = "Required";
      continue;
    }
    switch (f.kind) {
      case "number":
      case "integer": {
        const n = Number(s);
        if (Number.isNaN(n)) errors[f.name] = "Must be a number";
        else if (f.kind === "integer" && !Number.isInteger(n)) errors[f.name] = "Must be an integer";
        else inputs[f.name] = n;
        break;
      }
      case "json":
        try {
          inputs[f.name] = JSON.parse(s) as unknown;
        } catch {
          errors[f.name] = "Invalid JSON";
        }
        break;
      default:
        inputs[f.name] = s;
    }
  }
  return { inputs, errors };
}
