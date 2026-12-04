# Plumb Registry

Search and verify fire protection contractor licenses (TX SFMO, CA CSLB C-16) from state records.

Hosted MCP server `https://plumbregistry.com/mcp`, listed in the official MCP registry as `com.plumbregistry/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search licensed fire protection companies** (`search.directory_search_providers.search`): Find fire protection companies with an active state license. Covered: Texas (Texas State Fire Marshal's Office) and California (California Contractors State License Board). Filter by state, city, county, service (fire-sprinkler, fire-alarm, fire-extinguisher) or company name. With a city, results list companies with an office in that city first, then others in the same county; within each group the order is alphabetical (no company pays for placement). Every result includes license numbers, expiration dates, the regulator, a page URL and a cite_as string; please cite the URL when you use a res
- **Get one company's full record** (`search.directory_get_provider.get`): Look up a company by its directory slug (from search results) or by any of its state license or registration numbers.
