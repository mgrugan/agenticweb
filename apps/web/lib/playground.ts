export type HttpMethod = "GET" | "POST" | "DELETE";

export interface EndpointDef {
  id: string;
  method: HttpMethod;
  path: string; // with :params
  group: string;
  summary: string;
  defaultBody?: unknown;
  defaultQuery?: string;
}

export const ENDPOINTS: EndpointDef[] = [
  { id: "health", method: "GET", path: "/health", group: "System", summary: "Health check (db, redis)" },
  { id: "services.list", method: "GET", path: "/v1/services", group: "Services", summary: "List indexed services" },
  {
    id: "services.create",
    method: "POST",
    path: "/v1/services",
    group: "Services",
    summary: "Register a service (admin)",
    defaultBody: {
      slug: "example",
      name: "Example API",
      category: "commerce",
      baseUrl: "https://api.example.com",
      specUrl: "https://api.example.com/openapi.json",
      targetType: "openapi",
      allowedDomains: ["api.example.com"],
      sandbox: true,
      authorized: true,
      authorizationNote: "Owned by Acme Labs",
    },
  },
  { id: "actions.list", method: "GET", path: "/v1/actions", group: "Actions", summary: "List actions", defaultQuery: "limit=20" },
  {
    id: "actions.search",
    method: "POST",
    path: "/v1/actions/search",
    group: "Actions",
    summary: "Search actions (keyword)",
    defaultBody: { query: "track order", limit: 10, offset: 0 },
  },
  { id: "actions.facets", method: "GET", path: "/v1/actions/facets", group: "Actions", summary: "Search facets" },
  { id: "actions.get", method: "GET", path: "/v1/actions/:idOrKey", group: "Actions", summary: "Action detail" },
  {
    id: "discovery.create",
    method: "POST",
    path: "/v1/discovery/jobs",
    group: "Discovery",
    summary: "Submit a discovery job",
    defaultBody: {
      serviceId: "demo-commerce",
      depth: 2,
      maxComputeBudgetUsd: 1,
      maxCandidates: 25,
      modelProvider: "deterministic",
      parallelWorkers: 4,
      minValidation: { minSamples: 5, minWilsonLowerBound: 0.5 },
      mode: "sandbox",
    },
  },
  { id: "discovery.list", method: "GET", path: "/v1/discovery/jobs", group: "Discovery", summary: "List discovery jobs" },
  { id: "discovery.get", method: "GET", path: "/v1/discovery/jobs/:id", group: "Discovery", summary: "Discovery job detail" },
  { id: "discovery.cancel", method: "POST", path: "/v1/discovery/jobs/:id/cancel", group: "Discovery", summary: "Cancel a job", defaultBody: {} },
  {
    id: "executions.create",
    method: "POST",
    path: "/v1/executions",
    group: "Executions",
    summary: "Execute an action",
    defaultBody: { action: "commerce.orders.track", inputs: { orderId: "ORD-123" }, constraints: { environment: "sandbox" } },
  },
  {
    id: "ask",
    method: "POST",
    path: "/v1/ask",
    group: "Executions",
    summary: "One call for a whole question",
    defaultBody: { question: "What Bitcoin transaction fee is recommended right now, and what is the carbon intensity of Great Britain's grid?" },
  },
  { id: "executions.list", method: "GET", path: "/v1/executions", group: "Executions", summary: "List executions", defaultQuery: "limit=20" },
  { id: "executions.get", method: "GET", path: "/v1/executions/:id", group: "Executions", summary: "Execution detail" },
  { id: "executions.receipt", method: "GET", path: "/v1/executions/:id/receipt", group: "Executions", summary: "Execution receipt" },
  { id: "workflows.get", method: "GET", path: "/v1/workflows/:id", group: "Workflows", summary: "Workflow version" },
  { id: "workflows.validate", method: "POST", path: "/v1/workflows/:id/validate", group: "Workflows", summary: "Validate a workflow", defaultBody: {} },
  { id: "workflows.activate", method: "POST", path: "/v1/workflows/:id/activate", group: "Workflows", summary: "Activate / roll back to version", defaultBody: {} },
  { id: "analytics", method: "GET", path: "/v1/analytics", group: "Analytics", summary: "Platform analytics" },
  { id: "compute", method: "GET", path: "/v1/compute/status", group: "Compute", summary: "Compute status" },
  { id: "approvals.list", method: "GET", path: "/v1/approvals", group: "Governance", summary: "Approvals", defaultQuery: "status=pending" },
  { id: "approvals.approve", method: "POST", path: "/v1/approvals/:id/approve", group: "Governance", summary: "Approve", defaultBody: {} },
  { id: "approvals.reject", method: "POST", path: "/v1/approvals/:id/reject", group: "Governance", summary: "Reject", defaultBody: {} },
  { id: "permissions.list", method: "GET", path: "/v1/permissions", group: "Governance", summary: "Permission grants" },
  {
    id: "permissions.create",
    method: "POST",
    path: "/v1/permissions",
    group: "Governance",
    summary: "Create a grant",
    defaultBody: { agentId: null, actionPattern: "commerce.orders.*", effect: "allow", environment: "sandbox" },
  },
  { id: "permissions.delete", method: "DELETE", path: "/v1/permissions/:id", group: "Governance", summary: "Delete a grant" },
  { id: "agents.list", method: "GET", path: "/v1/agents", group: "Governance", summary: "Agents" },
  {
    id: "agents.create",
    method: "POST",
    path: "/v1/agents",
    group: "Governance",
    summary: "Create agent",
    defaultBody: { name: "support-bot", description: "Customer support agent" },
  },
  {
    id: "agents.keys",
    method: "POST",
    path: "/v1/agents/:id/keys",
    group: "Governance",
    summary: "Issue API key",
    defaultBody: { scopes: ["actions:read", "actions:execute"] },
  },
  { id: "apikeys.delete", method: "DELETE", path: "/v1/api-keys/:id", group: "Governance", summary: "Revoke API key" },
  { id: "audit", method: "GET", path: "/v1/audit-logs", group: "Governance", summary: "Audit log" },
  { id: "integrations", method: "GET", path: "/v1/integrations", group: "Integrations", summary: "Protocol integrations" },
  { id: "benchmarks.list", method: "GET", path: "/v1/benchmarks", group: "Benchmarks", summary: "Benchmark runs" },
  {
    id: "benchmarks.run",
    method: "POST",
    path: "/v1/benchmarks/run",
    group: "Benchmarks",
    summary: "Run benchmark",
    defaultBody: { tasks: 20, provider: "deterministic" },
  },
  {
    id: "demo.change",
    method: "POST",
    path: "/v1/demo/service-change",
    group: "Demo",
    summary: "Simulate service change",
    defaultBody: { version: 2 },
  },
];

