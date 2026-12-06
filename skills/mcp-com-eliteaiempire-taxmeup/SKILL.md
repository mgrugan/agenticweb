# TaxMeUp

TaxMeUp: read product facts and pricing. Read-only, no sign-up.

Hosted MCP server `https://taxmeup.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/taxmeup`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **taxmeup_tax_scenario** (`shopping.taxmeup_taxmeup_tax_scenario.get`): Send filing_status, annual_income and optional amounts for office, advertising, charity and mortgage. Returns modeled tax before and after, with the form line for each item. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://taxmeup.xyz/pricing"}.
- **taxmeup_about** (`shopping.taxmeup_taxmeup_about.get`): What TaxMeUp does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://taxmeup.xyz/pricing"}.
- **taxmeup_pricing** (`shopping.taxmeup_taxmeup_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://taxmeup.xyz/pricing"}.
- **taxmeup_get_company_info** (`shopping.taxmeup_taxmeup_get_company_info.get`): Returns the company name, what the product does, what it does not do, and the legal and contact URLs. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://taxmeup.xyz/pricing"}.
- **taxmeup_list_pricing** (`shopping.taxmeup_taxmeup_list_pricing.get`): Returns every offer and price shown on https://taxmeup.xyz/pricing, read from the same manifest as the page. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://taxmeup.xyz/pricing"}.
- **taxmeup_get_checkout_link** (`shopping.taxmeup_taxmeup_get_checkout_link.get`): Returns the buy URL for the report ($19) or itemized ($39) report. The link opens a live Stripe Checkout page; nothing is charged until the buyer pays there. The concierge review is waitlist-only, so for it the pricing page URL is returned. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://taxmeup.xyz/pricing"}.
