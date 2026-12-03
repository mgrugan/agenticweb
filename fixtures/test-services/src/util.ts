import type { FastifyReply, FastifyRequest } from "fastify";

/** Seeded PRNG so every run produces identical fixture data. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick<T>(rnd: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rnd() * arr.length)]!;
}

export function providerError(reply: FastifyReply, status: number, code: string, message: string) {
  return reply.code(status).send({ error: { code, message } });
}

export interface FaultConfig {
  /** Every Nth request to the service fails with 503 (0 = disabled). Deterministic. */
  failEvery: number;
  counter: number;
  /** Added latency in ms. */
  latencyMs: number;
}

export interface ServiceContext {
  baseUrl: string;
  sandboxKey: string;
  faults: Record<string, FaultConfig>;
}

export function authorize(ctx: ServiceContext, req: FastifyRequest, reply: FastifyReply): boolean {
  if (req.headers["x-sandbox-key"] !== ctx.sandboxKey) {
    void providerError(reply, 401, "UNAUTHORIZED", "missing or invalid x-sandbox-key");
    return false;
  }
  return true;
}

export async function applyFaults(ctx: ServiceContext, service: string, reply: FastifyReply): Promise<boolean> {
  const f = ctx.faults[service];
  if (!f) return false;
  if (f.latencyMs > 0) await new Promise((r) => setTimeout(r, f.latencyMs));
  if (f.failEvery > 0) {
    f.counter++;
    if (f.counter % f.failEvery === 0) {
      void reply.code(503).send({ error: { code: "TEMPORARILY_UNAVAILABLE", message: "injected transient fault" } });
      return true;
    }
  }
  return false;
}

export const security = {
  components: { securitySchemes: { sandboxKey: { type: "apiKey", in: "header", name: "x-sandbox-key" } } },
  security: [{ sandboxKey: [] }],
};

export const errorResponse = {
  description: "Provider error",
  content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
};

export const errorSchema = {
  type: "object",
  required: ["error"],
  properties: { error: { type: "object", required: ["code", "message"], properties: { code: { type: "string" }, message: { type: "string" } } } },
};
