# Empire Pages

Empire Pages

Hosted MCP server `https://empirepages.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/empirepages`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_company_info** (`tools.empirepages_get_company_info.get`): Returns who runs Empire Pages, what it does, where to buy and how to reach support. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://empirepages.eliteaiempire.com/pricing"}.
- **Pricing** (`tools.empirepages_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.empirepages_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
- **search_site** (`tools.empirepages_search_site.search`): Keyword search over the public pages of empirepages.eliteaiempire.com. Returns title, URL and a one-line description. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://empirepages.eliteaiempire.com/pricing"}.
- **pages_plans** (`tools.empirepages_pages_plans.get`): Returns the number of sites each plan allows and the Empire Cloud tools that work with Pages. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://empirepages.eliteaiempire.com/pricing"}.
- **pages_about** (`tools.empirepages_pages_about.get`): What Empire Pages does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://empirepages.eliteaiempire.com/pricing"}.
