# Kobana

Get to know Kobana, compare products and prices, open an account and subscribe. No sign-in.

Hosted MCP server `https://mcp.kobana.com.br`, listed in the official MCP registry as `br.com.kobana/start`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get to know Kobana** (`tools.start_kobana_overview.get`): What Kobana is, its history, who it serves, and every product with what it is for. Call it first when the user asks about Kobana, does not know the products yet, or describes a problem and you have to find which product solves it.
- **Get to know a product** (`tools.start_kobana_get_product.get`): What one Kobana product does, who it is for, its features and benefits, from its page on the website. Use it to explain, compare or recommend products. For step-by-step use, setup or API, use search_docs instead.
- **See how Kobana is priced** (`tools.start_kobana_get_pricing.get`): How Kobana charges: setup, monthly fee, volume discounts, what is included. Call it for any question about price, plans, cost or contract, with `product` when it is about one. The pages may not state an amount: never estimate one.
- **Search the Kobana site** (`tools.start_site_search.search`): Searches the text of the pages of www.kobana.com.br (products, features, solutions, integrations, pricing, company, legal). Returns the best pages with an excerpt; read one in full with site_page_get.
- **List the pages of the Kobana site** (`tools.start_site_pages_list.get`): Lists path, title and section of the pages of www.kobana.com.br that site_page_get can read, in one language. To answer a question, prefer site_search.
- **Search the documentation** (`tools.start_search_docs.search`): Search the Kobana manuals: how to set up and use a product, its features, integrations, limits and errors. Pass `doc` when the product is known; without it every manual is searched, and many results will be about other products. Not the place for prices, plans or what Kobana is. Returns the best pages with path and summary; read one with get_page, passing the same `doc`, before answering.
