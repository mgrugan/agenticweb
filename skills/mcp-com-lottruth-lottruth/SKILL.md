# LotTruth

Lot facts from county, state and federal records, measured on the lot: sewer, hazards, slope.

Hosted MCP server `https://lottruth.com/mcp`, listed in the official MCP registry as `com.lottruth/lottruth`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search lots** (`tools.lottruth_search_lots.search`): List the lots LotTruth holds that match an address, a street or part of one, page by page (20 a page): each with its address, city, county, parcel number, whether its lot record is built, and its link. A cursor in the result fetches the next page.
