import type { FastifyInstance } from "fastify";
import { applyFaults, authorize, errorResponse, errorSchema, providerError, security, type ServiceContext } from "../util.js";

export interface DocumentsState {
  files: Map<string, { fileId: string; name: string; folder: string; mimeType: string; sizeBytes: number; modifiedAt: string; sharedWith: string[]; content: string }>;
}

export function createDocumentsState(): DocumentsState {
  const files: DocumentsState["files"] = new Map();
  const seed: Array<[string, string, string, number, string]> = [
    ["Q4 roadmap.md", "planning", "text/markdown", 8_421, "Roadmap for Q4: action registry, discovery workers, verification."],
    ["Board deck.pdf", "planning", "application/pdf", 1_204_331, "Board update deck."],
    ["Invoice 2026-11.pdf", "finance", "application/pdf", 88_120, "Invoice for November 2026."],
    ["Expense policy.md", "finance", "text/markdown", 4_200, "Expense policy: receipts required over $25."],
    ["Onboarding checklist.md", "people", "text/markdown", 3_010, "Laptop, accounts, security training."],
    ["Architecture notes.md", "engineering", "text/markdown", 15_880, "Workers are stateless; jobs are leased in Postgres."],
  ];
  seed.forEach(([name, folder, mimeType, sizeBytes, content], i) => {
    const fileId = `FILE-${String(i + 1).padStart(3, "0")}`;
    files.set(fileId, { fileId, name, folder, mimeType, sizeBytes, modifiedAt: new Date(Date.UTC(2026, 10, 10 + i)).toISOString(), sharedWith: [], content });
  });
  return { files };
}

const fileSchema = {
  type: "object",
  required: ["fileId", "name", "folder", "mimeType", "sizeBytes", "sharedWith"],
  properties: { fileId: { type: "string" }, name: { type: "string" }, folder: { type: "string" }, mimeType: { type: "string" }, sizeBytes: { type: "integer" }, modifiedAt: { type: "string" }, sharedWith: { type: "array", items: { type: "string" } } },
};

export function documentsSpec(ctx: ServiceContext) {
  return {
    openapi: "3.0.3",
    info: { title: "Demo Documents API", version: "1.0.0", description: "Deterministic sandbox document store." },
    servers: [{ url: `${ctx.baseUrl}/documents` }],
    ...security,
    paths: {
      "/files": {
        get: {
          operationId: "listFiles",
          summary: "List files",
          tags: ["files"],
          "x-action-key": "documents.files.list",
          parameters: [{ name: "folder", in: "query", required: false, schema: { type: "string" }, example: "planning" }],
          responses: { "200": { description: "Files", content: { "application/json": { schema: { type: "object", required: ["files"], properties: { files: { type: "array", items: fileSchema } } } } } } },
        },
      },
      "/files/{fileId}": {
        get: {
          operationId: "getFile",
          summary: "Get file metadata",
          tags: ["files"],
          "x-action-key": "documents.files.get",
          parameters: [{ name: "fileId", in: "path", required: true, schema: { type: "string" }, example: "FILE-001" }],
          responses: { "200": { description: "File", content: { "application/json": { schema: fileSchema } } }, "404": errorResponse },
        },
      },
      "/search": {
        get: {
          operationId: "searchFiles",
          summary: "Full-text search over files",
          tags: ["files"],
          "x-action-key": "documents.files.search",
          parameters: [{ name: "q", in: "query", required: true, schema: { type: "string" }, example: "policy" }],
          responses: { "200": { description: "Results", content: { "application/json": { schema: { type: "object", required: ["results"], properties: { results: { type: "array", items: fileSchema } } } } } } },
        },
      },
      "/files/{fileId}/share": {
        post: {
          operationId: "shareFile",
          summary: "Share a file with a user",
          tags: ["files"],
          "x-action-key": "documents.files.share",
          "x-side-effect": "write_reversible",
          "x-verify-with": { operationId: "getFile", arguments: { fileId: "$input.fileId" }, condition: "contains(followUp.body.sharedWith, $input.email)" },
          parameters: [{ name: "fileId", in: "path", required: true, schema: { type: "string" }, example: "FILE-001" }],
          requestBody: { required: true, content: { "application/json": { schema: { type: "object", required: ["email"], properties: { email: { type: "string" } } }, example: { email: "reviewer@example.test" } } } },
          responses: { "200": { description: "Shared", content: { "application/json": { schema: fileSchema } } }, "404": errorResponse },
        },
      },
    },
    components: { ...security.components, schemas: { Error: errorSchema } },
  };
}

export function registerDocuments(app: FastifyInstance, ctx: ServiceContext, getState: () => DocumentsState) {
  const strip = ({ content: _c, ...f }: DocumentsState["files"] extends Map<string, infer V> ? V : never) => f;
  app.register(
    async (r) => {
      r.get("/openapi.json", async () => documentsSpec(ctx));
      r.addHook("preHandler", async (req, reply) => {
        if (req.url.endsWith("/openapi.json")) return;
        if (!authorize(ctx, req, reply)) return reply;
        if (await applyFaults(ctx, "documents", reply)) return reply;
      });
      r.get<{ Querystring: { folder?: string } }>("/files", async (req) => ({ files: [...getState().files.values()].filter((f) => !req.query.folder || f.folder === req.query.folder).map(strip) }));
      r.get<{ Params: { fileId: string } }>("/files/:fileId", async (req, reply) => {
        const f = getState().files.get(req.params.fileId);
        return f ? strip(f) : providerError(reply, 404, "FILE_NOT_FOUND", "file not found");
      });
      r.get<{ Querystring: { q?: string } }>("/search", async (req) => {
        const q = (req.query.q ?? "").toLowerCase();
        return { results: [...getState().files.values()].filter((f) => f.name.toLowerCase().includes(q) || f.content.toLowerCase().includes(q)).map(strip) };
      });
      r.post<{ Params: { fileId: string }; Body: { email?: string } }>("/files/:fileId/share", async (req, reply) => {
        const f = getState().files.get(req.params.fileId);
        if (!f) return providerError(reply, 404, "FILE_NOT_FOUND", "file not found");
        const email = req.body?.email;
        if (!email || !email.includes("@")) return providerError(reply, 400, "INVALID_EMAIL", "a valid email is required");
        if (!f.sharedWith.includes(email)) f.sharedWith.push(email);
        return strip(f);
      });
    },
    { prefix: "/documents" },
  );
}
