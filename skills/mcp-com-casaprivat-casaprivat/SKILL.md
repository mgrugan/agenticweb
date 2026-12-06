# CasaPrivat

Homes for sale in Spain and France from owners and agencies, plus French price ranges from DVF data.

Hosted MCP server `https://casaprivat.com/mcp`, listed in the official MCP registry as `com.casaprivat/casaprivat`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search homes for sale (private owners and estate agencies)** (`shopping.casaprivat_search_homes.search`): Search homes for sale in Spain (ES) and France (FR), listed by private owners (no commission) or by estate agencies (fees shown). Returns public listing records incl. the mandatory energy rating.
- **Counts and filter values** (`shopping.casaprivat_get_facets.get`): Counts of published listings by country, type and city, price range and valid filter values. No arguments.
