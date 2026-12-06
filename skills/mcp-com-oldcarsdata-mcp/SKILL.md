# Old Cars Data

Collector-car auction history, live listings, bid trails, and market statistics for AI agents.

Hosted MCP server `https://api.oldcarsdata.com/mcp`, listed in the official MCP registry as `com.oldcarsdata/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_makes** (`data.mcp_list_makes.get`): List available vehicle makes before searching auctions or classifieds. No login or metered request required.
- **search_auctions** (`data.mcp_search_auctions.search`): Search collector-car auction results and source links. Without login, returns up to five recent sold results using make/model filters. Sign in for full listing details, advanced filters, and pagination. Authenticated searches return completed auctions by default; status=coming soon opts into upcoming listings. Use pagination=cursor for sequential exports. Prices follow each source's premium convention.
