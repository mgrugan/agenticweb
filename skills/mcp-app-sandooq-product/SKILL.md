# Sandooq product

Sandooq product facts: plans, prices, MENA market tax and currency, and site pages as Markdown.

Hosted MCP server `https://sandooq.app/api/mcp/product`, listed in the official MCP registry as `app.sandooq/product`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Pricing** (`shopping.product_get_pricing.get`): Sandooq's subscription plan, its base price and limits, and the add-on prices per extra store and staff login, read from the same source the pricing page renders.
- **Get Country Info** (`shopping.product_get_country_info.get`): What Sandooq publishes about one MENA market: VAT rate, e-invoicing posture, currency, how tenders are handled, the regulator, and the market notes shown on that country's page.
- **Search Docs** (`shopping.product_search_docs.search`): Search Sandooq's public pages and blog articles by keyword, returning ranked titles, URLs and excerpts. Follow a result with get_page to read it in full.
