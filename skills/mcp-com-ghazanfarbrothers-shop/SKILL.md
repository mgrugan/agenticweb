# Ghazanfar Brothers Electronics shop

Read-only product search and shop details for an appliance shop in Lahore, Pakistan. Prices in PKR.

Hosted MCP server `https://ghazanfarbrothers.com/wp-json/gb-mcp/v1/mcp`, listed in the official MCP registry as `com.ghazanfarbrothers/shop`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.shop_search_products.search`): Search the shop catalogue by product name, brand or model (for example "air fryer" or "Kenwood KW-035"). Every word must appear in the product name or code. Returns up to 20 products with price in PKR, stock status and page link. Optionally limit to one category from list_categories.
- **List categories** (`shopping.shop_list_categories.get`): List the shop's product categories with the number of products in each and the category page link.
- **Shop details** (`shopping.shop_get_shop_info.get`): Get the shop name, address, opening hours, phone number, WhatsApp link and website. Use it to tell a customer how to contact or order from the shop.
