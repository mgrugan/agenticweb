# BookFromTo.com

Search live bus tickets, departure times, stops, schedules, and booking links in many languages.

Hosted MCP server `https://mcp.bookfromto.com/mcp`, listed in the official MCP registry as `com.bookfromto/bookfromto-mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search BookFromTo locations and carriers** (`search.bookfromto_mcp_search_locations.search`): Search cities (type=1), bus stops (type=2, MD5 id), airports (type=4), countries (type=7), or carriers (type=27) in BookFromTo.com to get place IDs and canonical URLs. Supports common city aliases (e.g. Kyiv) and 3-letter airport IATA codes (e.g. WAW, KRK, BER).
