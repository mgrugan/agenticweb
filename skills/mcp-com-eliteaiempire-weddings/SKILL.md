# Weddings

Weddings: read product facts and pricing. Read-only, no sign-up.

Hosted MCP server `https://weddings.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/weddings`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **price_by_date** (`shopping.weddings_price_by_date.get`): Price ranges by season and weekday vs Saturday, and the cheapest windows, for a guest count and optional date or window (estimate, not a quote)
- **list_categories** (`shopping.weddings_list_categories.get`): List every wedding vendor category (keys, labels, search terms)
- **Checkout link** (`shopping.weddings_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
- **get_pricing** (`shopping.weddings_get_pricing.get`): Plans and fees: couples free, vendor listing free, Pro and labelled sponsored slot flat monthly, no lead fees
- **Company info** (`shopping.weddings_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
- **Pricing** (`shopping.weddings_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
