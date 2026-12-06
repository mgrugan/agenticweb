# LLM Model ID Check

Check if an LLM model ID is current and find newer models (Anthropic, OpenAI, Google and more).

Hosted MCP server `https://opencurrent.ai/mcp/models`, listed in the official MCP registry as `ai.opencurrent/model-ids`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest models of a provider** (`search.model_ids_latest_models.get`): Newest models of a provider, optionally filtered by a word such as 'sonnet', 'mini' or 'flash'.
