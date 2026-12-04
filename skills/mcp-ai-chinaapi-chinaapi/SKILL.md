# ChinaAPI

Read-only ChinaAPI model catalogue, price snapshot, cost estimates and request recipes.

Hosted MCP server `https://api.chinaapi.ai/mcp`, listed in the official MCP registry as `ai.chinaapi/chinaapi`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List ChinaAPI models** (`shopping.chinaapi_chinaapi_list_models.get`): List the models ChinaAPI serves, optionally filtered by capability, task, maker or a model-ID substring. Each entry has the exact model ID, maker, capabilities and tasks, context window, headline Standard prices (and Paid prices where they are lower) and the model's ChinaAPI page. Sorted by maker, then model ID; page with cursor. Use chinaapi_get_model for one model's endpoints, full prices and limits.
