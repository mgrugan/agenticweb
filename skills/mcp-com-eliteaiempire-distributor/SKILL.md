# Distributor

Social post distribution: preview, read plans and pricing, get a checkout link.

Hosted MCP server `https://distributor.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/distributor`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **distribute_preview** (`tools.distributor_distribute_preview.get`): Counts characters the way the home page preview does and reports, per network, whether the draft fits or how many characters to cut. Nothing is posted. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Plans are on https://distributor.eliteaiempire.com/pricing"}.
- **get_company_info** (`tools.distributor_get_company_info.get`): Company, product, contact and current availability status. Read-only, no key needed. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Plans are on https://distributor.eliteaiempire.com/pricing"}.
- **list_pricing** (`tools.distributor_list_pricing.get`): Creator $15/mo or $150/yr and Team $29/mo or $290/yr (yearly is 10x monthly), channel status and the refund rule. Read-only. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Plans are on https://distributor.eliteaiempire.com/pricing"}.
- **get_checkout_link** (`tools.distributor_get_checkout_link.get`): Returns a real Stripe Checkout URL (cs_live_) for the plan, valid about 30 minutes, or the pricing page URL if checkout is unavailable. Nothing is charged until the buyer pays on the Stripe page. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Plans are on https://distributor.eliteaiempire.com/pricing"}.
- **search_site** (`tools.distributor_search_site.search`): Keyword search over the pricing, legal, checklist and guide pages. Returns up to 8 urls with a one-line summary. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Plans are on https://distributor.eliteaiempire.com/pricing"}.
