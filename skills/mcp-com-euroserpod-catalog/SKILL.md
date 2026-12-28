# EuroserPOD

Print on demand rugs and home textiles: exact prices in any size, seller profit, delivery times.

Hosted MCP server `https://www.euroserpod.com/mcp`, listed in the official MCP registry as `com.euroserpod/catalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List print on demand products** (`tools.catalog_list_print_products.get`): List the home products that can be printed with a custom design and ordered from one piece: rugs, bath mats, doormats, desk mats, blankets, towels and wall tapestries. Returns use, washing care and the lowest delivered price for each.
- **Get product details, sizes and prices** (`tools.catalog_get_print_product.get`): Get one product: material facts, care, where it is used, every standard size with its delivered price, and the print file size in pixels for each.
- **Get production and delivery times** (`tools.catalog_get_delivery_times.get`): Get the usual production time and measured UPS delivery times from the factory in Türkiye to the United States, United Kingdom, Canada and Germany.
- **Read the seller guide** (`tools.catalog_get_seller_guide.get`): Read answers for sellers: minimum order, payment, samples, design files (PNG, JPG, TIFF or PDF), import duty, shop connections, and how to set up products on Etsy, Shopify, Amazon or eBay.
