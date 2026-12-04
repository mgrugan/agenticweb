# MyEcommerceAI / AI4Ecommerce

Optimize listings, write descriptions, answer reviews and build PPC campaigns. Free plan; Seller fro

Hosted MCP server `https://myecommerceai.com/mcp`, listed in the official MCP registry as `com.myecommerceai/myecommerceai`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **commerce_about** (`tools.myecommerceai_commerce_about.get`): What MyAICEO Commerce does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://myecommerceai.com/pricing"}.
- **commerce_pricing** (`tools.myecommerceai_commerce_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://myecommerceai.com/pricing"}.
- **get_company_info** (`tools.myecommerceai_get_company_info.get`): Who runs MyEcommerceAI and what it does Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://myecommerceai.com/pricing"}.
- **Pricing** (`tools.myecommerceai_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.myecommerceai_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
- **search_site** (`tools.myecommerceai_search_site.search`): Find a page on myecommerceai.com by keyword Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://myecommerceai.com/pricing"}.
