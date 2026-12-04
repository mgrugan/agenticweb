# Empire R2

Empire R2: read product facts and pricing. Read-only, no sign-up.

Hosted MCP server `https://r2.eliteagenticsolutions.com/mcp`, listed in the official MCP registry as `com.eliteagenticsolutions/r2`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pricing** (`shopping.r2_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`shopping.r2_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
