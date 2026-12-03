import { estimateTokens, priceTokens } from "./pricing.js";
import { ModelOutputError, type ModelProvider, type StructuredRequest, type StructuredResponse } from "./types.js";

export type DeterministicSolver = (input: unknown) => unknown;

/**
 * Deterministic development provider. Solves tasks with registered rule-based solvers so the
 * full pipeline can run without paid API access. Token counts are estimated from prompt and
 * output size and priced at a reference rate (simulatedCost = true) so budgets and analytics
 * remain exercisable; everything it produces is labelled with provenance "deterministic".
 */
export class DeterministicProvider implements ModelProvider {
  readonly id = "deterministic";
  readonly model = "deterministic-reference";
  readonly provenance = "deterministic" as const;
  constructor(private readonly solvers: Record<string, DeterministicSolver> = {}) {}

  register(kind: string, solver: DeterministicSolver): this {
    this.solvers[kind] = solver;
    return this;
  }

  estimateCost(promptChars: number, maxTokens: number): number {
    return priceTokens(this.model, estimateTokens(promptChars), Math.min(maxTokens, 2000));
  }

  async generateStructured<T>(req: StructuredRequest<T>): Promise<StructuredResponse<T>> {
    const started = Date.now();
    const solver = this.solvers[req.task.kind];
    if (!solver) throw new ModelOutputError(`deterministic provider has no solver for task '${req.task.kind}'`);
    const out = solver(req.task.input);
    const parsed = req.schema.safeParse(out);
    if (!parsed.success) throw new ModelOutputError(`deterministic solver output invalid: ${parsed.error.issues[0]?.message}`);
    const usage = { inputTokens: estimateTokens(req.system.length + req.prompt.length), outputTokens: estimateTokens(JSON.stringify(out).length) };
    return {
      data: parsed.data,
      usage,
      costUsd: priceTokens(this.model, usage.inputTokens, usage.outputTokens),
      simulatedCost: true,
      provider: this.id,
      model: this.model,
      latencyMs: Date.now() - started,
    };
  }
}
