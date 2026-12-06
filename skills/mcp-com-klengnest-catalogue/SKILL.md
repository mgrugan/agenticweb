# klengnest

Baby gear to buy, with researched options and prices in euros. Free to read, no account.

Hosted MCP server `https://klengnest.com/mcp`, listed in the official MCP registry as `com.klengnest/catalogue`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List categories and decisions** (`tools.catalogue_klengnest_list_categories.get`): Every category of baby gear and the decisions inside it (e.g. "01-stroller/stroller"). Start here to find a decision_key for the other tools. kind is product_choice (ranked options), commodity (brand does not matter), fit_dependent or clinician_led.
- **Search products** (`tools.catalogue_klengnest_search_products.search`): Find products by name or brand, optionally within a category or under a price. Products with no known price are included unless max_price_eur is set.
