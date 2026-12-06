# AgentsIndex

The editors' index of AI-native software, from AI agents to the models and frameworks behind them.

Hosted MCP server `https://agentsindex.ai/mcp`, listed in the official MCP registry as `ai.agentsindex/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search listings** (`search.mcp_search_listings.search`): Full-text search over AgentsIndex's Published tools. Returns compact records (name, slug, tagline, url). Fetch depth with get_listing.
- **List categories** (`search.mcp_list_categories.get`): AgentsIndex's categories with their live listing counts, 0 for one with none yet.
- **List paid offers** (`search.mcp_list_offers.get`): What a listing owner can buy on AgentsIndex, with prices in US cents excl. VAT, each offer's term and what it needs. Keyless. Same answer as GET https://agentsindex.ai/api/agent/catalogue. Listing on AgentsIndex is free and never sold: submit_listing.
