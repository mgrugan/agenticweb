import type { WorkflowDefinition } from "@iae/shared-types";

export const trackWorkflow = {
  name: "orders.track",
  version: 1,
  description: "Track an order",
  sideEffect: "read",
  inputs: { orderId: { type: "string", pattern: "^ORD-[0-9]{3}$", required: true } },
  outputSchema: { type: "object", required: ["orderId", "status"], properties: { orderId: { type: "string" }, status: { type: "string" } } },
  steps: [
    { type: "http_request", connector: "shop", operation: "trackOrder", arguments: { orderId: "$input.orderId" }, saveAs: "response" },
    { type: "assert", condition: "response.statusCode == 200", message: "unexpected status" },
    { type: "assert_schema", target: "$response.body", schema: { type: "object", required: ["orderId", "status"], properties: { orderId: { type: "string" }, status: { type: "string" } } } },
    { type: "verify_outcome", method: "provider_response", condition: "response.statusCode >= 200 && response.statusCode < 300" },
    { type: "return", value: "$response.body" },
  ],
} as unknown as WorkflowDefinition;

export const returnWorkflow = {
  name: "returns.initiate",
  version: 1,
  description: "Start a return",
  sideEffect: "write_reversible",
  inputs: { orderId: { type: "string", required: true }, reason: { type: "string", required: true } },
  steps: [
    { type: "http_request", connector: "shop", operation: "initiateReturn", arguments: { body: { orderId: "$input.orderId", reason: "$input.reason" } }, saveAs: "response" },
    { type: "assert", condition: "response.statusCode == 201", message: "unexpected status" },
    {
      type: "verify_outcome",
      method: "follow_up_request",
      followUp: { connector: "shop", operation: "getReturn", arguments: { returnId: "$response.body.returnId" }, saveAs: "followUp" },
      condition: "followUp.body.status == 'requested'",
    },
    { type: "return", value: "$response.body" },
  ],
} as unknown as WorkflowDefinition;
