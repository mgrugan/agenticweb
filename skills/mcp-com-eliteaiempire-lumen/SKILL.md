# Lumen

Lumen is an AI answer engine with a real agentic mode — ask anything and get a cited answer, or swit

Hosted MCP server `https://lumen.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/lumen`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **lumen_models** (`tools.lumen_lumen_models.get`): Returns the models offered on the free tier, the exclusion list and a note on how tiers differ. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
- **lumen_about** (`tools.lumen_lumen_about.get`): What Lumen does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
- **lumen_pricing** (`tools.lumen_lumen_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
- **get_company_info** (`tools.lumen_get_company_info.get`): Returns the company name, address, contact and legal page URLs, and the two Lumen products. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://lumen.eliteaiempire.com/pricing"}.
- **Pricing** (`tools.lumen_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.lumen_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
