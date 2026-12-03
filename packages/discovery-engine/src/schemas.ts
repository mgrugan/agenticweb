import { z } from "zod";

/** Model-facing schemas. Kept structured-output friendly (no open-ended records). */

export const IdentifiedActionsZ = z.object({
  actions: z
    .array(
      z.object({
        actionKey: z.string().max(120),
        name: z.string().max(120),
        description: z.string().max(600),
        category: z.string().max(60),
        operationIds: z.array(z.string().max(100)).max(5),
        formAction: z.string().max(120).nullable(),
        sideEffect: z.enum(["read", "write_reversible", "write_irreversible"]),
        rationale: z.string().max(400),
      }),
    )
    .max(200),
});
export type IdentifiedActions = z.infer<typeof IdentifiedActionsZ>;
export type IdentifiedAction = IdentifiedActions["actions"][number];

const ArgZ = z.object({
  name: z.string().max(100),
  /** "$input.x", "$response.body.y" reference, or a JSON-encoded literal. */
  value: z.string().max(500),
});

export const GeneratedWorkflowZ = z.object({
  inputs: z
    .array(
      z.object({
        name: z.string().regex(/^[A-Za-z_][A-Za-z0-9_]{0,63}$/),
        type: z.enum(["string", "number", "integer", "boolean", "object", "array"]),
        required: z.boolean(),
        description: z.string().max(300),
        enumValues: z.array(z.string()).max(50),
        pattern: z.string().max(200).nullable(),
      }),
    )
    .max(30),
  mode: z.enum(["api", "browser"]),
  calls: z
    .array(
      z.object({
        operation: z.string().max(100),
        arguments: z.array(ArgZ).max(20),
        /** For body parameters: body fields as name/value pairs. */
        bodyFields: z.array(ArgZ).max(30),
        expectStatus: z.array(z.number().int()).max(5),
      }),
    )
    .max(5),
  browser: z
    .object({
      pagePath: z.string().max(300),
      fills: z.array(z.object({ selector: z.string().max(200), inputName: z.string().max(64) })).max(20),
      submitSelector: z.string().max(200),
      resultItemSelector: z.string().max(200),
      resultAttribute: z.string().max(60).nullable(),
    })
    .nullable(),
  outputFrom: z.string().max(200),
  verification: z.object({
    method: z.enum(["provider_response", "confirmation_id", "follow_up_request", "state_change"]),
    confirmationRef: z.string().max(200).nullable(),
    followUpOperation: z.string().max(100).nullable(),
    followUpArguments: z.array(ArgZ).max(10),
    condition: z.string().max(400).nullable(),
  }),
  /** Sample inputs for sandbox validation, as JSON-encoded objects. */
  testInputsJson: z.array(z.string().max(2000)).min(1).max(10),
});
export type GeneratedWorkflow = z.infer<typeof GeneratedWorkflowZ>;
