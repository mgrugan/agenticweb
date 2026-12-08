# Ateliq

AI for fashion and jewellery brands: search Ateliq, get prices and products, and request a demo.

Hosted MCP server `https://ateliq.co/api/mcp`, listed in the official MCP registry as `co.ateliq/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ateliq.co** (`search.mcp_search_ateliq_site.search`): Start here. Search every public page of ateliq.co (product pages, documentation, pricing, customer stories, the journal, free tools) for a question about Ateliq or about AI for fashion and jewellery retail. Returns the best pages first, each with the passage that matched. Then read a page in full with get_ateliq_page.
- **List Ateliq's products** (`search.mcp_list_ateliq_products.get`): List what Ateliq sells: the Ateliq Mirror and Ateliq Counter (in-store hardware, on pre-order) and the software products Design Studio, Marketing Studio, Insights and Head office. Returns each product's id, one-line summary, price and availability. Use get_ateliq_product for one product's details.
- **Get one Ateliq product** (`search.mcp_get_ateliq_product.get`): Get one Ateliq product's details by id: what it is, its specifications (sizes, forms, finishes), its starting price and whether it is available now or on pre-order. Ids come from list_ateliq_products.
- **Get Ateliq's prices** (`search.mcp_get_ateliq_pricing.get`): Get every Ateliq price in US dollars: the Starter, Scale and Enterprise plans with what each includes, the Marketing Studio and Campaigns add-on, in-store software per store, the Mirror and Counter by size, the implementation fee, yearly billing, credit top-ups and pricing questions. Use this whenever a person asks what Ateliq costs; never guess a price. Shows a price table where the client supports MCP Apps.
- **List the twelve AI agents** (`search.mcp_list_ateliq_agents.get`): List the twelve AI agents that work for a brand's head office inside Ateliq (Retail Lead, Trend Scout, Retail Analyst, Merchandise Analyst, Designer, Fashion Strategist, Marketer, Photographer, Clienteling, Cataloguer, Market Watch, FabFit Charts): what each one does, when it runs and who approves its work. These describe the product; this tool does not run them.
- **Get the international gold price** (`search.mcp_get_gold_price.get`): Get today's international spot price of gold: per troy ounce in US dollars, and per gram at 24, 22, 18 and 14 karat in US dollars, Indian rupees, pounds and UAE dirhams. Read at most every half hour. It is the international price, not a shop's retail rate (no duty, making charges or tax).