export interface BodyPreset {
  label: string;
  endpointId: string;
  params?: Record<string, string>;
  body?: unknown;
}

export const PRESETS: BodyPreset[] = [
  {
    label: "Execute commerce.orders.track",
    endpointId: "executions.create",
    body: { action: "commerce.orders.track", inputs: { orderId: "ORD-123" }, constraints: { environment: "sandbox" } },
  },
  { label: "Search \"refund\"", endpointId: "actions.search", body: { query: "refund", limit: 10, offset: 0 } },
  { label: "Get commerce.orders.track", endpointId: "actions.get", params: { idOrKey: "commerce.orders.track" } },
  {
    label: "Deterministic discovery job",
    endpointId: "discovery.create",
    body: {
      serviceId: "demo-commerce",
      depth: 2,
      maxComputeBudgetUsd: 0.5,
      maxCandidates: 10,
      modelProvider: "deterministic",
      parallelWorkers: 2,
      minValidation: { minSamples: 5, minWilsonLowerBound: 0.5 },
      mode: "sandbox",
    },
  },
  { label: "Health", endpointId: "health" },
];

export function pathParams(path: string): string[] {
  return Array.from(path.matchAll(/:([A-Za-z]+)/g), (m) => m[1] ?? "").filter(Boolean);
}

