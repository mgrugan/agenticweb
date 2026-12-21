# AIDating / DatingCoachAI

AI dating coach: profile review, photo scoring, opener generator, and confidence-building practice.

Hosted MCP server `https://aidating.art/mcp`, listed in the official MCP registry as `art.aidating/aidating`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company info** (`tools.aidating_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
- **Pricing** (`tools.aidating_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.aidating_get_checkout_link.get`): Pricing or payment page URL for a plan. With no arguments: the main paid plan. Anonymous calls never create a checkout session or a charge; with an API key this tool returns a Stripe-hosted Checkout session instead (created unpaid; a human pays).
- **Search this site** (`tools.aidating_search_site.search`): Find pages on this site by keyword; returns url, title and summary.
