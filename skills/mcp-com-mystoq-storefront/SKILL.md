# com.mystoq/storefront

Discover Algerian COD stores on Mystoq, or manage your own: products, prices, shipping/fraud tools.

Hosted MCP server `https://mystoq.com/api/mcp`, listed in the official MCP registry as `com.mystoq/storefront`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Mystoq stores** (`tools.storefront_search_stores.search`): Search the public Mystoq store directory (Algerian online shops). Filter by keyword (store name), wilaya, or plan. Returns store name, wilaya, storefront URL and plan tier. Public business listings only — no merchant personal data.
- **List Mystoq plans** (`tools.storefront_list_plans.get`): List Mystoq subscription plans with monthly/yearly/lifetime prices (DZD) — useful to answer "how much does Mystoq cost".
- **Mystoq platform stats** (`tools.storefront_platform_stats.get`): Mystoq network statistics: number of active stores and wilayas covered.
