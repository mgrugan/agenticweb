# GlobalHostia

Domains, DNS, hosting, VPS, SSL and email: live prices, domain checks, orders and account tools.

Hosted MCP server `https://globalhostia.com/api/mcp`, listed in the official MCP registry as `com.globalhostia/store`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search dedicated and cloud servers in stock** (`tools.store_search_servers.search`): Live GlobalHostia server catalogue: hundreds of dedicated and storage servers in stock in 50+ cities (Middle East, Europe, North America, Asia) and Hostia Cloud plans. Filter by type, city/country/region, CPU family, minimum cores, memory and storage, maximum monthly price and deals. Each result has specs, the live monthly price in the chosen currency and a configure_url where the customer picks the operating system and add-ons and orders. Stock refreshes hourly and is re-checked at checkout.
- **Search hosting products** (`tools.store_search_products.search`): Keyword search over every GlobalHostia hosting, server, SSL and email plan, with filters for category, location and maximum monthly price. Returns matching plans with key specs, location, cheapest live price, product page and cart link. Prefer recommend_plan when the user describes a need rather than keywords.
- **List product categories** (`tools.store_list_categories.get`): Every product category with a one-line summary, number of plans, starting price and page link, plus all datacenter locations and supported currencies. Good for browsing or when a search returns nothing.
- **Get refund, tax and renewal policies** (`tools.store_get_policies.get`): GlobalHostia customer policies summarised from the published Terms & Conditions: money-back guarantee, domain and SSL refunds, cancellation, automatic renewal and price changes, billing, taxes and VAT, domain expiry and data retention, with the source link. Use before answering any refund, VAT or renewal question.
- **Ask the store** (`tools.store_ask.get`): NLWeb-style question answering over the GlobalHostia site: a natural-language question returns ranked results (plans, domain prices, policies, REVAULT and site features such as bulk domain search, the domain watchlist, Spark and the AI connectors), each with a schema.org object. Use when no more specific tool fits.
