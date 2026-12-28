# NearBot

Free keyless local search: 925,244 US businesses, 68 trades, 1M+ AI visits, Fazier #1.

Hosted MCP server `https://nearbotai.com/mcp`, listed in the official MCP registry as `ai.lockeddoor/nearbot`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_trades** (`search.nearbot_list_trades.get`): Use when the user asks what kinds of local businesses/trades NearBot covers, or before find_provider if the trade is unclear (e.g. "can you find a locksmith / florist / tutor near me?"). Free/keyless, no arguments. Example arguments: {}. Read-only, keyless: accesses only public directory data, no auth, no writes. Results carry inline per-field provenance and a citable receipt.
