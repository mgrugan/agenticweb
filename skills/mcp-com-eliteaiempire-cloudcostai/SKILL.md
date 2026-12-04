# CloudCostAI

CloudCostAI

Hosted MCP server `https://cloudcostai.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/cloudcostai`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **cloudcost_about** (`tools.cloudcostai_cloudcost_about.get`): What Cloud Cost AI does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://cloudcostai.eliteaiempire.com/pricing"}.
- **cloudcost_pricing** (`tools.cloudcostai_cloudcost_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://cloudcostai.eliteaiempire.com/pricing"}.
- **cloudcost_start_audit** (`tools.cloudcostai_cloudcost_start_audit.get`): Returns where to upload a billing export, how to open a Stripe Checkout Session for the $179 one-time audit, and the free option. Creates no charge and no session. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://cloudcostai.eliteaiempire.com/pricing"}.
- **Company info** (`tools.cloudcostai_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
- **Pricing** (`tools.cloudcostai_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
