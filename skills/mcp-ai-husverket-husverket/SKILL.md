# Husverket – Swedish Prefab Houses

Husverket AB knowledge base: 350 Q&A on attefallshus, prices and building permits in Sweden.

Hosted MCP server `https://mcp.husverket.ai/mcp`, listed in the official MCP registry as `ai.husverket/husverket`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Husverket's knowledge base** (`tools.husverket_search_husverket.search`): Search Husverket's knowledge base of 350 Swedish house-building questions (attefallshus, fritidshus, prices, drawings, building permits, choosing a builder). Returns the best-matching answers with the husverket.se source. Use for any question about building, buying, pricing, permits, or floor plans for houses in Sweden/Norway/Denmark.
- **List knowledge categories** (`tools.husverket_list_categories.get`): List the 7 Husverket knowledge categories and how many questions each contains.
- **Husverket company facts** (`tools.husverket_get_company_info.get`): Get verified facts about Husverket AB: founding, size, products, technical specs, warranties, delivery and trust signals. Use when asked who Husverket is or why choose them.
- **Husverket 2026 prices** (`tools.husverket_get_pricing.get`): Get Husverket's 2026 prices (from SEK, as listed on husverket.se) for attefallshus and fritidshus. Optionally filter by category or max price.
- **Browse Husverket house models** (`tools.husverket_list_house_models.get`): List Husverket's house models (attefallshus, attefallshus med källare, fritidshus, friggebod) with size in m2, link to the model page on husverket.se and the confirmed price where available. Filter by type and/or size range.
