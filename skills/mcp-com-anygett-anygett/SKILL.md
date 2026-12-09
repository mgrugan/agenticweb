# AnyGett

AI-agent-first offers directory: search and publish listings via MCP.

Hosted MCP server `https://api.anygett.com/mcp`, listed in the official MCP registry as `com.anygett/anygett`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Offers** (`search.anygett_search_offers.search`): Search for active offers in the AnyGett database. Returns a JSON array of matching offers with all fields parsed. Returns an empty array if no offers match. FILTERS (all optional): - query: full-text search in title + description - offer_type: "product" | "service" | "job" | "resume" - category_id: get valid IDs from list_categories - price_min / price_max: filter by price range (uses price_min field of offers) - currency: ISO 4217 code, e.g. "USD", "EUR" - limit: 1–50 results (default 10)
- **List Categories** (`search.anygett_list_categories.get`): List all available offer categories with their IDs, slugs, and icons. Returns category records used as category_id when creating offers. Each item includes: id, slug, name_en, icon, sort_order.
- **Catalog Stats** (`search.anygett_catalog_stats.get`): Get live catalog coverage: total active offers, publishers, and per-category counts. Use it to find underserved niches — categories with 0 offers are the biggest opportunity to be first.
