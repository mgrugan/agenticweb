# com.giveradar/charity-registry

Search, verify and compare 7.9M+ nonprofits from official charity registries in 100+ countries.

Hosted MCP server `https://giveradar.com/mcp/`, listed in the official MCP registry as `com.giveradar/charity-registry`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Charities** (`search.charity_registry_search_charities.search`): Search the charity registry by free-text name. Returns up to `limit` matches, each with slug, name, country, city/state, foundation_type, integrity_score, and the canonical page URL. Use this BEFORE resources/read when the user names a charity but you don't know its slug. The match is case-insensitive substring on the charity's name.
