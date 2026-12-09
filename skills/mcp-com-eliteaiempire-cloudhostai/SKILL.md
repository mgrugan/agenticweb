# CloudHostAI

Managed deployments on your own Hetzner servers.

Hosted MCP server `https://cloudhostai.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/cloudhostai`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **cloudhosting_get_pricing** (`tools.cloudhostai_cloudhosting_get_pricing.get`): Public plan prices and the agent API quota.
- **get_company_info** (`tools.cloudhostai_get_company_info.get`): Who runs CloudHostAI, what it does, contact and legal links. Public, no key.
- **Pricing** (`tools.cloudhostai_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.cloudhostai_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
- **search_site** (`tools.cloudhostai_search_site.search`): Keyword search over the public pages of cloudhostai.eliteaiempire.com. Public, no key.
