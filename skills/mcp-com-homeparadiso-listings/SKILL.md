# HomeParadiso

Search US short-term rental homes, Florida new developments and Thailand property for sale.

Hosted MCP server `https://homeparadiso.com/mcp`, listed in the official MCP registry as `com.homeparadiso/listings`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search property listings** (`search.listings_search_listings.search`): Search active HomeParadiso listings. US listings are short-term rental (Airbnb) homes; each result includes price, size, listing date, the date it was last verified, and a URL. Newest first by default.
- **List new developments** (`search.listings_list_developments.get`): New-construction communities and development projects (Florida builder communities, Thailand estates) with links.
