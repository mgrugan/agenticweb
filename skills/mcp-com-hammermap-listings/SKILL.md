# HammerMap: Spanish court, State and Social Security auctions

Spain's court auctions and State sales (BOE) and Social Security auctions (TGSS). Free, no key.

Hosted MCP server `https://hammermap.com/mcp`, listed in the official MCP registry as `com.hammermap/listings`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Spanish auction listings** (`tools.listings_search_listings.search`): Search active Spanish court auctions (BOE section IV), State/public-body sales (BOE section V-B) and Social Security auctions (TGSS). Sources: the BOE (Agencia Estatal Boletín Oficial del Estado) for court auctions (section IV) and State sales (section V-B), and the TGSS (Tesorería General de la Seguridad Social) for Social Security auctions. Only active listings are returned: a listing whose bid deadline (Europe/Madrid date) has passed is left out, checked on every request. Use it first to find listings by province, town, type, asset type, starting price or dates; then call get_listing with a
- **Filter values, counts and data freshness** (`tools.listings_get_facets.get`): Counts of active listings (bid deadline not passed) by type, procedure, asset type and province, the starting-price range, covered countries, and data freshness (data_updated, latest_boe_publication, update_frequency). Use it to discover valid filter values for search_listings or to answer "how many / how fresh" questions. No arguments.
