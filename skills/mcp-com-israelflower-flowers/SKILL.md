# Israel Flower

Send flowers in Israel: browse bouquets, check delivery days, get a quote and place an order in USD.

Hosted MCP server `https://israelflower.com/mcp`, listed in the official MCP registry as `com.israelflower/flowers`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search bouquets** (`places.flowers_search_bouquets.search`): List the bouquets for sale, with the website price in US dollars (delivery included), photo and page link. Filter by occasion, colour, budget or words. Every bouquet is made by hand by a florist in Tel Aviv.
- **Check delivery cities and days** (`places.flowers_delivery_options.get`): Where and when we deliver: the cities, the delivery price, the next delivery dates with any day surcharge, and the rules (no Shabbat or Jewish festival days, 11:00-19:00 Israel time). Pass a date to check that day.
