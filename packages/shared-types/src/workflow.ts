import { z } from "zod";
import { SchemaLiteZ, type SchemaLite } from "./schema-lite.js";
import { SideEffect } from "./enums.js";

/**
 * Workflow DSL — typed JSON instructions only. No step can carry executable code.
 *
 * Value references: any string beginning with "$" is resolved against the execution
 * context, e.g. "$input.orderId", "$response.body.status", "$vars.order.id".
 * Conditions use a tiny, non-Turing-complete expression grammar:
 *   response.statusCode == 200 && exists(response.body.id)
 */

const Identifier = z.string().regex(/^[A-Za-z_][A-Za-z0-9_]{0,63}$/, "invalid identifier");
const Selector = z
  .string()
  .min(1)
  .max(300)
  .refine((s) => !/javascript:|<script/i.test(s), "selector contains disallowed content");
const RelativePath = z
  .string()
  .max(500)
  .regex(/^\/[A-Za-z0-9_\-./?=&%{}$:]*$/, "browser navigation must use a relative path on the connector's origin");
const Condition = z.string().min(1).max(500);

export const InputFieldSpecZ = z.preprocess(
  (v) => (typeof v === "string" ? { type: v } : v),
  z
    .object({
      type: z.enum(["string", "number", "integer", "boolean", "object", "array"]),
      required: z.boolean().default(true),
      description: z.string().optional(),
      enum: z.array(z.string()).optional(),
      pattern: z.string().max(200).optional(),
      example: z.unknown().optional(),
    })
    .strict(),
);
export type InputFieldSpec = z.infer<typeof InputFieldSpecZ>;

export const HttpRequestStepZ = z
  .object({
    type: z.literal("http_request"),
    id: Identifier.optional(),
    connector: z.string().min(1).max(100),
    operation: z.string().min(1).max(100),
    arguments: z.record(z.unknown()).default({}),
    saveAs: Identifier.default("response"),
  })
  .strict();

export const BrowserNavigateStepZ = z
  .object({ type: z.literal("browser_navigate"), id: Identifier.optional(), connector: z.string().min(1), path: RelativePath })
  .strict();

export const BrowserSelectStepZ = z
  .object({
    type: z.literal("browser_select"),
    id: Identifier.optional(),
    selector: Selector,
    attribute: z.string().max(50).optional(),
    all: z.boolean().default(false),
    saveAs: Identifier,
  })
  .strict();

export const BrowserFillStepZ = z
  .object({ type: z.literal("browser_fill"), id: Identifier.optional(), selector: Selector, value: z.unknown() })
  .strict();

export const BrowserClickStepZ = z
  .object({ type: z.literal("browser_click"), id: Identifier.optional(), selector: Selector })
  .strict();

export const ExtractStepZ = z
  .object({ type: z.literal("extract"), id: Identifier.optional(), from: z.string().startsWith("$"), saveAs: Identifier })
  .strict();

export const AssertStepZ = z
  .object({ type: z.literal("assert"), id: Identifier.optional(), condition: Condition, message: z.string().max(300).optional() })
  .strict();

export const AssertSchemaStepZ = z
  .object({ type: z.literal("assert_schema"), id: Identifier.optional(), target: z.string().startsWith("$"), schema: SchemaLiteZ })
  .strict();

export const VerifyOutcomeStepZ = z
  .object({
    type: z.literal("verify_outcome"),
    id: Identifier.optional(),
    method: z.enum(["provider_response", "confirmation_id", "follow_up_request", "state_change", "schema_validation"]),
    /** For provider_response / state_change: condition that must hold. */
    condition: Condition.optional(),
    /** For confirmation_id: reference to the provider confirmation identifier. */
    confirmationRef: z.string().startsWith("$").optional(),
    /** For follow_up_request: an independent read request whose result must satisfy `condition`. */
    followUp: z
      .object({
        connector: z.string(),
        operation: z.string(),
        arguments: z.record(z.unknown()).default({}),
        saveAs: Identifier.default("followUp"),
      })
      .strict()
      .optional(),
    schema: SchemaLiteZ.optional(),
    target: z.string().startsWith("$").optional(),
  })
  .strict();

export const ReturnStepZ = z.object({ type: z.literal("return"), id: Identifier.optional(), value: z.unknown() }).strict();

export type BranchStep = {
  type: "branch";
  id?: string;
  condition: string;
  then: WorkflowStep[];
  else?: WorkflowStep[];
};

export type WorkflowStep =
  | z.infer<typeof HttpRequestStepZ>
  | z.infer<typeof BrowserNavigateStepZ>
  | z.infer<typeof BrowserSelectStepZ>
  | z.infer<typeof BrowserFillStepZ>
  | z.infer<typeof BrowserClickStepZ>
  | z.infer<typeof ExtractStepZ>
  | z.infer<typeof AssertStepZ>
  | z.infer<typeof AssertSchemaStepZ>
  | z.infer<typeof VerifyOutcomeStepZ>
  | z.infer<typeof ReturnStepZ>
  | BranchStep;

export const BranchStepZ: z.ZodType<BranchStep, z.ZodTypeDef, unknown> = z.lazy(() =>
  z
    .object({
      type: z.literal("branch"),
      id: Identifier.optional(),
      condition: Condition,
      then: z.array(WorkflowStepZ).min(1).max(50),
      else: z.array(WorkflowStepZ).max(50).optional(),
    })
    .strict(),
);

export const WorkflowStepZ: z.ZodType<WorkflowStep, z.ZodTypeDef, unknown> = z.lazy(() =>
  z.union([
    HttpRequestStepZ,
    BrowserNavigateStepZ,
    BrowserSelectStepZ,
    BrowserFillStepZ,
    BrowserClickStepZ,
    ExtractStepZ,
    AssertStepZ,
    AssertSchemaStepZ,
    VerifyOutcomeStepZ,
    ReturnStepZ,
    BranchStepZ,
  ]),
);

export const STEP_TYPES = [
  "http_request",
  "browser_navigate",
  "browser_select",
  "browser_fill",
  "browser_click",
  "extract",
  "assert",
  "assert_schema",
  "verify_outcome",
  "return",
  "branch",
] as const;
export type StepType = (typeof STEP_TYPES)[number];

export const WorkflowDefinitionZ = z
  .object({
    name: z.string().regex(/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/, "name must be dotted lower-case, e.g. orders.track"),
    version: z.number().int().positive(),
    description: z.string().max(2000).optional(),
    sideEffect: SideEffect.default("read"),
    inputs: z.record(Identifier, InputFieldSpecZ).default({}),
    outputSchema: SchemaLiteZ.optional(),
    steps: z.array(WorkflowStepZ).min(1).max(100),
  })
  .strict();

export type WorkflowDefinition = z.infer<typeof WorkflowDefinitionZ>;
export type WorkflowDefinitionInput = z.input<typeof WorkflowDefinitionZ>;
export type { SchemaLite };
