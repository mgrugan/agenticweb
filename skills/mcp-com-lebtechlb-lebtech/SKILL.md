# LebTech - electronics prices in Lebanon

Live prices for laptops, phones and more across Lebanese shops, in USD, checked nightly.

Hosted MCP server `https://lebtechlb.com/api/mcp`, listed in the official MCP registry as `com.lebtechlb/lebtech`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search LebTech / PriceTeq** (`tools.lebtech_search_products.search`): Find electronics and their live prices across a market's shops (Lebanon by default in USD; the Gulf, Iraq, Jordan and Egypt via `market`, in local currency; re-checked nightly). Returns up to 10 products, most widely sold first, each with its lowest price, how many shops sell it, and its page. Laptops also carry model_page: every CPU/GPU variant of that model with the same RAM/storage, which can start lower.
- **Cheapest in a category** (`tools.lebtech_cheapest_in_category.get`): The cheapest products currently in stock in a category in one market (Lebanon by default; laptops: cheapest among sensible, new machines first). Optional budget and brand. Up to 10 results.
