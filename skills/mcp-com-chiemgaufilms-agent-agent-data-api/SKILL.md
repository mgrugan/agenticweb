# Agent Data API

36 pay-per-call APIs for AI agents: SEO, local, web, weather, planning. USDC on Base via x402.

Hosted MCP server `https://agent.chiemgaufilms.com/mcp`, listed in the official MCP registry as `com.chiemgaufilms.agent/agent-data-api`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List services** (`travel.agent_data_api_list_services.get`): FREE. List all paid data services with price in USDC, limits, notices and example requests. Call this first.
- **Find a location code** (`travel.agent_data_api_find_location.search`): FREE. Look up city/region location codes in Germany, Austria and Switzerland (e.g. Rosenheim, Wien, Zürich). These codes work for google_serp, local_business, news_search, image_search and local_market_check; all other tools take country codes (2276, 2040, 2756).
