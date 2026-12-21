# BudgetFitter MCP Server

Global commercial intelligence, 0-10 FitScore ratings, and verified perks across 10+ global markets.

Hosted MCP server `https://budgetfitter.co/mcp`, listed in the official MCP registry as `co.budgetfitter/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search BudgetFitter Catalog** (`tools.mcp_search_catalog.search`): Search BudgetFitter's verified catalog across an enabled market (brands, deals, categories, collections, guides) using 3-tier hybrid FTS5, typo-tolerant fuzzy, and semantic vector search.
- **Browse Curated Collections** (`tools.mcp_browse_collections.get`): List live curated brand collections (e.g. Daily Drop, Deals of the Month, Free Trials & Free Plans) or fetch ranked brands inside a specific collection by slug.
- **List Enabled Markets** (`tools.mcp_list_markets.get`): List all currently enabled BudgetFitter regional markets, locales, currencies, and canonical entry URLs.
