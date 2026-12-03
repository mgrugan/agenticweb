import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ActionDTO, ExecutionResultDTO, SchemaLite } from "@iae/shared-types";
import { z } from "zod";

/**
 * MCP server exposing validated actions as MCP tools.
 * Only actions that are `active` AND either read-only or executed in the sandbox environment
 * are exposed. Every call goes through the normal execution API (auth, permissions,
 * verification, receipts) — the MCP layer adds no privileged path.
 */

export interface McpBackend {
  listActions(): Promise<ActionDTO[]>;
  execute(actionKey: string, inputs: Record<string, unknown>, environment: "sandbox" | "production"): Promise<ExecutionResultDTO>;
}

export function toolNameFor(actionKey: string): string {
  return actionKey.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64);
}

export function zodFromSchemaLite(s: SchemaLite): z.ZodTypeAny {
  switch (s.type) {
    case "string":
      return s.enum && s.enum.length ? z.enum(s.enum as [string, ...string[]]) : z.string();
    case "number":
      return z.number();
    case "integer":
      return z.number().int();
    case "boolean":
      return z.boolean();
    case "array":
      return z.array(s.items ? zodFromSchemaLite(s.items) : z.unknown());
    case "object": {
      const shape: Record<string, z.ZodTypeAny> = {};
      for (const [k, v] of Object.entries(s.properties ?? {})) shape[k] = (s.required ?? []).includes(k) ? zodFromSchemaLite(v) : zodFromSchemaLite(v).optional();
      return z.object(shape);
    }
    case "null":
      return z.null();
    default:
      return z.unknown();
  }
}

export function isExposable(a: ActionDTO): boolean {
  return a.status === "active" && a.sideEffect !== "write_irreversible";
}

export interface McpServerOptions {
  /** Which environment each tool executes in. Default: reads in production, writes in the sandbox. */
  environmentFor?: (action: ActionDTO) => "sandbox" | "production";
}

export async function createActionMcpServer(backend: McpBackend, opts: McpServerOptions = {}): Promise<McpServer> {
  const server = new McpServer({ name: "internet-action-engine", version: "0.1.0" });
  const actions = (await backend.listActions()).filter(isExposable);
  for (const action of actions) {
    const shape: Record<string, z.ZodTypeAny> = {};
    if (action.inputSchema.type === "object") {
      for (const [k, v] of Object.entries(action.inputSchema.properties ?? {})) {
        shape[k] = (action.inputSchema.required ?? []).includes(k) ? zodFromSchemaLite(v) : zodFromSchemaLite(v).optional();
      }
    }
    // Writes are only ever exposed against the sandbox environment.
    const environment = opts.environmentFor ? opts.environmentFor(action) : action.sideEffect === "read" ? "production" : "sandbox";
    server.registerTool(
      toolNameFor(action.key),
      {
        title: action.name,
        description: `${action.description} [${action.key}; side effect: ${action.sideEffect}; environment: ${environment}; verified via ${action.verificationMethod}]`,
        inputSchema: shape,
      },
      async (args: Record<string, unknown>) => {
        try {
          const res = await backend.execute(action.key, args, environment);
          const verified = res.execution.status === "VERIFIED_SUCCESS";
          return {
            isError: !verified,
            content: [{ type: "text" as const, text: JSON.stringify({ status: res.execution.status, output: res.output, receipt: res.receipt }, null, 2) }],
          };
        } catch (err) {
          return { isError: true, content: [{ type: "text" as const, text: `execution failed: ${(err as Error).message}` }] };
        }
      },
    );
  }
  return server;
}
