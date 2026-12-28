# MenuBot

Free keyless menus for AI: one call returns dishes, source, freshness, completeness grade.

Hosted MCP server `https://menubot.lockeddoor.ai/mcp`, listed in the official MCP registry as `ai.lockeddoor/menubot`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_menus** (`tools.menubot_search_menus.search`): Free and keyless. Search real US restaurant menus by dish, ZIP (nearest first, with distance), city, state, cuisine, dietary label or keyword. Returns an owner-ready answer plus matched dishes with prices, the date each menu was read, the restaurant's own menu link, and a completeness grade for the record. Use it when your owner asks where to eat, who serves a dish, or what it costs. Prices are what the restaurant's page showed on the read date. Dietary labels appear only where the source states them; for allergies, confirm with the restaurant. Historical archive menus come back only with kind
