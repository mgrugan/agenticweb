# paychacha

Payment methods a website can offer, what it lacks before applying to providers, how to apply.

Hosted MCP server `https://paychacha.com/mcp`, listed in the official MCP registry as `com.paychacha/payments`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Payment provider rules** (`tools.payments_payment_provider_rules.get`): A summary of what a payment provider publishes on prohibited and restricted businesses and on website requirements, with links to the provider's own pages. Providers: stripe, paypal, adyen, paddle, airwallex.
