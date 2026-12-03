import type { z } from "zod";

export interface ModelUsage {
  inputTokens: number;
  outputTokens: number;
}

export interface StructuredRequest<T> {
  /** What the call is for (recorded in compute usage). */
  purpose: string;
  /** Deterministic task descriptor: used by the deterministic provider instead of the prompt. */
  task: { kind: string; input: unknown };
  system: string;
  prompt: string;
  schema: z.ZodType<T>;
  maxTokens?: number;
  signal?: AbortSignal;
}

export interface StructuredResponse<T> {
  data: T;
  usage: ModelUsage;
  costUsd: number;
  /** True when cost is a reference-price estimate rather than money actually spent. */
  simulatedCost: boolean;
  provider: string;
  model: string;
  latencyMs: number;
}

export interface ModelProvider {
  readonly id: string;
  readonly model: string;
  /** "live" for real inference, "deterministic" for the rule-based development provider. */
  readonly provenance: "live" | "deterministic";
  /** Rough pre-call cost estimate, used for budget reservation. */
  estimateCost(promptChars: number, maxTokens: number): number;
  generateStructured<T>(req: StructuredRequest<T>): Promise<StructuredResponse<T>>;
}

export class ModelOutputError extends Error {
  constructor(
    message: string,
    readonly raw?: string,
  ) {
    super(message);
    this.name = "ModelOutputError";
  }
}
