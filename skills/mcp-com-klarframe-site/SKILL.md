# Klarframe

Klarframe products, guides, blog and free intro call slots (read-only).

Hosted MCP server `https://klarframe.com/mcp`, listed in the official MCP registry as `com.klarframe/site`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company facts** (`tools.site_company_info.get`): Facts about Klarframe: what it does, founders, location, languages, how projects are priced, contact and legal pages.
- **List products** (`tools.site_list_products.get`): All Klarframe products with a one-line summary and the product page URL.
- **Product details** (`tools.site_get_product.get`): Details of one Klarframe product: what it is, how the rollout works, example scenarios, integrations, privacy and FAQ. Klarframe publishes no prices.
- **Search guides, blog and products** (`tools.site_search_content.search`): Keyword search over Klarframe product pages, guides (Ratgeber) and blog articles. Returns titles, URLs and a matching sentence. Covers topics such as AI phone assistants, meeting minutes, EU AI Act Article 50, GDPR and costs of AI models.
- **Free intro call slots** (`tools.site_get_intro_slots.get`): Free slots for a free 30-minute video intro call with the Klarframe founders (Monday to Friday afternoons, Madrid time). Returns ISO start times.
