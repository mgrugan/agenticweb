/**
 * The live test's measurements, kept so the comparison on the main page can be built from them.
 * A pair is the same question answered both ways by the same model: with Tesseract, and on its own
 * with web search. Until a pair has been measured since the server started, a recorded one is used.
 */
export type Pair = {
  model: string;
  prompt: string;
  /** When the later of the two runs finished. */
  at: string;
  alone: { inputTokens: number; outputTokens: number; searches: number; ms: number };
  tesseract: { inputTokens: number; outputTokens: number; ms: number };
};

type Run = { side: "tesseract" | "claude"; prompt: string; model: string; inputTokens: number; outputTokens: number; ms: number; searches?: number; at: string };

const runs = new Map<string, Run>();

export function recordRun(run: Run): void {
  runs.set(`${run.prompt}:${run.side}`, run);
}

/** The question the main page's figures are based on: a single live figure from one website. */
export const REFERENCE_PROMPT = "btcfee";

/** A real pair measured on the live site, used until this server has measured its own. */
export const RECORDED_PAIR: Pair = {
  model: "claude-fable-5-2",
  prompt: REFERENCE_PROMPT,
  at: "2026-12-09T21:20:00.000Z",
  alone: { inputTokens: 23_682, outputTokens: 1_171, searches: 3, ms: 17_199 },
  tesseract: { inputTokens: 2_224, outputTokens: 148, ms: 16_180 },
};

/** The newest measured pair for the reference question, if both sides ran on the same model. */
export function measuredPair(): { pair: Pair; live: boolean } {
  const t = runs.get(`${REFERENCE_PROMPT}:tesseract`);
  const c = runs.get(`${REFERENCE_PROMPT}:claude`);
  if (!t || !c || t.model !== c.model) return { pair: RECORDED_PAIR, live: false };
  return {
    live: true,
    pair: {
      model: c.model,
      prompt: REFERENCE_PROMPT,
      at: t.at > c.at ? t.at : c.at,
      alone: { inputTokens: c.inputTokens, outputTokens: c.outputTokens, searches: c.searches ?? 1, ms: c.ms },
      tesseract: { inputTokens: t.inputTokens, outputTokens: t.outputTokens, ms: t.ms },
    },
  };
}
