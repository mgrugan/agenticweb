# parfum1 Perfume API

parfum1 perfume catalogue: notes, 3/10/30 ml sizes, EUR prices, stock, houses, delivery, returns.

Hosted MCP server `https://parfum1.com/mcp`, listed in the official MCP registry as `com.parfum1/perfumes`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search perfumes** (`finance.perfumes_search_perfumes.search`): Search the parfum1 catalogue by words in the perfume name, house or scent family (all words must match, accents ignored), optionally within one house. Returns a page of perfumes in popularity order with the starting price, stock, rating and product URL.
- **List perfume houses** (`finance.perfumes_list_houses.get`): List the perfume houses in the catalogue, A to Z, with their handle, whether the house is a niche house, the number of perfumes and the house page URL. Optionally filter by words in the house name.
- **Get store information** (`finance.perfumes_get_store_info.get`): Read how parfum1 works, with the same facts as its help pages: delivery (dispatch, cost, countries), returns, payment methods, contact details and its own social profiles. Pass a topic for one, or none for all four.
