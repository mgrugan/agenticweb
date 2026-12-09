# retailgroceryfetch

84M GTINs on gtinfetch. Agentic commerce hub for the grocery shelf. Trade only. Was A2A Grocery.

Hosted MCP server `https://mcp.retailgroceryfetch.ai/mcp`, listed in the official MCP registry as `ai.retailgroceryfetch/retailgroceryfetch`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Catalog** (`tools.retailgroceryfetch_search_catalog.search`): Universal Commerce Protocol (UCP) catalogue search, version 2026-08-25 (dev.ucp.shopping.catalog.search). arguments: meta {'ucp-agent': {profile}} (required) and catalog {query, context {address_country}, filters {categories, price {min, max} in minor units}, pagination {limit, cursor}}. Serves the priced subset: rows whose maker's list price is on the record (claimed seats with a listed price), keyed by GTIN, each with its claim_status. Every other row stays on search_cleared_items.
- **Lookup Catalog** (`tools.retailgroceryfetch_lookup_catalog.search`): Universal Commerce Protocol (UCP) catalogue lookup, version 2026-08-25 (dev.ucp.shopping.catalog.lookup). arguments: meta {'ucp-agent': {profile}} (required) and catalog {ids: product ids (GTIN) or variant ids (<market>:<gtin14>), up to 50; context; filters}. Found rows come back as products with their claim_status; an id outside the priced subset answers an info not_found message.
- **Get Product** (`tools.retailgroceryfetch_get_product.get`): Universal Commerce Protocol (UCP) product detail, version 2026-08-25 (dev.ucp.shopping.catalog.lookup). arguments: meta {'ucp-agent': {profile}} (required) and catalog {id: a GTIN or a variant id <market>:<gtin14>; context; filters}. One product of the priced subset with its variants per market, list price and claim_status; outside the subset, ucp.status error and not_found.
- **Get Enforcement Watch** (`tools.retailgroceryfetch_get_enforcement_watch.get`): Recalls, withdrawals and food-safety alerts, dated: enforcement events by market, category, brand or since a date, each with its source page.
