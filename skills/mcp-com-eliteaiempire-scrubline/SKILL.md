# Scrubline

Scrubline runs a free checklist across every broker we track. Free broker search links with no sign-

Hosted MCP server `https://scrubline.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/scrubline`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_company_info** (`search.scrubline_get_company_info.get`): What Scrubline is and where its contact and legal pages are.
- **Pricing** (`search.scrubline_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`search.scrubline_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
- **search_site** (`search.scrubline_search_site.search`): Find site pages whose title or path matches the query words.
