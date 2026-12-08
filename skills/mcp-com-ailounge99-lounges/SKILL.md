# AILounge99 airport lounges

Airport lounge catalogue by terminal: hours, showers, airside or landside, stay limits.

Hosted MCP server `https://ailounge99.com/api/mcp`, listed in the official MCP registry as `com.ailounge99/lounges`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search airports and lounges** (`travel.lounges_search_catalog.search`): Find airports and lounges sold with AILounge99 passes by city, airport name, IATA code or lounge name. Returns each lounge with its pass tier, terminal and security side.
- **Pass prices and rules** (`travel.lounges_get_product_rules.get`): The four AILounge99 passes with prices in a currency, how many lounges each covers, and the rules (validity, refunds, transfers, one pass per person per visit).