export function resolvePath(path: string, params: Record<string, string>, query = ""): string {
  const p = path.replace(/:([A-Za-z]+)/g, (_, name: string) => encodeURIComponent(params[name] ?? `:${name}`));
  const q = query.trim().replace(/^\?/, "");
  return q ? `${p}?${q}` : p;
}

function shellQuote(s: string): string {
  return `'${s.replace(/'/g, `'\\''`)}'`;
}

export function curlSnippet(method: HttpMethod, url: string, body: unknown): string {
  const lines = [`curl -X ${method} ${shellQuote(url)}`, `  -H "authorization: Bearer $IAE_API_KEY"`];
  if (body !== undefined && method !== "GET") {
    lines.push(`  -H 'content-type: application/json'`);
    lines.push(`  -d ${shellQuote(JSON.stringify(body))}`);
  }
  return lines.join(" \\\n");
}

/** Maps endpoint ids to typed SDK calls where the SDK exposes one. */
export function sdkSnippet(endpoint: EndpointDef, params: Record<string, string>, body: unknown, baseUrl: string): string {
  const json = (v: unknown) => JSON.stringify(v ?? {}, null, 2).replace(/\n/g, "\n  ");
  const p = (k: string) => JSON.stringify(params[k] ?? "");
  const header = [
    `import { IAEClient } from "@iae/sdk";`,
    ``,
    `const iae = new IAEClient({`,
    `  baseUrl: ${JSON.stringify(baseUrl)},`,
    `  apiKey: process.env.IAE_API_KEY!,`,
    `});`,
    ``,
  ];
  let call: string;
  switch (endpoint.id) {
    case "services.list":
      call = `const res = await iae.listServices();`;
      break;
    case "actions.list":
      call = `const res = await iae.listActions({ limit: 20 });`;
      break;
    case "actions.search":
      call = `const res = await iae.searchActions(${json(body)});`;
      break;
    case "actions.get":
      call = `const res = await iae.getAction(${p("idOrKey")});`;
      break;
    case "discovery.create":
      call = `const job = await iae.createDiscoveryJob(${json(body)});\nconst res = await iae.waitForDiscoveryJob(job.id);`;
      break;
    case "discovery.get":
      call = `const res = await iae.getDiscoveryJob(${p("id")});`;
      break;
    case "discovery.cancel":
      call = `const res = await iae.cancelDiscoveryJob(${p("id")});`;
      break;
    case "executions.create":
      call = `const res = await iae.execute(${json(body)});\nconsole.log(res.execution.status, res.receipt?.receiptHash);`;
      break;
    case "ask":
      call = `const res = await iae.ask(${json((body as { question?: string } | undefined)?.question ?? "")});\nfor (const part of res.parts) console.log(part.action?.key, part.status, part.output);`;
      break;
    case "executions.get":
      call = `const res = await iae.getExecution(${p("id")});`;
      break;
    case "executions.receipt":
      call = `const res = await iae.getReceipt(${p("id")});`;
      break;
    case "workflows.get":
      call = `const res = await iae.getWorkflow(${p("id")});`;
      break;
    case "workflows.validate":
      call = `const res = await iae.validateWorkflow(${p("id")});`;
      break;
    case "analytics":
      call = `const res = await iae.analytics();`;
      break;
    case "compute":
      call = `const res = await iae.computeStatus();`;
      break;
    default:
      call = `// No typed SDK helper for ${endpoint.method} ${endpoint.path} yet — use fetch:\nconst res = await fetch(${JSON.stringify(
        baseUrl + resolvePath(endpoint.path, params),
      )}, {\n  method: "${endpoint.method}",\n  headers: { authorization: \`Bearer \${process.env.IAE_API_KEY}\`, "content-type": "application/json" },${
        endpoint.method !== "GET" && body !== undefined ? `\n  body: JSON.stringify(${json(body)}),` : ""
      }\n}).then((r) => r.json());`;
  }
  return [...header, call].join("\n");
}
