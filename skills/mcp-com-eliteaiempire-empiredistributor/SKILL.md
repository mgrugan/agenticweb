# Empire Distributor

Company info, pricing and checkout links for Empire Distributor.

Hosted MCP server `https://empiredistributor.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/empiredistributor`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company info** (`tools.empiredistributor_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
- **Pricing** (`tools.empiredistributor_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.empiredistributor_get_checkout_link.get`): Pricing or payment page URL for a plan. With no arguments: the main paid plan. Anonymous calls never create a checkout session or a charge; with an API key this tool returns a Stripe-hosted Checkout session instead (created unpaid; a human pays).
- **Search this site** (`tools.empiredistributor_search_site.search`): Find pages on this site by keyword; returns url, title and summary.
