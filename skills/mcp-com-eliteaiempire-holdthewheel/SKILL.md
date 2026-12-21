# HoldTheWheel

Plan and approve automation in a shared workspace with spend limits and an audit trail.

Hosted MCP server `https://holdthewheel.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/holdthewheel`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **holdthewheel_cost_model** (`tools.holdthewheel_holdthewheel_cost_model.get`): Returns monthly price, monthly credit cap, hard-stop credits and worst-case model cost for every tier. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://holdthewheel.eliteaiempire.com/pricing"}.
- **holdthewheel_about** (`tools.holdthewheel_holdthewheel_about.get`): What Hold The Wheel does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://holdthewheel.eliteaiempire.com/pricing"}.
- **holdthewheel_pricing** (`tools.holdthewheel_holdthewheel_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://holdthewheel.eliteaiempire.com/pricing"}.
- **get_company_info** (`tools.holdthewheel_get_company_info.get`): Operator, support email, postal address, products and key pages. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://holdthewheel.eliteaiempire.com/pricing"}.
- **Pricing** (`tools.holdthewheel_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **search_site** (`tools.holdthewheel_search_site.search`): Keyword search over the public pages and workflow examples. Returns title, URL and a one-line summary. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://holdthewheel.eliteaiempire.com/pricing"}.
