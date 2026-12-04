# Agent Shopper

Search Australian online stores and create checkout links the user pays for on the store's site.

Hosted MCP server `https://www.agentshopper.com/mcp`, listed in the official MCP registry as `com.agentshopper/agent-shopper`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.agent_shopper_search_products.search`): Search products from online stores that ship to AU. Each result is one seller's offer with price (AUD), availability, product_id, seller and variants[].variant_id. When a seller offers a discount code, its results also have discounted_price: what the user pays, with the code applied through checkout_url automatically. Results with featured=true are partner sellers listed first. Each result's url is the product page (through our site for partner sellers), and works as given for 90 days. next_cursor gets the next page of results.
