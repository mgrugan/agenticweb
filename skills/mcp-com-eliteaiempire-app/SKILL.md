# Empire Orchestrator

Your AI-powered business command center: 16 standalone apps and 15 connectors, 31 total. One platfor

Hosted MCP server `https://app.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/app`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pricing** (`tools.app_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.app_get_checkout_link.get`): Pricing or payment page URL for a plan. With no arguments: the main paid plan. Anonymous calls never create a checkout session or a charge; with an API key this tool returns a Stripe-hosted Checkout session instead (created unpaid; a human pays).
