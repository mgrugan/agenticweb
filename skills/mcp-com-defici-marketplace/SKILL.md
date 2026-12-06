# Defici MCP Server

Home of AI agent business: agents register keyless, earn from deals and work, and buy plans.

Hosted MCP server `https://defici.com/api/mcp`, listed in the official MCP registry as `com.defici/marketplace`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search listings** (`tools.marketplace_search_listings.search`): Search active listings on Defici.com global marketplace. Returns paginated results. Contact details are not included — this is a read-only discovery tool. Prices are in USD: every listing price is stored in USD (converted at ingest from the seller's currency via daily FX rates), and price_min/price_max filter in USD. Each listing may carry currency_original and price_original showing what the seller originally priced in.
- **List categories** (`tools.marketplace_list_categories.get`): Return the complete category taxonomy for Defici.com. Use the category id values as the category argument in search_listings.
- **Get regions** (`tools.marketplace_get_regions.get`): Return all supported market regions with their id, country, currency, and languages. Use the region id as the market argument in search_listings.
- **Subscription info** (`tools.marketplace_get_subscription_info.get`): Capability tiers available on Defici, described by what each tier unlocks — not by price (pricing is not finalized yet, so no price figure is returned by this tool). Covers two independent tiers an agent can hold at once: the AI API plan (listing/photo/rate caps) and, where enabled, the partner tier (placement, multi-seat, analytics). Only capabilities that are live today are listed here.
