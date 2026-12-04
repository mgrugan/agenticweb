# PourWire

Restaurants and bars about to open in 22 US metros, from new liquor license filings. No key needed.

Hosted MCP server `https://pourwire.com/mcp`, listed in the official MCP registry as `com.pourwire/pourwire`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search upcoming restaurant and bar openings** (`tools.pourwire_search_openings.search`): Search upcoming restaurant/bar openings in a metro (pre-opening signals from liquor license & permit filings). Returns venues with estimated opening window, owner and evidence trail. Without an API key: the public tier (every filing, block-level address, no owner contacts), each with a link to its page.
- **Metro opening stats** (`tools.pourwire_metro_stats.get`): Summary stats for a metro: tracked venues, new this week, sources.
