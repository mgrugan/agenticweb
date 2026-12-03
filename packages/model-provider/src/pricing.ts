/** USD per million tokens. Keep in sync with provider price lists; configurable via MODEL_PRICING_JSON. */
export const DEFAULT_PRICING: Record<string, { input: number; output: number }> = {
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-sonnet-5-5": { input: 2, output: 10 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5 },
  "claude-fable-5-2": { input: 8, output: 40 },
  /** Reference price used to express deterministic-provider work in comparable units. */
  "deterministic-reference": { input: 2, output: 10 },
};

export function loadPricing(): Record<string, { input: number; output: number }> {
  const raw = process.env.MODEL_PRICING_JSON;
  if (!raw) return DEFAULT_PRICING;
  try {
    return { ...DEFAULT_PRICING, ...(JSON.parse(raw) as Record<string, { input: number; output: number }>) };
  } catch {
    return DEFAULT_PRICING;
  }
}

export function priceTokens(model: string, inputTokens: number, outputTokens: number, pricing = loadPricing()): number {
  const p = pricing[model] ?? pricing["claude-opus-5-5"]!;
  return (inputTokens * p.input + outputTokens * p.output) / 1_000_000;
}

export function estimateTokens(chars: number): number {
  return Math.ceil(chars / 4);
}
