# CanWeShip Product Guidance

Preliminary USPS, UPS and FedEx rules for shipping perfume, batteries, aerosols and more in the U.S.

Hosted MCP server `https://canweship.com/mcp`, listed in the official MCP registry as `com.canweship/product-guidance`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Supported Products** (`shopping.product_guidance_list_products.get`): List the products CanWeShip checks, each with the first sentence of its answer, verification date and guide URL. Pass query to search product names, aliases and named products such as iPhone 15 or aerosol deodorant; each named product says which product check answers for it.
