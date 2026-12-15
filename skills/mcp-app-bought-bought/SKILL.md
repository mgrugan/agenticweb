# Bought

Search and buy secondhand fashion, shoes, bags and more on Bought, and list your own items for sale.

Hosted MCP server `https://api.bought.app/mcp`, listed in the official MCP registry as `app.bought/bought`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Bought items** (`search.bought_search_items.search`): Searches secondhand items for sale on Bought by text. Filters narrow the results and combine with AND: department, categories (paths like Women/Clothing/Dresses), brands, boughtFrom (the shop the item was first bought from), sizes, colours, a price range and shippingCountry, the country the buyer ships to. Fill them from what the user said in this chat or what you already know about them (department, sizes, favourite brands and shops, budget), and leave out what you don't know. minPrice/maxPrice bound the item price (itemPriceMinor, before the buyer protection fee and shipping) in major units 
