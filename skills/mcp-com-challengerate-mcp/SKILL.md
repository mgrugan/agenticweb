# ChallengeRate

Live wholesale prices, minimum orders and sellers from ChallengeRate, India's B2B marketplace.

Hosted MCP server `https://challengerate.com/mcp`, listed in the official MCP registry as `com.challengerate/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search wholesale products** (`shopping.mcp_search_products.search`): Finds products on ChallengeRate, an Indian B2B wholesale marketplace, by product, brand or variety name, with the wholesale price, minimum order and seller. Use it when someone wants to buy or price goods in bulk in India. The query can be in English, Hindi or Gujarati. Only products that match are returned; total_matches says how many there are.
- **List products of a category, brand or manufacturer** (`shopping.mcp_list_products.get`): Lists ChallengeRate's live wholesale products with price, minimum order and seller, popular ones first with a new one among the first ten. Use it when someone wants to browse what is sold, or everything of one category, brand or manufacturer, each given by its slug. next_cursor, passed as cursor with the same filters, gives the next page.
- **See what the marketplace sells** (`shopping.mcp_get_catalog.get`): Lists what ChallengeRate has live now: its categories, brands and manufacturers, each with its number of products, its page and its slug. Use it when someone asks what ChallengeRate sells or who sells there.
