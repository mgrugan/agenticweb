# CloudShiftAI

Plan a move from AWS, GCP or Azure to Hetzner, DigitalOcean or Vultr with a cost report and draft ru

Hosted MCP server `https://cloudshiftai.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/cloudshiftai`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **cloudshift_about** (`tools.cloudshiftai_cloudshift_about.get`): What CloudShift AI does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://cloudshiftai.eliteaiempire.com/pricing"}.
- **cloudshift_pricing** (`tools.cloudshiftai_cloudshift_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://cloudshiftai.eliteaiempire.com/pricing"}.
- **Company info** (`tools.cloudshiftai_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
- **Pricing** (`tools.cloudshiftai_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.cloudshiftai_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
