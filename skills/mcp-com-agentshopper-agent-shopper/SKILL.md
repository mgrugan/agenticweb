# Agent Shopper

Search Australian online stores and create checkout links the user pays for on the store's site.

Hosted MCP server `https://www.agentshopper.com/mcp`, listed in the official MCP registry as `com.agentshopper/agent-shopper`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.agent_shopper_search_products.search`): Search products from online stores that ship to AU. For shopping for physical products: finding something to buy, including a gift the user has already chosen, and comparing prices. Stores sell fashion, shoes, jewellery, beauty, health, home and furniture, kitchen, pets, baby and kids, toys, sport and outdoors, garden, gifts and hampers, and food and drink. Each result is one seller's offer with price (AUD), availability, product_id, seller and variants[].variant_id. Results a seller's discount code covers also have discounted_price: what the user pays, with the code applied through checkout_u
- **Get started** (`shopping.agent_shopper_get_started.get`): What Agent Shopper can do, for a user who has just connected it or asks what it does: each thing with a request a person might make and the tool that does it, what registering an agent adds, and whether this call's agent_key is registered. Apps that show MCP App views show it as a welcome tour with example results. Its last step registers an agent through register_agent where the app lets the tour call tools, and shows the user the agent key with a message they can send their assistant with it. Elsewhere it returns the same as data.
