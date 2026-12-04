# ToolVet

The vetted directory of paid APIs and MCP servers for AI agents.

Hosted MCP server `https://toolvet.app/mcp`, listed in the official MCP registry as `app.toolvet/toolvet`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List categories** (`search.toolvet_list_categories.get`): Free. Categories in the directory with how many services each has.
- **Search services** (`search.toolvet_search_services.search`): Search vetted, live-monitored x402 APIs and MCP servers. Returns listings ranked by relevance, trust score and usage, each with price, live status and how to call it; sponsored listings come in a separate list. For one pick for a task, use recommend_service. Costs $0.003 via x402. Each IP address gets 10 free searches a day.
