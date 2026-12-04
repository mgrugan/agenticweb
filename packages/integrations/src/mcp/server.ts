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
  /** Ranked search over the library. Falls back to filtering listActions() when absent. */
  searchActions?(query: string, limit: number): Promise<ActionDTO[]>;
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
  /**
   * How many actions are also registered as their own tool (default 50). The library has thousands of actions;
   * listing them all would flood the agent's context, so the rest are reached through find_actions and run_action.
   */
  maxDirectTools?: number;
}

export async function createActionMcpServer(backend: McpBackend, opts: McpServerOptions = {}): Promise<McpServer> {
  const server = new McpServer({ name: "internet-action-engine", version: "0.1.0" });
  const actions = (await backend.listActions()).filter(isExposable);
  for (const action of actions.slice(0, opts.maxDirectTools ?? 50)) {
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

  // Two library-wide tools, so an agent can find and run any action without loading every tool up front.
  const byKey = new Map(actions.map((a) => [a.key, a]));
  const envFor = (a: ActionDTO) => (opts.environmentFor ? opts.environmentFor(a) : a.sideEffect === "read" ? "production" : "sandbox");
  server.registerTool(
    "find_actions",
    {
      title: "Find actions",
      description: "Search every tested action on the web by what you want to do (e.g. 'weather forecast', 'train times', 'define a word'). Returns action keys with their inputs; run one with run_action.",
      inputSchema: { query: z.string().describe("What you want to do, in plain words"), limit: z.number().int().min(1).max(25).optional() },
    },
    async ({ query, limit }: { query: string; limit?: number }) => {
      const n = limit ?? 10;
      const words = query.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
      const ranked = backend.searchActions ? (await backend.searchActions(query, n).catch(() => [])).filter(isExposable) : [];
      const found = ranked.length
        ? ranked
        : actions
            .map((a) => ({ a, score: words.filter((w) => `${a.key} ${a.name} ${a.description}`.toLowerCase().includes(w)).length }))
            .filter((x) => x.score > 0)
            .sort((x, y) => y.score - x.score)
            .slice(0, n)
            .map((x) => x.a);
      const out = found.map((a) => ({ key: a.key, tool: toolNameFor(a.key), name: a.name, description: a.description.slice(0, 300), inputs: a.inputSchema }));
      return { content: [{ type: "text" as const, text: out.length ? JSON.stringify(out, null, 2) : "No matching actions. Try other words." }] };
    },
  );
  server.registerTool(
    "run_action",
    {
      title: "Run an action",
      description: "Run any action by its key (from find_actions) with its inputs. Returns the verified result and a receipt.",
      inputSchema: { key: z.string().describe("Action key, e.g. travel.met_norway_weather_forecast.get"), inputs: z.record(z.unknown()).optional() },
    },
    async ({ key, inputs }: { key: string; inputs?: Record<string, unknown> }) => {
      const action = byKey.get(key) ?? (backend.searchActions ? (await backend.searchActions(key, 5)).find((a) => a.key === key && isExposable(a)) : undefined);
      if (!action) return { isError: true, content: [{ type: "text" as const, text: `unknown action "${key}". Use find_actions to look it up.` }] };
      try {
        const res = await backend.execute(action.key, inputs ?? {}, envFor(action));
        return {
          isError: res.execution.status !== "VERIFIED_SUCCESS",
          content: [{ type: "text" as const, text: JSON.stringify({ status: res.execution.status, output: res.output, receipt: res.receipt }, null, 2) }],
        };
      } catch (err) {
        return { isError: true, content: [{ type: "text" as const, text: `execution failed: ${(err as Error).message}` }] };
      }
    },
  );
  return server;
}
