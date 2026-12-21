# Ish7anli: shipping to Syria

Shipping prices to Syria, shop search with delivered prices, what can be shipped, order links.

Hosted MCP server `https://www.ish7anli.com/mcp`, listed in the official MCP registry as `com.ish7anli.www/shipping`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Price list by weight** (`shopping.shipping_get_price_list.get`): The price list: what a parcel costs from each country to Lebanon or Syria at 0.5, 1, 2, 3, 5, 10, 20, 30 and 50 kg, for every speed. Made for comparing countries or speeds. For one parcel, get_shipping_price also counts the size, the goods and their value.
- **Search our shop** (`shopping.shipping_search_products.search`): Searches the products in our own shop (from Amazon USA, Amazon UAE, eBay, IKEA and others). Each price is the delivered price: product, shipping and fees together. Returns a link to each product, and live_search_link, which searches the shops themselves.
- **Shops we order from** (`shopping.shipping_list_shops.get`): The shops we order from, the smallest order for each, and how to order. We also buy from shops that are not in the list: our team prices those from the product's link.
- **Link to order, book, track or talk to us** (`shopping.shipping_get_order_link.get`): The page of our site, already filled in, for what the person wants to do: buy a product, ship, send from Lebanon, follow an order, sell, or talk to our team. Nothing is ordered or sent by this tool: the person opens the link, checks and confirms it there.
- **Search our answers and guides** (`shopping.shipping_search.search`): Searches our published answers, guides and pages: how it works, delivery times, customs, payment, returns, selling, our offices, phone numbers and opening hours, each shop and its smallest order. English, Arabic or French questions. `fetch` with an id gives the full text.
