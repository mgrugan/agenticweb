# botdirectory.ai

Search, browse, sync, and submit ready-to-use AI agent prompts on botdirectory.ai.

Hosted MCP server `https://api.botdirectory.ai/mcp`, listed in the official MCP registry as `ai.botdirectory/botdirectory`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_bots** (`search.botdirectory_search_bots.search`): Search and filter ready-to-use AI agent prompts on botdirectory.ai by keyword, category, or integration. Returns matching bot summaries and detail URLs (optionally including full prompt text).
- **list_categories** (`search.botdirectory_list_categories.get`): List all bot categories and top integrations with listing counts from botdirectory.ai so you know valid filter values before searching.
- **get_updates** (`search.botdirectory_get_updates.get`): Fetch newly added bots from botdirectory.ai for recurring discovery or append-safe cursor synchronization. Start with cursor="start" to sync forward, or omit cursor to get the latest bots.
