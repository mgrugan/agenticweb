# CosmeticPreview / CosmeticPro

Explore a cosmetic simulation on your own photo. Not medical advice. Provider directory opening soon

Hosted MCP server `https://cosmeticpreview-app.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/cosmeticpreview-app`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company info** (`search.cosmeticpreview_app_get_company_info.get`): What this company sells, who it is for, and every agent/API entry point. No account needed.
- **Pricing** (`search.cosmeticpreview_app_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`search.cosmeticpreview_app_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
- **Search this site** (`search.cosmeticpreview_app_search_site.search`): Find pages on this site by keyword; returns url, title and summary.
