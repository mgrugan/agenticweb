# DesiToGlobal: India's trade agreements

Duty rates, rules and official links for Indian exporters, by product and country.

Hosted MCP server `https://desitoglobal.com/mcp`, listed in the official MCP registry as `com.desitoglobal/india-trade-agreements`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products, countries and trade deals** (`shopping.india_trade_agreemen_search_india_trade.search`): Search DesiToGlobal by a product in everyday words (for example 'cashew nuts', 'cotton t-shirts'), an HS code, a country or a trade agreement name. Returns matching products with their 6-digit HS codes, countries and agreements. Use this first to find an HS code, then call get_product_duty. For a mixed or unusual product use suggest_hs_candidates.
- **What data is loaded right now** (`shopping.india_trade_agreemen_get_data_coverage.get`): Live list of which agreements have a duty table (with line counts) and which markets have the ordinary duty. Read this before telling a user that duty data does not exist for a country or agreement: coverage grows over time.
- **All of India's trade agreements** (`shopping.india_trade_agreemen_list_trade_agreements.get`): List every trade agreement of India that DesiToGlobal tracks, with partners, status (in force, signed, concluded, under negotiation) and dates, and whether a duty table is loaded for it. Use the 'slug' with get_trade_agreement for details.
- **Recent changes to India's trade agreements** (`shopping.india_trade_agreemen_get_recent_trade_updates.get`): The most recent official documents, status changes and notices about India's trade agreements, newest first, each with a link to the official source.
