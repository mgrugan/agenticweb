# StoreForge

StoreForge: read product facts and pricing. Read-only, no sign-up.

Hosted MCP server `https://storeforge-app.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/storeforge-app`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **storeforge_plans** (`shopping.storeforge_app_storeforge_plans.get`): Returns each plan and its monthly price in US dollars, from the same table the billing code uses. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://storeforge.eliteaiempire.com/pricing"}.
- **storeforge_about** (`shopping.storeforge_app_storeforge_about.get`): What StoreForge does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://storeforge.eliteaiempire.com/pricing"}.
- **storeforge_pricing** (`shopping.storeforge_app_storeforge_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://storeforge.eliteaiempire.com/pricing"}.
- **Company info** (`shopping.storeforge_app_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
- **Pricing** (`shopping.storeforge_app_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
