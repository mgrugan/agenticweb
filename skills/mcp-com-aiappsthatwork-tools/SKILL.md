# AI Apps That Work free tools

Real cost per AI result, LLM prices, switch costs, shutdown dates, A/B test sizes and judge checks.

Hosted MCP server `https://aiappsthatwork.com/mcp`, listed in the official MCP registry as `com.aiappsthatwork/tools`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AI model prices** (`tools.tools_model_prices.get`): Looks up list prices for LLMs (USD per million input, output and cached input tokens, and context size), image models (USD per image by quality and size) and video models (USD per second by resolution), with each price's source page, the date prices were checked and any announced API shutdown.
- **AI model shutdown dates** (`tools.tools_model_shutdowns.get`): Lists announced API shutdown dates for AI models from OpenAI, Anthropic, Google and other providers, with days left, the suggested replacement, the source page, and links to a cost comparison and a side-by-side test of the replacement where this site has them.
- **Judge prompt builder** (`tools.tools_build_judge_prompt.get`): Builds a pass/fail LLM-as-a-judge prompt for one kind of AI step (make, answer, transform, extract, judge, find, predict, plan, act or learn). Returns the prompt with {{input}} and {{result}} placeholders, numbered pass conditions (the block's starter conditions unless you send your own), up to 3 pass and 3 fail examples interleaved, and a JSON or XML answer format.
- **AI launch checklist** (`tools.tools_launch_checklist.get`): The 20 AI-specific launch checks for an AI app (spending caps, rate limits, server-side keys, credit charging, version tags, records of which results worked first time, real cost per result, switching models safely). Returns the checks not yet done, each with why it matters and a request for a coding agent, plus one combined request.
