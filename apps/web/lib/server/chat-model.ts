import Anthropic from "@anthropic-ai/sdk";
import { INTENT_SCHEMA, readConfig, type ModelCall } from "./chat";

let client: Anthropic | undefined;

/** One structured-output call. No tools, low effort, short output. The key stays on the server. */
export const anthropicCall: ModelCall = async ({ system, user, maxTokens, signal }) => {
  client ??= new Anthropic({ maxRetries: 1 });
  const model = readConfig().model;
  const res = await client.messages.create(
    {
      model,
      max_tokens: maxTokens,
      system,
      messages: [{ role: "user", content: user }],
      output_config: { effort: "low", format: { type: "json_schema", schema: INTENT_SCHEMA as unknown as Record<string, unknown> } },
    },
    { signal },
  );
  const inputTokens = res.usage.input_tokens;
  const outputTokens = res.usage.output_tokens;
  if (res.stop_reason === "refusal") return { json: { type: "blocked", query: "", reply: "" }, inputTokens, outputTokens, model };
  if (res.stop_reason === "max_tokens") throw new Error("truncated");
  const text = res.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
  return { json: JSON.parse(text), inputTokens, outputTokens, model };
};
