# Weddings

Weddings: read product facts and pricing. Read-only, no sign-up.

Hosted MCP server `https://weddings.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/weddings`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **price_by_date** (`shopping.weddings_price_by_date.get`): Price ranges by season and weekday vs Saturday, and the cheapest windows, for a guest count and optional date or window (estimate, not a quote)
- **list_categories** (`shopping.weddings_list_categories.get`): List every wedding vendor category (keys, labels, search terms)
- **get_pricing** (`shopping.weddings_get_pricing.get`): Plans and fees: couples free, vendor listing free, Pro and labelled sponsored slot flat monthly, no lead fees
- **Company info** (`shopping.weddings_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
- **Pricing** (`shopping.weddings_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`shopping.weddings_get_checkout_link.get`): Pricing or payment page URL for a plan. With no arguments: the main paid plan. Anonymous calls never create a checkout session or a charge; with an API key this tool returns a Stripe-hosted Checkout session instead (created unpaid; a human pays).
