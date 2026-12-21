# FarmThru

Farm-direct food in Sydney: search products, farms and delivery by postcode. Read-only, no key.

Hosted MCP server `https://farmthru.com.au/agents/mcp`, listed in the official MCP registry as `au.com.farmthru/shop`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search FarmThru products** (`search.shop_search_products.search`): Find products FarmThru sells, most relevant first, for a plain-language query (for example 'grass-fed beef mince', 'pasture-raised chicken', 'organic milk') and optional filters. Returns title, producer, price, pack, price per kg, stock, labels and a link for each.
- **List FarmThru's farms and producers** (`search.shop_list_producers.get`): Every farm and producer FarmThru stocks: where they are, how far from Sydney, what kind of producer, their own stated practices and certifications, and how many products. get_producer has a producer's story and products.
- **About FarmThru** (`search.shop_farmthru_facts.get`): Who FarmThru is, contact, pickup address and times, delivery in summary, how many products and producers, and the categories and labels used in search_products filters.
