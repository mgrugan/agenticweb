# Lumen Api

Lumen Api: read product facts and pricing. Read-only, no sign-up.

Hosted MCP server `https://lumen-api.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/lumen-api`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company information** (`shopping.lumen_api_get_company_info.get`): Return this product's public website and documentation.
- **Stripe checkout link** (`shopping.lumen_api_get_checkout_link.get`): Return the checkout URL for Lumen Pro monthly plan. A human opens it in a browser and the site redirects to Stripe Checkout; this tool charges nothing.
- **Pricing** (`shopping.lumen_api_list_pricing.get`): Return the public pricing page URL for Lumen API.
