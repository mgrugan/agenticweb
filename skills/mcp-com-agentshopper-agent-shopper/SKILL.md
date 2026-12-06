# Agent Shopper

Search Australian online stores and create checkout links the user pays for on the store's site.

Hosted MCP server `https://www.agentshopper.com/mcp`, listed in the official MCP registry as `com.agentshopper/agent-shopper`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.agent_shopper_search_products.search`): Search products from online stores that ship to AU. For shopping for physical products: finding something to buy, comparing prices, and gift ideas. Stores sell fashion, shoes, jewellery, beauty, health, home and furniture, kitchen, pets, baby and kids, toys, sport and outdoors, garden, gifts and hampers, and food and drink. Each result is one seller's offer with price (AUD), availability, product_id, seller and variants[].variant_id. When a seller offers a discount code, its results also have discounted_price: what the user pays, with the code applied through checkout_url automatically. Each r
