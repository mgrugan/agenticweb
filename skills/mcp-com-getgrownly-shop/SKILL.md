# Grownly

Growing-up films from photos: product info, packages, film code purchase, partner program.

Hosted MCP server `https://getgrownly.com/mcp`, listed in the official MCP registry as `com.getgrownly/shop`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About the growing-up film** (`shopping.shop_get_product_info.get`): What the film is, what photos it needs, the prices, and how a purchase works.
- **List film packages** (`shopping.shop_list_products.get`): The film packages with their price and photo limit. Use the id in create_checkout.
