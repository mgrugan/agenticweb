# Displuno

Displays and exhibition equipment: search, prices, delivery quotes. Read-only, no login.

Hosted MCP server `https://displuno.com/mcp`, listed in the official MCP registry as `com.displuno/shop`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Product categories** (`search.shop_list_categories.get`): Lists all product categories with a short description, number of products and page address.
- **Store information** (`search.shop_store_info.get`): Facts about the store: seller, contact and hours, delivery countries and times, free delivery threshold, minimum order, payment methods, returns, terms for companies, agencies and resellers, and links to documents.
- **Find guides** (`search.shop_find_guides.search`): Finds guides published by the store: choosing equipment, sizes and formats, assembly instructions and example stand set-ups. Without query it returns the first guides from the list.
