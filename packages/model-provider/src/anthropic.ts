import Anthropic from "@anthropic-ai/sdk";
import { zodToJsonSchema } from "zod-to-json-schema";
import { estimateTokens, priceTokens } from "./pricing.js";
import { ModelOutputError, type ModelProvider, type StructuredRequest, type StructuredResponse } from "./types.js";

export interface AnthropicProviderOptions {
  apiKey?: string;
  model?: string;
  effort?: "low" | "medium" | "high" | "xhigh" | "max";
  maxRetries?: number;
}

/**
 * Anthropic provider using structured outputs (`output_config.format` with a JSON schema).
 * Output is always re-validated with Zod; model text is data, never executed.
 */
export class AnthropicProvider implements ModelProvider {
  readonly id = "anthropic";
  readonly provenance = "live" as const;
  readonly model: string;
  private readonly client: Anthropic;
  private readonly effort: NonNullable<AnthropicProviderOptions["effort"]>;
  constructor(opts: AnthropicProviderOptions = {}) {
    this.model = opts.model ?? process.env.ANTHROPIC_MODEL ?? "claude-opus-5-5";
    this.effort = opts.effort ?? (process.env.ANTHROPIC_EFFORT as AnthropicProviderOptions["effort"]) ?? "medium";
    this.client = new Anthropic({ ...(opts.apiKey ? { apiKey: opts.apiKey } : {}), maxRetries: opts.maxRetries ?? 2 });
  }

  estimateCost(promptChars: number, maxTokens: number): number {
    return priceTokens(this.model, estimateTokens(promptChars), maxTokens);
  }

  async generateStructured<T>(req: StructuredRequest<T>): Promise<StructuredResponse<T>> {
    const started = Date.now();
    const schema = zodToJsonSchema(req.schema, { $refStrategy: "none", target: "jsonSchema7" }) as Record<string, unknown>;
    delete schema.$schema;
    const response = await this.client.messages.create(
      {
        model: this.model,
        max_tokens: req.maxTokens ?? 16_000,
        system: req.system,
        messages: [{ role: "user", content: req.prompt }],
        output_config: { effort: this.effort, format: { type: "json_schema", schema } },
      },
      req.signal ? { signal: req.signal } : undefined,
    );
    const usage = { inputTokens: response.usage.input_tokens, outputTokens: response.usage.output_tokens };
    const costUsd = priceTokens(this.model, usage.inputTokens, usage.outputTokens);
    if (response.stop_reason === "refusal") throw new ModelOutputError("model declined the request");
    if (response.stop_reason === "max_tokens") throw new ModelOutputError("model output truncated (max_tokens)");
    const text = response.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    let json: unknown;
    try {
      json = JSON.parse(text);
    } catch {
      throw new ModelOutputError("model returned invalid JSON", text.slice(0, 2000));
    }
    const parsed = req.schema.safeParse(json);
    if (!parsed.success) throw new ModelOutputError(`model output failed validation: ${parsed.error.issues[0]?.message ?? "invalid"}`, text.slice(0, 2000));
    return { data: parsed.data, usage, costUsd, simulatedCost: false, provider: this.id, model: this.model, latencyMs: Date.now() - started };
  }
}
