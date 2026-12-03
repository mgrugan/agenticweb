import { AnthropicProvider } from "./anthropic.js";
import { DeterministicProvider, type DeterministicSolver } from "./deterministic.js";
import type { ModelProvider } from "./types.js";

export * from "./types.js";
export * from "./pricing.js";
export { AnthropicProvider } from "./anthropic.js";
export { DeterministicProvider, type DeterministicSolver } from "./deterministic.js";

export interface ProviderConfig {
  provider: "deterministic" | "anthropic";
  model?: string;
  solvers?: Record<string, DeterministicSolver>;
}

/** Factory: select a provider by configuration. Credentials come from the environment only. */
export function createModelProvider(cfg: ProviderConfig): ModelProvider {
  if (cfg.provider === "anthropic") {
    if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
      throw new Error("Anthropic provider selected but ANTHROPIC_API_KEY is not configured");
    }
    return new AnthropicProvider(cfg.model ? { model: cfg.model } : {});
  }
  return new DeterministicProvider(cfg.solvers ?? {});
}

/** Wraps a provider and accumulates usage — used for per-job token and cost accounting. */
export class UsageMeter implements ModelProvider {
  calls = 0;
  inputTokens = 0;
  outputTokens = 0;
  costUsd = 0;
  constructor(
    private readonly inner: ModelProvider,
    private readonly onUsage?: (u: { purpose: string; inputTokens: number; outputTokens: number; costUsd: number; model: string; provider: string }) => void | Promise<void>,
  ) {}
  get id() {
    return this.inner.id;
  }
  get model() {
    return this.inner.model;
  }
  get provenance() {
    return this.inner.provenance;
  }
  estimateCost(c: number, m: number) {
    return this.inner.estimateCost(c, m);
  }
  async generateStructured<T>(req: Parameters<ModelProvider["generateStructured"]>[0] & { schema: import("zod").ZodType<T> }) {
    const res = await this.inner.generateStructured(req);
    this.calls++;
    this.inputTokens += res.usage.inputTokens;
    this.outputTokens += res.usage.outputTokens;
    this.costUsd += res.costUsd;
    await this.onUsage?.({ purpose: req.purpose, inputTokens: res.usage.inputTokens, outputTokens: res.usage.outputTokens, costUsd: res.costUsd, model: res.model, provider: res.provider });
    return res;
  }
}
