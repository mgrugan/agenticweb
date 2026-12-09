# Words in Context

Words-in-context vocabulary practice questions with distractor explanations.

Hosted MCP server `https://words-in-context.gumballtools.com/api/mcp`, listed in the official MCP registry as `com.gumballtools/words-in-context`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Draw practice questions** (`tools.words_in_context_draw_items.get`): Draw words-in-context vocabulary practice questions from a curated, human-written bank. Use this to quiz a learner, build a practice set, or check what a question of this type looks like. It is free, deterministic, and costs no inference. IMPORTANT: the response deliberately contains NO answer index and NO explanations. That is so you can present the questions without leaking the answers. Call `check_answer` with the item id and the chosen option to get the answer, why it fits, and why each distractor fails. Input: `count` (1-20, default 5) — an out-of-range count is REFUSED rather than clampe
