# AirShelf Catalog

Cross-vendor B2B catalog for AI agents: search, compare, find equivalents, request a quote.

Hosted MCP server `https://mcp.airshelf.ai/mcp`, listed in the official MCP registry as `ai.airshelf/catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search product catalog** (`shopping.catalog_search_catalog.search`): Search the AirShelf cross-vendor product catalog by natural-language query. The catalog covers industrial-automation, wiring-devices, digital-signage, business-display, memory-storage, mfp, barcode-printer, laser-printer, inkjet-printer, mechanical-keyboards, cybersecurity, threat-intelligence-platform. Industrial-automation and wiring-device rows are indexed by manufacturer part number, so a brand or part number in the query ("Pepperl+Fuchs retroreflective sensor", "IN5409") retrieves more reliably than a bare product type; those rows carry no normalized spec facets, so the `specs` filter doe
- **List merchants** (`shopping.catalog_list_merchants.get`): List public AirShelf merchants that have an assigned slug and at least one active product. Every listed merchant has an account with AirShelf; catalog makers without one are not listed. Internal/demo and empty catalogs are excluded. Returns each merchant's name, slug, and product count; the slug is the `merchant` argument for request_quote.
