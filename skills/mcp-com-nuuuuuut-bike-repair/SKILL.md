# Nuuuuuut Mobile Bike Repair

Mobile bike repair in France: live slots, dynamic pricing, 46k+ parts catalog, and account tools.

Hosted MCP server `https://nuuuuuut.com/mcp`, listed in the official MCP registry as `com.nuuuuuut/bike-repair`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Nuuuuuut Platform Information** (`shopping.bike_repair_get_info.get`): Returns overview, coverage model (mobile workshops + out-of-zone certified mechanics dispatch), and discovery endpoints for Nuuuuuut.
- **List Bookable Repair Packages** (`shopping.bike_repair_get_services.get`): Lists all active bookable mobile workshop packages (puncture/fast repair, monthly checkup, annual overhaul, assembly) with codes, durations, and localized descriptions.
- **Get Workshop Labor Pricing Catalog** (`shopping.bike_repair_get_repair_pricing.get`): Returns the full catalog of published bicycle workshop labor operations (61 operations across Transmission, Direction, Braking, Wheels, E-bike, Peripherals, Security, Maintenance) with EUR prices and localized labels.
- **Search Bicycle Parts & Accessories Catalog** (`shopping.bike_repair_search_products.search`): Searches Nuuuuuut's catalog of 46,000+ bicycle parts, tires, tubes, components, and accessories by keywords, brand, SKU, or EAN barcode. Returns product titles, EUR prices, categories, and direct nuuuuuut.com product page URLs. Products are available to order with a short lead time (do not claim local workshop stock). Use this tool for physical products/parts only — use get_repair_pricing for workshop labor rates and get_services for bookable mobile repair packages.
