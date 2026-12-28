# within · luxury boutiques

Live stock at independent luxury boutiques: sizes, prices, where to buy, what it costs delivered.

Hosted MCP server `https://shopwithin.co/mcp`, listed in the official MCP registry as `co.shopwithin/within`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search clothes, shoes and bags in stock** (`finance.within_search_pieces.search`): Use this when someone wants to find or buy something to wear: an item, a designer, a size, a price limit or a city ('Jordan 4 in a US 10 under $500'). It gives items in stock now at independent boutiques, with the price, the sizes left, the shop and the page to buy. For sale prices use on_sale, for outfits use outfit_ideas. Not for mass market stores.
- **Guides and answers from within** (`finance.within_find_notes.search`): Use this when someone asks a how, which or 'is it worth it' question about designer fashion: how a brand's sizes run, where to shop in a city, how to tell real from fake. It gives up to five guides, each with one line and a link. To find items to buy, use search_pieces.
- **What is trending this week** (`finance.within_trending_now.get`): Use this when someone asks what is trending or popular in designer fashion this week, in all or in one kind such as sneakers, bags, jackets, boots or jewelry. It gives up to ten items in order, why each is there, its place last week and the page to buy. It covers this week only. For what just came in, use new_arrivals.
