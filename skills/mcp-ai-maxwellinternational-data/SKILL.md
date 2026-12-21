# Maxwell Directory (x402 + MCP)

Ski-trip plans, lift prices, 700+ live feeds, 300k+ restaurants & menus, public records via x402.

Hosted MCP server `https://api.maxwellinternational.ai/mcp`, listed in the official MCP registry as `ai.maxwellinternational/data`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List products** (`travel.data_list_products.get`): FREE. Search the products this server can buy: ids, prices, parameters, which tool sells them. Filter by keyword, toolset or max price.
- **Free sample** (`travel.data_free_sample.get`): FREE, no wallet needed. The real answer to one fixed example request of a product (a well-known record: Log4Shell, Apple, GDPR, Kitzbuehel...), exactly what a buyer of that request gets. Use it to see the data and its format before paying; any other query of the product is paid.
- **Service terms** (`travel.data_service_terms.get`): FREE. Charging rules (charged only for a 2xx answer; missing parameters and items with no data on file are free; a search that finds nothing is charged), retention, refunds.
- **Ski coverage** (`travel.data_ski_coverage.get`): FREE. Ski resorts with lift-ticket prices, by country. With country, lists the resort ids for ski_prices and trip_map.
- **Trip amenities taxonomy** (`travel.data_trip_amenities.get`): FREE. Canonical 254-slug amenity and policy taxonomy (pets/dogs, accessibility, EV/parking, payments, wellness, ski gear, dining) for filtering ski_trip_step, ski_trip_bundle, and restaurant_menu via amenities, pets=true, or dogs=true. Optional scope and category filters.
