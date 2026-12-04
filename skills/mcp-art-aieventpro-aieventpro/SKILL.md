# AI Event Pro

AI event and travel planner: dream events, concerts, weddings, conferences and bucket-list trips mad

Hosted MCP server `https://aieventpro.art/mcp`, listed in the official MCP registry as `art.aieventpro/aieventpro`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **aieventpro_plans** (`travel.aieventpro_aieventpro_plans.get`): Returns each plan with its USD monthly and annual price and the features the pricing page lists, including monthly AI planning credits. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://aieventpro.art/pricing"}.
- **aieventpro_about** (`travel.aieventpro_aieventpro_about.get`): What AiEventPro does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://aieventpro.art/pricing"}.
- **aieventpro_pricing** (`travel.aieventpro_aieventpro_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://aieventpro.art/pricing"}.
- **Checkout link** (`travel.aieventpro_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
- **Company info** (`travel.aieventpro_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
