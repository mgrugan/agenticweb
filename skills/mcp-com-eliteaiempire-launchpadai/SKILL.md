# LaunchpadAI

LaunchpadAI

Hosted MCP server `https://launchpadai.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/launchpadai`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **launch_plans** (`tools.launchpadai_launch_plans.get`): Returns each plan with its price and listed features. Same data as the pricing page. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://launchpadai.eliteaiempire.com/pricing"}.
- **launch_about** (`tools.launchpadai_launch_about.get`): What LaunchPad AI does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://launchpadai.eliteaiempire.com/pricing"}.
- **launch_pricing** (`tools.launchpadai_launch_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://launchpadai.eliteaiempire.com/pricing"}.
- **get_company_info** (`tools.launchpadai_get_company_info.get`): Who runs LaunchPad AI and how to reach them Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://launchpadai.eliteaiempire.com/pricing"}.
- **Pricing** (`tools.launchpadai_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.launchpadai_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
