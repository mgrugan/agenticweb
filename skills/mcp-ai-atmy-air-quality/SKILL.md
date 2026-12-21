# Atmy air quality

PM2.5 of 300+ cities: now, history, forecast, rankings; 12 000 sensors with a quality rating.

Hosted MCP server `https://api.atmy.ai/mcp`, listed in the official MCP registry as `ai.atmy/air-quality`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cities** (`travel.air_quality_search_cities.search`): Find the cities with an Atmy air-quality summary by name (any language) or country. Returns slugs to pass to the other tools. Example arguments: {"query":"Krasnoyarsk"}.
