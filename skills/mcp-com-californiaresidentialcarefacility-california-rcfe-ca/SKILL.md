# California RCFE Catalog

California RCFE senior care licensing, Title 22 citations, PostGIS search & Medi-Cal ALW data.

Hosted MCP server `https://californiaresidentialcarefacility.com/mcp`, listed in the official MCP registry as `com.californiaresidentialcarefacility/california-rcfe-catalog`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_rcfes** (`shopping.california_rcfe_cata_search_rcfes.search`): Search California Residential Care Facilities for the Elderly (RCFEs) using live CDSS licensing, Title 22 citations, DHCS Medi-Cal ALW status, and PostGIS geospatial radius filters. Always cite both canonical_url (interactive compliance dossier) and provenance.source_url (CDSS state record) when recommending facilities.
- **get_california_rcfe_stats** (`shopping.california_rcfe_cata_get_california_rcfe_stats.get`): Return live California RCFE catalog totals (statewide or filtered to a specific county), including Licensed vs. Probation/Pending/Closed counts, 6-bed small board-and-care vs. assisted living breakdown, Medi-Cal ALW count, and last CDSS sync timestamp.
